import { animate } from "framer-motion/dom/mini";
import { inView } from "framer-motion/dom";

export function mountEntrances() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  const active = new Map<HTMLElement, ReturnType<typeof animate>>();
  const seen = new WeakSet<Element>();
  const elements = [...document.querySelectorAll<HTMLElement>([
    ".header .wordmark", ".desktop-nav a", ".header-controls a", ".menu-toggle", ".mobile-menu a",
    ".hero-name", ".hero-title-wrap", ".hero-intro > p", ".hero-actions a", ".hero-art", ".scroll-cue",
    ".section-heading > *", ".project-filters button", ".project-count", ".project",
    ".projects-section > .wrap > .sample-note", ".about-copy > p", ".capability",
    ".process-heading > *", ".process-steps > li", ".skill-group",
    ".contact-heading h2", ".contact-content > p", ".contact-cta", ".social-links > *",
    ".footer-main > *", ".footer-legal > *", ".back-to-top",
  ].join(","))];
  const finish = (element: HTMLElement, animation: ReturnType<typeof animate>) => {
    if (active.get(element) !== animation) return;
    animation.cancel();
    element.style.removeProperty("opacity");
    element.style.removeProperty("transform");
    active.delete(element);
  };
  const stop = inView(elements, (element) => {
    if (seen.has(element)) return;
    seen.add(element);
    if (paused || reduced.matches || document.hidden) return;
    const node = element as HTMLElement;
    const animation = animate(node, {
      opacity: [0, 1],
      transform: ["translateY(16px)", "translateY(0px)"],
    }, {
      duration: 0.6,
      delay: (elements.indexOf(node) % 3) * 0.05,
      ease: [0.22, 1, 0.36, 1],
    });
    active.set(node, animation);
    animation.then(() => finish(node, animation));
  }, { amount: 0.08 });
  const completeAll = () => {
    for (const [node, animation] of active) {
      animation.complete();
      finish(node, animation);
    }
  };
  const visibility = () => { if (document.hidden) completeAll(); };
  const focus = (event: FocusEvent) => {
    if (!(event.target instanceof Node)) return;
    for (const [node, animation] of active) {
      if (node.contains(event.target)) {
        animation.complete();
        finish(node, animation);
      }
    }
  };
  document.addEventListener("visibilitychange", visibility);
  document.addEventListener("focusin", focus);
  return {
    setPaused(value: boolean) {
      paused = value;
      if (value) completeAll();
    },
    dispose() {
      stop();
      completeAll();
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("focusin", focus);
    },
  };
}
