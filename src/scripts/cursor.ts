/** A decorative follower; native cursor and keyboard focus always remain intact. */
export function mountCursor(element: HTMLElement) {
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  let enabled = true;
  let raf = 0;
  let last = 0;
  let initialized = false;
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0,
    scale = 1,
    targetScale = 1;
  const hide = () => {
    element.classList.remove("is-visible");
    cancelAnimationFrame(raf);
    raf = 0;
    initialized = false;
  };
  const tick = (now: number) => {
    const blend = 1 - Math.exp(-14 * Math.min((now - last) / 1000, 0.05));
    last = now;
    x += (targetX - x) * blend;
    y += (targetY - y) * blend;
    scale += (targetScale - scale) * blend;
    element.style.transform = `translate3d(${x - 12}px,${y - 12}px,0) scale(${scale})`;
    if (
      Math.abs(targetX - x) +
        Math.abs(targetY - y) +
        Math.abs(targetScale - scale) >
      0.08
    ) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
    }
  };
  const start = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  const move = (event: PointerEvent) => {
    if (
      !enabled ||
      !fine.matches ||
      event.pointerType !== "mouse" ||
      !getSelection()?.isCollapsed
    ) {
      hide();
      return;
    }
    targetX = event.clientX;
    targetY = event.clientY;
    if (!initialized) {
      x = targetX;
      y = targetY;
      initialized = true;
    }
    const target =
      event.target instanceof Element ? event.target.closest("a,button") : null;
    targetScale = target ? 56 / 24 : 1;
    element.classList.add("is-visible");
    start();
  };
  const visibility = () => {
    if (document.hidden) hide();
  };
  document.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);
  document.addEventListener("visibilitychange", visibility);
  document.addEventListener("selectstart", hide);
  window.addEventListener("blur", hide);
  fine.addEventListener("change", hide);
  return {
    setEnabled(value: boolean) {
      enabled = value;
      if (!value) hide();
    },
    dispose() {
      hide();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("selectstart", hide);
      window.removeEventListener("blur", hide);
      fine.removeEventListener("change", hide);
    },
  };
}
