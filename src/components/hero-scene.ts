"use client";

import { createRoot, useFrame, type RootState } from "@react-three/fiber";
import { createElement, useEffect, useRef } from "react";
import {
  AmbientLight,
  Box3,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Vector3,
  Vector2,
  WebGLRenderer,
  ACESFilmicToneMapping,
  SRGBColorSpace,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

function Animation({
  object,
  paused,
  onReady,
  light,
  onSlowFrame,
}: {
  object: Group;
  paused: React.RefObject<boolean>;
  onReady: () => void;
  light: DirectionalLight;
  onSlowFrame: () => void;
}) {
  const animated = useRef<Group>(null);
  const elapsed = useRef(0);
  const frames = useRef(0);
  const pointer = useRef(0);
  const timing = useRef({ frames: 0, seconds: 0 });
  const keyLight = useRef(light);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse")
        pointer.current = (event.clientX / innerWidth) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useFrame((state, delta) => {
    if (!paused.current) {
      elapsed.current += Math.min(delta, 0.05);
      keyLight.current.position.x = 3 + Math.sin(elapsed.current * 0.16) * 0.45;
      keyLight.current.intensity = 2.2 + Math.sin(elapsed.current * 0.2) * 0.15;
      if (elapsed.current > 1) {
        timing.current.frames++;
        timing.current.seconds += delta;
        if (timing.current.frames === 60) {
          if (timing.current.seconds / 60 > 0.025) onSlowFrame();
          timing.current = { frames: 0, seconds: 0 };
        }
      }
      const target =
        -0.28 +
        Math.sin(elapsed.current * 0.22) * 0.14 +
        (innerWidth > 767 ? pointer.current * 0.065 : 0);
      if (animated.current)
        animated.current.rotation.y +=
          (target - animated.current.rotation.y) * (1 - Math.exp(-3 * delta));
    }
    state.gl.render(state.scene, state.camera);
    if (++frames.current === 2) requestAnimationFrame(onReady);
    if (frames.current < 2) state.invalidate();
  }, 1);
  return createElement("primitive", { ref: animated, object });
}

function studioEnvironment(renderer: WebGLRenderer) {
  const studio = new Scene();
  const panels = [
    {
      position: [0, 1, 5],
      size: [5, 5],
      intensity: 0.7,
      color: "#ffffff",
      rotation: [0, 0, 0],
    },
    {
      position: [-3, 2, 3],
      size: [1.2, 6],
      intensity: 5,
      color: "#ffffff",
      rotation: [0, Math.PI / 4, 0],
    },
    {
      position: [3, 1, 2],
      size: [1, 5],
      intensity: 3,
      color: "#ffffff",
      rotation: [0, -Math.PI / 4, 0],
    },
    {
      position: [0, 4, -2],
      size: [4, 2],
      intensity: 1.5,
      color: "#b5a18a",
      rotation: [Math.PI / 2, 0, 0],
    },
  ];
  for (const panel of panels) {
    const mesh = new Mesh(
      new PlaneGeometry(panel.size[0], panel.size[1]),
      new MeshBasicMaterial({
        color: new Color(panel.color).multiplyScalar(panel.intensity),
        side: DoubleSide,
      }),
    );
    mesh.position.fromArray(panel.position);
    mesh.rotation.set(panel.rotation[0], panel.rotation[1], panel.rotation[2]);
    studio.add(mesh);
  }
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(studio, 0.04, 0.1, 100);
  studio.traverse((object) => {
    if (object instanceof Mesh) {
      object.geometry.dispose();
      object.material.dispose();
    }
  });
  generator.dispose();
  return environment;
}

function disposeModel(model: Group) {
  model.traverse((child) => {
    if (child instanceof Mesh) {
      child.geometry.dispose();
      child.material.map?.dispose();
      child.material.normalMap?.dispose();
      child.material.dispose();
    }
  });
}

export function mountHero(
  element: HTMLCanvasElement,
  onReady: () => void,
  onFailure: () => void,
) {
  const state: { current: RootState | null } = { current: null };
  const pausedRef = {
    current: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
  let visible = true;
  let failed = false;
  let mobile = innerWidth <= 767;
  let quality = mobile ? 1 : 1.5;
  const fail = () => {
    failed = true;
    state.current?.setFrameloop("never");
    onFailure();
  };
  const initialize = () => {
    let cancelled = false;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas: element,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      console.error("WebGL initialization failed", error);
      fail();
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.debug.onShaderError = fail;
    const root = createRoot(element);
    const scene = new Scene();
    const camera = new PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.12, 6.7);
    scene.add(new AmbientLight(0xffffff, 0.08));
    const keyLight = new DirectionalLight("#f2efeb", 2.2);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    for (const [position, intensity, color] of [
      [[-4, 1, 1], 1.2, "#bec6d0"],
    ] as const) {
      const light = new DirectionalLight(color, intensity);
      light.position.set(position[0], position[1], position[2]);
      scene.add(light);
    }
    const environment = studioEnvironment(renderer);
    scene.environment = environment.texture;
    let model: Group | undefined;
    const updateActivity = () => {
      state.current?.setFrameloop(
        failed
          ? "never"
          : visible && !document.hidden && !pausedRef.current
            ? "always"
            : "demand",
      );
      state.current?.invalidate();
    };
    const resize = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      state.current?.setSize(width, height);
      if (mobile !== innerWidth <= 767) {
        mobile = innerWidth <= 767;
        quality = mobile ? 1 : 1.5;
      }
      state.current?.setDpr(quality);
    });
    const intersection = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      updateActivity();
    });
    const lost = (event: Event) => {
      event.preventDefault();
      fail();
    };
    element.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", updateActivity);
    const bounds = element.getBoundingClientRect();
    root
      .configure({
        gl: renderer,
        scene,
        camera,
        dpr: innerWidth <= 767 ? 1 : 1.5,
        size: { width: bounds.width, height: bounds.height, top: 0, left: 0 },
        frameloop: "demand",
        onCreated: (value) => {
          state.current = value;
          updateActivity();
        },
      })
      .then(() => {
        if (cancelled || failed) return;
        new GLTFLoader().load(
          "/models/bust-classic.glb",
          (gltf) => {
            if (cancelled) {
              disposeModel(gltf.scene);
              return;
            }
            model = gltf.scene;
            const box = new Box3().setFromObject(model);
            const center = box.getCenter(new Vector3());
            const scale = 3.55 / box.getSize(new Vector3()).y;
            model.position.copy(center.negate()).multiplyScalar(scale);
            model.scale.setScalar(scale);
            model.traverse((child) => {
              if (child instanceof Mesh) {
                const original = child.material;
                child.material = new MeshPhysicalMaterial({
                  color: "#85888c",
                  metalness: 1,
                  roughness: 0.32,
                  normalMap: original.normalMap,
                  normalScale: new Vector2(0.55, 0.55),
                  clearcoat: 0.25,
                  clearcoatRoughness: 0.32,
                });
                original.map?.dispose();
                original.roughnessMap?.dispose();
                original.dispose();
              }
            });
            const object = new Group();
            object.rotation.y = -0.28;
            object.position.y = -0.06;
            object.add(model);
            root.render(
              createElement(Animation, {
                object,
                paused: pausedRef,
                light: keyLight,
                onSlowFrame: () => {
                  quality = Math.min(quality, mobile ? 0.75 : 1);
                  state.current?.setDpr(quality);
                },
                onReady: () => {
                  if (!cancelled && !failed) onReady();
                },
              }),
            );
            resize.observe(element.parentElement!);
            intersection.observe(element);
          },
          undefined,
          (error) => {
            if (!cancelled) {
              console.error("Sculpture loading failed", error);
              fail();
            }
          },
        );
      })
      .catch((error) => {
        if (!cancelled) {
          console.error("Scene setup failed", error);
          fail();
        }
      });
    return () => {
      cancelled = true;
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", updateActivity);
      element.removeEventListener("webglcontextlost", lost);
      root.unmount();
      environment.dispose();
      if (model) disposeModel(model);
      state.current = null;
    };
  };
  const dispose = initialize();
  return {
    setPaused(paused: boolean) {
      pausedRef.current = paused;
      state.current?.setFrameloop(
        failed
          ? "never"
          : !paused && visible && !document.hidden
            ? "always"
            : "demand",
      );
      state.current?.invalidate();
    },
    dispose() {
      dispose?.();
    },
  };
}
