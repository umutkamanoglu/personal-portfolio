import { animate } from "framer-motion/dom/mini";

export function mountProjectDialog(onOpenChange: (open: boolean) => void) {
  const dialog = document.querySelector<HTMLDialogElement>("#project-dialog")!;
  const grid = document.querySelector<HTMLElement>("#project-results")!;
  if (typeof dialog.showModal !== "function") return { dispose() {} };
  const content = dialog.querySelector<HTMLElement>("[data-project-dialog-content]")!;
  const panel = dialog.querySelector<HTMLElement>(".project-dialog-panel")!;
  const closeButton = dialog.querySelector<HTMLButtonElement>("[data-project-close]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let opener: HTMLButtonElement | null = null;
  let previousOverflow = "";
  let opened = false;
  let closing = false;
  let backdropPressed = false;
  let active: ReturnType<typeof animate> | undefined;
  const stopAnimation = () => {
    active?.cancel();
    active = undefined;
    panel.style.removeProperty("opacity");
    panel.style.removeProperty("transform");
  };
  const canAnimate = () => !reduced.matches && !document.documentElement.classList.contains("motion-paused");
  const cleanup = () => {
    if (!opened) return;
    opened = false;
    closing = false;
    stopAnimation();
    document.documentElement.style.overflow = previousOverflow;
    document.documentElement.classList.remove("project-dialog-open");
    onOpenChange(false);
    opener?.focus({ preventScroll: true });
    opener = null;
    content.replaceChildren();
  };
  const finishClose = () => {
    if (dialog.open) dialog.close();
    cleanup();
  };
  const requestClose = () => {
    if (!dialog.open || closing) return;
    closing = true;
    stopAnimation();
    if (!canAnimate()) { finishClose(); return; }
    const animation = animate(panel, { opacity: [1, 0], transform: ["translateY(0px)", "translateY(10px)"] }, { duration: 0.16, ease: "easeOut" });
    active = animation;
    animation.then(() => { if (active === animation) finishClose(); });
  };
  const open = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || dialog.open) return;
    const button = event.target.closest<HTMLButtonElement>("[data-project-open]");
    if (!button || !grid.contains(button)) return;
    const template = button.closest(".project")?.querySelector<HTMLTemplateElement>("template[data-project-detail]");
    if (!template) return;
    opener = button;
    content.replaceChildren(template.content.cloneNode(true));
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.classList.add("project-dialog-open");
    document.documentElement.style.overflow = "hidden";
    backdropPressed = false;
    opened = true;
    onOpenChange(true);
    dialog.showModal();
    dialog.scrollTop = 0;
    if (canAnimate()) {
      const animation = animate(panel, { opacity: [0, 1], transform: ["translateY(18px) scale(0.985)", "translateY(0px) scale(1)"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
      active = animation;
      animation.then(() => { if (active === animation) stopAnimation(); });
    }
  };
  const cancel = (event: Event) => { event.preventDefault(); requestClose(); };
  const closed = () => { if (!dialog.open) cleanup(); };
  const pointerDown = (event: PointerEvent) => { backdropPressed = event.target === dialog; };
  const backdrop = (event: MouseEvent) => { if (backdropPressed && event.target === dialog) requestClose(); };
  const preference = () => {
    if (!reduced.matches) return;
    stopAnimation();
    if (closing) finishClose();
  };
  grid.querySelectorAll<HTMLButtonElement>("[data-project-open]").forEach((button) => { button.hidden = false; });
  grid.addEventListener("click", open);
  closeButton.addEventListener("click", requestClose);
  dialog.addEventListener("cancel", cancel);
  dialog.addEventListener("close", closed);
  dialog.addEventListener("pointerdown", pointerDown);
  dialog.addEventListener("click", backdrop);
  reduced.addEventListener("change", preference);
  return {
    dispose() {
      grid.removeEventListener("click", open);
      closeButton.removeEventListener("click", requestClose);
      dialog.removeEventListener("cancel", cancel);
      dialog.removeEventListener("close", closed);
      dialog.removeEventListener("pointerdown", pointerDown);
      dialog.removeEventListener("click", backdrop);
      reduced.removeEventListener("change", preference);
      finishClose();
    },
  };
}
