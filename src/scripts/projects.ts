import { mountProjectDialog } from "./project-dialog";

export function mountProjects(onDialogChange: (open: boolean) => void) {
  const details = mountProjectDialog(onDialogChange);
  const filters = document.querySelector<HTMLElement>(".project-filters")!;
  const cards = [...document.querySelectorAll<HTMLElement>("[data-project-category]")];
  const count = document.querySelector<HTMLElement>("[data-project-count]")!;
  const buttons = [...filters.querySelectorAll<HTMLButtonElement>("[data-project-filter]")];
  const select = (event: Event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("[data-project-filter]");
    if (!button || !filters.contains(button)) return;
    const category = button.dataset.projectFilter;
    let visible = 0;
    cards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.projectCategory !== category;
      if (!card.hidden) visible++;
    });
    buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    count.textContent = `${visible} ${count.dataset.label}`;
  };
  filters.hidden = false;
  filters.addEventListener("click", select);

  // Treat the mock UIs as thumbnail artboards rather than clipping their contents.
  const sizes = new ResizeObserver((entries) => {
    entries.forEach(({ target, contentRect: { width, height } }) => {
      if (width && height)
        (target as HTMLElement).style.setProperty("--preview-scale", String(Math.min(width / 760, height / 500)));
    });
  });
  document.querySelectorAll(".project-visual").forEach((visual) => sizes.observe(visual));
  return {
    dispose() {
      filters.removeEventListener("click", select);
      sizes.disconnect();
      details.dispose();
    },
  };
}
