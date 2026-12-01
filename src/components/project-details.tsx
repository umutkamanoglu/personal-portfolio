import { content, type Locale, type Project } from "../content/portfolio";
import { Icon } from "./icon";

export function ProjectDetails({ project, locale }: { project: Project; locale: Locale }) {
  const copy = content[locale];
  const actions = [
    { label: "GitHub", href: project.githubUrl, icon: "code" as const },
    { label: copy.projectDemo, href: project.demoUrl ?? project.url, icon: "arrow" as const },
  ];
  return (
    <>
      <div className="project-dialog-heading">
        <p className="project-dialog-category">{project.type}</p>
        <h2 id="project-dialog-title">{project.name}</h2>
        <p id="project-dialog-description" className="project-dialog-lead">{project.description}</p>
      </div>
      <div className="project-dialog-description">
        {project.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <section className="project-dialog-tech" aria-label={copy.projectTechnologies}>
        <h3>{copy.projectTechnologies}</h3>
        <ul>{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
      </section>
      <div className="project-dialog-actions">
        {actions.map((action) => action.href ? (
          <a key={action.label} className="button button-secondary" href={action.href} target="_blank" rel="noopener noreferrer">
            <Icon name={action.icon} />{action.label}
          </a>
        ) : (
          <button key={action.label} type="button" className="button button-secondary" disabled>
            <Icon name={action.icon} />{action.label}<small>{copy.projectSoon}</small>
          </button>
        ))}
      </div>
      {actions.some((action) => !action.href) && <p className="project-dialog-note">{copy.projectMockLinks}</p>}
    </>
  );
}

export function ProjectDialog({ locale }: { locale: Locale }) {
  const copy = content[locale];
  return (
    <dialog id="project-dialog" className="project-dialog" aria-labelledby="project-dialog-title" aria-describedby="project-dialog-description">
      <div className="project-dialog-panel">
        <div className="project-dialog-toolbar">
          <span>{copy.projectDetails}</span>
          <button type="button" className="project-dialog-close" data-project-close aria-label={copy.projectClose} autoFocus>
            <Icon name="close" />
          </button>
        </div>
        <div className="project-dialog-content" data-project-dialog-content />
      </div>
    </dialog>
  );
}
