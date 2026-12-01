"""Create the texture-free abstract bust from the original CC0 Poly Haven mesh.

Run with Python 3. No modeling tool or runtime deformation is required.
Welded topology prevents UV seams opening during volume-preserving smoothing.
The torso/base stay intact; smoothing is weighted towards the face and hair.
"""
import copy
import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/models/bust.gltf"
OUTPUT = ROOT / "public/models/bust-abstract.glb"


def smoothstep(a, b, x):
    t = max(0, min(1, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def prepare():
    model = json.loads(SOURCE.read_text(encoding="utf-8"))
    binary = bytearray((SOURCE.parent / model["buffers"][0]["uri"]).read_bytes())

    def read_accessor(index, code, width):
        a = model["accessors"][index]
        v = model["bufferViews"][a["bufferView"]]
        offset = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        return list(struct.iter_unpack("<" + code * width, binary[offset:offset + a["count"] * struct.calcsize(code) * width]))

    positions = read_accessor(0, "f", 3)
    indices = [x[0] for x in read_accessor(3, "H", 1)]
    welded, lookup, mapping = [], {}, []
    for p in positions:
        key = tuple(round(v, 6) for v in p)
        if key not in lookup:
            lookup[key] = len(welded)
            welded.append(list(p))
        mapping.append(lookup[key])
    neighbors = [set() for _ in welded]
    for a, b, c in zip(indices[::3], indices[1::3], indices[2::3]):
        a, b, c = mapping[a], mapping[b], mapping[c]
        neighbors[a].update((b, c)); neighbors[b].update((a, c)); neighbors[c].update((a, b))
    weights = []
    for x, y, z in welded:
        head = smoothstep(.265, .315, y)
        front = smoothstep(-.015, .075, z)
        # Preserve the nose ridge and jaw while reducing the eyes/mouth details.
        nose = math.exp(-((x / .025) ** 2 + ((y - .365) / .026) ** 2))
        weights.append(head * (.22 + .78 * front) * (1 - .55 * nose))
    for _ in range(220):
        for factor in (.5, -.53):
            updated = []
            for i, p in enumerate(welded):
                links = neighbors[i]
                if not links or not weights[i]:
                    updated.append(p[:]); continue
                avg = [sum(welded[j][axis] for j in links) / len(links) for axis in range(3)]
                updated.append([p[k] + factor * weights[i] * (avg[k] - p[k]) for k in range(3)])
            welded = updated
    positions = [welded[i] for i in mapping]
    normals = [[0., 0., 0.] for _ in welded]
    for a, b, c in zip(indices[::3], indices[1::3], indices[2::3]):
        pa, pb, pc = positions[a], positions[b], positions[c]
        u, v = [pb[i]-pa[i] for i in range(3)], [pc[i]-pa[i] for i in range(3)]
        n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]
        for j in (mapping[a], mapping[b], mapping[c]):
            for k in range(3): normals[j][k] += n[k]
    for n in normals:
        length = math.sqrt(sum(v*v for v in n)) or 1
        for k in range(3): n[k] /= length
    for index, values in ((0, positions), (1, [normals[i] for i in mapping])):
        a = model["accessors"][index]
        offset = model["bufferViews"][a["bufferView"]].get("byteOffset", 0)
        for i, p in enumerate(values): struct.pack_into("<fff", binary, offset+i*12, *p)
    model = copy.deepcopy(model)
    model["asset"]["generator"] = "Portfolio abstract bust / scripts/prepare-bust.py"
    model["materials"] = [{"name":"Satin platinum", "pbrMetallicRoughness":{"baseColorFactor":[.58,.6,.63,1],"metallicFactor":.85,"roughnessFactor":.48}}]
    for name in ("textures", "images", "samplers"): model.pop(name, None)
    model["buffers"][0].pop("uri", None)
    model["accessors"][0]["min"] = [min(p[k] for p in positions) for k in range(3)]
    model["accessors"][0]["max"] = [max(p[k] for p in positions) for k in range(3)]
    data = json.dumps(model, separators=(",", ":")).encode()
    data += b" " * (-len(data) % 4)
    binary += b"\0" * (-len(binary) % 4)
    glb = struct.pack("<III", 0x46546C67, 2, 28+len(data)+len(binary)) + struct.pack("<II", len(data), 0x4E4F534A) + data + struct.pack("<II", len(binary), 0x004E4942) + binary
    OUTPUT.write_bytes(glb)
    print(f"{OUTPUT.name}: {len(indices)//3:,} triangles, {len(glb)/1024:.1f} KiB")


if __name__ == "__main__": prepare()
