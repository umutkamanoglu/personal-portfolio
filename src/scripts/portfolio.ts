import { interfaceContent, type Locale } from "../content/portfolio";
import { mountCursor } from "./cursor";
import { rememberLanguage } from "./language";
import { mountProjects } from "./projects";
import { mountEntrances } from "./entrances";

const locale = document.documentElement.lang as Locale;
const copy = interfaceContent[locale];
const shell = document.querySelector<HTMLElement>(".portfolio-shell")!;
const site = document.querySelector<HTMLElement>(".site-content")!;
const canvas = document.querySelector<HTMLCanvasElement>(".scene-canvas")!;
const visual = document.querySelector<HTMLElement>(".hero-visual")!;
const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle")!;
const menu = document.querySelector<HTMLElement>("#mobile-menu")!;
const pauseButton = document.querySelector<HTMLButtonElement>(".pause-button")!;
const backTop = document.querySelector<HTMLButtonElement>(".back-to-top")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = false;
let hero:
  ReturnType<typeof import("../components/hero-scene").mountHero> | undefined;
let cursor: ReturnType<typeof mountCursor> | undefined;
let entrances: ReturnType<typeof mountEntrances> | undefined;
let projectDialogOpen = false;
const projects = mountProjects((open) => {
  projectDialogOpen = open;
  updateMotion();
});

function updateMotion() {
  const stop = paused || reduced.matches;
  document.documentElement.classList.toggle("motion-paused", stop);
  hero?.setPaused(stop || projectDialogOpen);
  cursor?.setEnabled(!stop && !projectDialogOpen);
  entrances?.setPaused(stop || projectDialogOpen);
}
updateMotion();
shell.setAttribute("aria-busy", "true");
site.inert = true;
document.documentElement.style.overflow = "hidden";
const poster = new Image();
poster.src =
  innerWidth < 768
    ? "/images/bust-poster-mobile.webp"
    : "/images/bust-poster.webp";
const resources = Promise.all([
  document.fonts.ready,
  poster.decode().catch(() => undefined),
]);
const scene = new Promise<void>((resolve) => {
  let failed = false;
  import("../components/hero-scene")
    .then((module) => {
      hero = module.mountHero(
        canvas,
        () => {
          visual.dataset.sceneReady = String(!failed);
          resolve();
        },
        () => {
          failed = true;
          visual.dataset.sceneReady = "false";
          resolve();
        },
      );
      updateMotion();
    })
    .catch((error) => {
      console.error("Unable to initialize the 3D scene", error);
      resolve();
    });
});
Promise.all([resources, scene]).then(() => {
  shell.dataset.ready = "true";
  shell.setAttribute("aria-busy", "false");
  site.inert = false;
  document.documentElement.style.overflow = projectDialogOpen ? "hidden" : "";
  if (!projectDialogOpen) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  }
  document.querySelector(".boot-screen")?.remove();
  entrances = mountEntrances();
  cursor = mountCursor(
    document.querySelector<HTMLElement>(".cursor-follower")!,
  );
  updateMotion();
});

function setMenu(open: boolean, restoreFocus = false) {
  menu.hidden = !open;
  toggle.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? copy.close : copy.menu);
  document.body.style.overflow = open ? "hidden" : "";
  if (open) menu.querySelector<HTMLAnchorElement>("a")?.focus();
  else if (restoreFocus) toggle.focus();
}
toggle.addEventListener("click", () => setMenu(menu.hidden));
menu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Tab")
    document.documentElement.classList.add("keyboard-navigation");
  if (menu.hidden) return;
  if (event.key === "Escape") {
    setMenu(false, true);
    return;
  }
  if (event.key !== "Tab") return;
  const controls: HTMLElement[] = [
    toggle,
    ...menu.querySelectorAll<HTMLAnchorElement>("a"),
  ];
  const index = controls.indexOf(document.activeElement as HTMLElement);
  event.preventDefault();
  controls[
    (index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length
  ].focus();
});
document.addEventListener(
  "pointerdown",
  () => {
    document.documentElement.classList.remove("keyboard-navigation");
  },
  { passive: true },
);
matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

document.querySelectorAll<HTMLAnchorElement>("a[href^='#']").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
});
document
  .querySelectorAll<HTMLAnchorElement>(".language-switch a")
  .forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const language = link.dataset.locale;
      if (language !== "tr" && language !== "en") return;
      if (language === locale) {
        rememberLanguage(language);
        return;
      }
      const current = ["contact", "about", "projects"].find(
        (id) =>
          document.getElementById(id)!.getBoundingClientRect().top <=
          innerHeight / 2,
      );
      rememberLanguage(language);
      history.replaceState(history.state, "", `/${location.search}${current ? `#${current}` : ""}`);
      location.reload();
    });
  });
pauseButton.addEventListener("click", () => {
  paused = !paused;
  updateMotion();
  pauseButton.setAttribute("aria-pressed", String(paused));
  pauseButton.setAttribute("aria-label", paused ? copy.play : copy.pause);
  pauseButton.innerHTML = paused
    ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z" /></svg>'
    : '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10" /></svg>';
});
reduced.addEventListener("change", updateMotion);
backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reduced.matches ? "instant" : "smooth" });
  document.getElementById("main")?.focus({ preventScroll: true });
});

const previewObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const host = entry.target as HTMLElement;
      const template = host.querySelector<HTMLTemplateElement>(
        "template[data-preview]",
      );
      if (template) host.replaceChildren(template.content.cloneNode(true));
      previewObserver.unobserve(host);
    }
  },
  { rootMargin: "400px" },
);
document
  .querySelectorAll(".project-visual")
  .forEach((element) => previewObserver.observe(element));

const heroElement = document.querySelector<HTMLElement>(".hero")!;
const heroObserver = new IntersectionObserver(
  ([entry]) => {
    backTop.hidden = entry.isIntersecting || entry.boundingClientRect.top >= 0;
    document
      .querySelector(".header")
      ?.classList.toggle("is-scrolled", entry.boundingClientRect.top < 0);
  },
  { threshold: 0 },
);
heroObserver.observe(heroElement);
const sections = ["projects", "about", "contact"].map((id) =>
  document.getElementById(id)!,
);
const navLinks = document.querySelectorAll<HTMLAnchorElement>(
  ".desktop-nav a,.mobile-menu a[href^='#']",
);
const sectionObserver = new IntersectionObserver(
  () => {
    const current = sections.find((section) => {
      const r = section.getBoundingClientRect();
      return r.top < innerHeight * 0.55 && r.bottom > innerHeight * 0.3;
    });
    navLinks.forEach((link) => {
      if (current && link.hash === `#${current.id}`)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  },
  { rootMargin: "-30% 0px -45% 0px", threshold: 0 },
);
sections.forEach((section) => sectionObserver.observe(section));
const ambientObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    (entry.target as HTMLElement).dataset.inView = String(entry.isIntersecting);
  });
});
[heroElement, document.getElementById("contact")!].forEach((element) =>
  ambientObserver.observe(element),
);
const visibility = () =>
  document.documentElement.classList.toggle("is-page-hidden", document.hidden);
document.addEventListener("visibilitychange", visibility);
window.addEventListener("pagehide", (event) => {
  if (event.persisted) return;
  hero?.dispose();
  cursor?.dispose();
  entrances?.dispose();
  projects.dispose();
  [
    previewObserver,
    heroObserver,
    sectionObserver,
    ambientObserver,
  ].forEach((observer) => observer.disconnect());
  document.removeEventListener("visibilitychange", visibility);
});
