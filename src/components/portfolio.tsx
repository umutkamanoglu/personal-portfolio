import { content, profile, skills, projectCategories, type Locale } from "../content/portfolio";
import { ProjectPreview } from "./project-preview";
import { LoadingScreen } from "./loading-screen";
import { Icon } from "./icon";
import { ProjectDetails, ProjectDialog } from "./project-details";
const sections = ["projects", "about", "contact"];
export function Portfolio({ locale }: { locale: Locale }) {
  const copy = content[locale];
  const pageReady = false;
  const menuOpen = false;
  return (
    <div className="portfolio-shell" data-ready={pageReady}>
      {!pageReady && <LoadingScreen locale={locale} />}
      <noscript>
        <style>{`.boot-screen{display:none!important}.site-content{visibility:visible!important}.hero-poster{opacity:1!important}.preview-pending,.menu-toggle,.pause-button{display:none!important}`}</style>
      </noscript>
      <div className="site-content">
        <header className="header nav">
          <div className="wrap header-inner">
            <a className="skip-link" href="#main">
              {copy.skip}
            </a>
            <a
              className="wordmark"
              href="/"
              aria-label={profile.name}
            >
              {profile.initials}
              <span className="wordmark-period">.</span>
            </a>
            <nav
              className="desktop-nav"
              aria-label={locale === "tr" ? "Ana menü" : "Main navigation"}
            >
              {copy.nav.map((label, i) => (
                <a key={label} href={`#${sections[i]}`}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="header-controls">
              <div
                className="language-switch"
                aria-label={
                  locale === "tr" ? "Dil seçimi" : "Language selection"
                }
              >
                {(["tr", "en"] as const).map((language) => (
                  <a
                    key={language}
                    href={`/${language}/`}
                    data-locale={language}
                    hrefLang={language}
                    lang={language}
                    aria-current={locale === language ? "page" : undefined}
                  >
                    {language.toUpperCase()}
                  </a>
                ))}
              </div>
              <a className="header-contact" href="#contact">
                {copy.nav[2]}
                <span className="contact-dot" />
              </a>
              <button
                className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? copy.close : copy.menu}
              >
                <span />
                <span />
              </button>
            </div>
          </div>
        </header>
        <nav
          id="mobile-menu"
          className="mobile-menu"
          hidden
          aria-label={locale === "tr" ? "Mobil menü" : "Mobile navigation"}
        >
          {copy.nav.map((label, i) => (
            <a key={label} href={`#${sections[i]}`}>
              {label}
            </a>
          ))}
          <a className="mobile-cv" href={profile.cv[locale]} download>
            {copy.cvCta}
          </a>
        </nav>
        <main id="main" tabIndex={-1}>
          <section className="hero" aria-labelledby="hero-title" data-enter>
            <div className="wrap hero-layout">
              <div className="hero-content">
                <div className="hero-text">
                  <div className="hero-top">
                    <p className="hero-name">
                      {profile.name}
                      <span>{copy.role}</span>
                    </p>
                  </div>
                  <div className="hero-title-wrap">
                    <h1 id="hero-title">
                      Fullstack
                      <br />
                      <span>Developer</span>
                    </h1>
                  </div>
                  <div className="hero-intro">
                    <p>{copy.intro}</p>
                    <span className="hero-shortline">{copy.heroLine}</span>
                  </div>
                  <div className="hero-actions">
                    <a className="button button-primary" href="#projects">
                      {copy.projectsCta}
                      <Icon name="arrow" />
                    </a>
                    <a
                      className="button button-secondary"
                      href={profile.cv[locale]}
                      download
                    >
                      {copy.cvCta}
                      <Icon name="download" />
                    </a>
                  </div>
                </div>
                <div className="hero-art">
                  <div
                    className="hero-visual"
                    data-visual
                    data-scene-ready="false"
                    role="img"
                    aria-label={copy.sculpture}
                  >
                    <picture className="hero-poster">
                      <source
                        media="(max-width: 767px)"
                        srcSet="/images/bust-poster-mobile.webp"
                      />
                      <img
                        src="/images/bust-poster.webp"
                        width="1024"
                        height="1280"
                        alt=""
                        decoding="async"
                        fetchPriority="high"
                      />
                    </picture>
                    <canvas className="scene-canvas" aria-hidden="true" />
                  </div>
                  <button
                    className="pause-button"
                    aria-label={copy.pause}
                    aria-pressed={false}
                  >
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M7 5v10M13 5v10" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="hero-utility">
                <a className="scroll-cue" href="#projects">
                  <Icon name="down" />
                  {copy.scroll}
                </a>
              </div>
            </div>
          </section>
          <section
            id="projects"
            className="projects-section"
            aria-labelledby="projects-title"
          >
            <div className="wrap">
              <div className="section-heading">
                <h2 id="projects-title">
                  {copy.projectsTitle}
                  <span className="heading-dot">.</span>
                </h2>
                <p>{copy.projectsIntro}</p>
              </div>
              <div className="project-toolbar">
                <div className="project-filters" role="group" aria-label={copy.projectFiltersLabel} hidden>
                  {projectCategories.filter(category => category.id === "all" || copy.projects.some(project => project.category === category.id)).map(category => (
                    <button key={category.id} type="button" data-project-filter={category.id} aria-pressed={category.id === "all"} aria-controls="project-results">
                      {category[locale]}
                      <span aria-hidden="true">{category.id === "all" ? copy.projects.length : copy.projects.filter(project => project.category === category.id).length}</span>
                    </button>
                  ))}
                </div>
                <p className="project-count" role="status" data-project-count data-label={copy.projectCount}>{copy.projects.length} {copy.projectCount}</p>
              </div>
              <div className="project-grid" id="project-results">
                {copy.projects.map((project) => (
                  <article
                    key={project.name}
                    className="project"
                    data-project-category={project.category}
                  >
                    <div
                      className={`project-visual visual-${project.visual}`}
                      data-visual
                      data-ui
                    >
                      <div className="preview-pending">
                        <div className="preview-skeleton" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                      <template data-preview>
                        <ProjectPreview project={project} locale={locale} />
                      </template>
                      <noscript>
                        <ProjectPreview project={project} locale={locale} />
                      </noscript>
                    </div>
                    <div className="project-info">
                      <div className="project-title">
                        <h3>{project.name}</h3>
                        <span>{project.type}</span>
                      </div>
                      <div className="project-description">
                        <p>{project.description}</p>
                        <ul
                          className="stack-list"
                          aria-label={
                            locale === "tr" ? "Teknolojiler" : "Technologies"
                          }
                        >
                          {project.stack.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                      <button type="button" className="project-open" data-project-open={project.visual} aria-haspopup="dialog" aria-controls="project-dialog" aria-label={`${project.name} — ${copy.projectOpen}`} hidden>
                        {copy.projectOpen}<Icon name="arrow" />
                      </button>
                    </div>
                    <template data-project-detail={project.visual}>
                      <ProjectDetails project={project} locale={locale} />
                    </template>
                  </article>
                ))}
              </div>
              <p className="sample-note">{copy.demoNote}</p>
            </div>
          </section>
          <section
            id="about"
            className="about-section"
            aria-labelledby="about-title"
          >
            <div className="wrap">
              <div className="section-heading">
                <h2 id="about-title">
                  {copy.aboutTitle}
                  <span className="heading-dot">.</span>
                </h2>
                <p>{copy.aboutLead}</p>
              </div>
              <div className="about-content">
                <div className="about-copy">
                  {copy.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p className="sample-note">{copy.aboutNote}</p>
                </div>
                <div className="capabilities">
                  {copy.capabilities.map((area, i) => (
                    <article className="capability" key={area.title}>
                      <Icon name={(["code", "server", "layers"] as const)[i]} />
                      <div>
                        <h3>{area.title}</h3>
                        <p>{area.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="work-process">
                <div className="process-heading">
                  <h3>{copy.processTitle}</h3>
                  <p>{copy.processIntro}</p>
                </div>
                <ol className="process-steps">
                  {copy.process.map((step, i) => (
                    <li key={step.title}>
                      <span className="process-symbol">
                        <Icon
                          name={(["search", "code", "check"] as const)[i]}
                        />
                      </span>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="skills-strip" aria-label={copy.skillsTitle}>
                {skills.map((group, i) => (
                  <div className="skill-group" key={copy.groups[i]}>
                    <h4>{copy.groups[i]}</h4>
                    <ul>
                      {group.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <footer
          id="contact"
          className="contact-section closing"
          aria-labelledby="contact-title"
        >
          <div className="wrap">
            <div className="closing-call">
              <div className="contact-heading">
                <h2 id="contact-title">{copy.contactTitle}</h2>
              </div>
              <div className="contact-content">
                <p>{copy.contactText}</p>
                <a
                  className="button button-primary contact-cta"
                  href={`mailto:${profile.email}`}
                >
                  <Icon name="mail" />
                  <span>{copy.emailCta}</span>
                  <Icon name="arrow" />
                </a>
                <div className="social-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                    <Icon name="arrow" />
                  </a>
                  {profile.linkedin ? (
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                      <Icon name="arrow" />
                    </a>
                  ) : (
                    <span>{copy.linkedin}</span>
                  )}
                  <a href={profile.cv[locale]} download>
                    {copy.cvCta}
                    <Icon name="download" />
                  </a>
                </div>
                <p className="sample-note">{copy.sampleContact}</p>
              </div>
              <div className="footer-main">
                <a className="footer-name" href="/">
                  <svg
                    className="footer-emblem"
                    viewBox="0 0 80 80"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M16 22v24c0 16 22 16 22 0V22M49 14v50M50 43l17-21M50 43l18 21" />
                  </svg>
                  {profile.name}
                </a>
                <span>{copy.footer}</span>
                <a href="#main">
                  {copy.backToTop}
                  <Icon name="up" />
                </a>
              </div>
            </div>
            <div className="footer-legal">
              <span>
                © {new Date().getFullYear()} {profile.name}
              </span>
            </div>
          </div>
        </footer>
        <button className="back-to-top" hidden aria-label={copy.backToTop}>
          <Icon name="up" />
        </button>
        <div className="cursor-follower" aria-hidden="true" />
        <ProjectDialog locale={locale} />
      </div>
    </div>
  );
}
