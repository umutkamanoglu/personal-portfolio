import type { Locale, Project } from "@/content/portfolio";

export function ProjectPreview({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const en = locale === "en";
  if (project.visual === "atlas")
    return (
      <div className="preview preview-atlas" aria-hidden="true">
        <div className="atlas-window">
          <aside className="atlas-sidebar">
            <span className="app-brand">
              a<span>atlas</span>
            </span>
            <div className="workspace-name">
              Studio workspace <span>⌄</span>
            </div>
            <div className="app-nav">
              <span>◷ &nbsp; {en ? "Overview" : "Genel bakış"}</span>
              <span className="selected">
                ▦ &nbsp; {en ? "Projects" : "Projeler"}
              </span>
              <span>⊞ &nbsp; {en ? "My tasks" : "Görevlerim"}</span>
              <span>▤ &nbsp; {en ? "Documents" : "Belgeler"}</span>
            </div>
            <div className="sidebar-bottom">
              <span className="avatar">UK</span> Umut <span>⌄</span>
            </div>
          </aside>
          <div className="atlas-main">
            <div className="app-topline">
              {en ? "Workspace / Projects" : "Çalışma alanı / Projeler"}
              <span>⌘ K</span>
            </div>
            <div className="app-heading">
              <div>
                <p>
                  {en
                    ? "A little clarity. A lot of progress."
                    : "Daha net bir bakış. Daha çok ilerleme."}
                </p>
                <h3>
                  {en ? "Projects" : "Projeler"}
                  <sup>3</sup>
                </h3>
              </div>
              <span className="mock-button">
                + {en ? "New project" : "Yeni proje"}
              </span>
            </div>
            <div className="app-tabs">
              <span className="active">
                {en ? "All projects" : "Tüm projeler"}
              </span>
              <span>{en ? "In progress" : "Devam eden"}</span>
              <span>{en ? "Completed" : "Tamamlanan"}</span>
            </div>
            <div className="kanban">
              {["Website redesign", "Design system", "Mobile experience"].map(
                (title, i) => (
                  <div className="task-card" key={title}>
                    <span className={`project-dot dot-${i}`} />
                    <span className="task-status">
                      {i === 2
                        ? en
                          ? "Planning"
                          : "Planlama"
                        : en
                          ? "In progress"
                          : "Devam ediyor"}
                    </span>
                    <h4>{title}</h4>
                    <p>
                      {
                        [
                          "A considered new home for the studio.",
                          "One shared language for the product.",
                          "Taking the workspace on the move.",
                        ][i]
                      }
                    </p>
                    <div className="progress-track">
                      <i style={{ width: `${[72, 48, 24][i]}%` }} />
                    </div>
                    <div className="task-meta">
                      <span>{["18 / 25", "12 / 25", "6 / 25"][i]} tasks</span>
                      <span className="tiny-avatar">
                        {["UK", "AK", "MK"][i]}
                      </span>
                    </div>
                  </div>
                ),
              )}
            </div>
            <div className="activity">
              <span>{en ? "Recent activity" : "Son etkinlik"}</span>
              <div>
                <i className="tiny-avatar">UK</i>
                <p>
                  {en
                    ? "Updated the design system"
                    : "Tasarım sistemini güncelledi"}
                  <small>{en ? "Just now" : "Az önce"}</small>
                </p>
                <span className="activity-line" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (project.visual === "forma")
    return (
      <div className="preview preview-forma" aria-hidden="true">
        <div className="forma-window">
          <div className="forma-nav">
            <strong>forma.</strong>
            <span>
              {en
                ? "Objects for everyday living"
                : "Günlük yaşam için nesneler"}
            </span>
            <span>{en ? "Bag (0)" : "Sepet (0)"}</span>
          </div>
          <div className="forma-product">
            <div className="lamp">
              <div className="lamp-shade" />
              <div className="lamp-stem" />
              <div className="lamp-base" />
            </div>
            <div className="forma-copy">
              <span>Collection No. 03</span>
              <h3>
                The quiet
                <br />
                essentials.
              </h3>
              <p>
                {en
                  ? "Considered objects. Made to stay."
                  : "Düşünülmüş nesneler. Uzun süre seninle."}
              </p>
              <span className="forma-link">
                {en ? "View collection" : "Koleksiyonu gör"}
              </span>
            </div>
          </div>
          <div className="forma-bottom">
            <span>Arc table lamp</span>
            <span>Brushed aluminium</span>
            <span>€ 180</span>
          </div>
        </div>
      </div>
    );
  return (
    <div className="preview preview-orbit" aria-hidden="true">
      <div className="orbit-window">
        <div className="orbit-nav">
          <strong>
            <span className="orbit-mark">◎</span> orbit
          </strong>
          <span>
            Production <i />
          </span>
        </div>
        <div className="orbit-body">
          <div className="orbit-heading">
            <span>{en ? "System overview" : "Sistem özeti"}</span>
            <span className="orbit-health">
              <i /> {en ? "All systems operational" : "Tüm sistemler çalışıyor"}
            </span>
          </div>
          <div className="orbit-metrics">
            <div>
              <span>{en ? "Requests" : "İstekler"}</span>
              <strong>24,806</strong>
            </div>
            <div>
              <span>{en ? "Latency" : "Gecikme"}</span>
              <strong>
                42 <small>ms</small>
              </strong>
            </div>
            <div>
              <span>Uptime</span>
              <strong>
                99.98<small>%</small>
              </strong>
            </div>
          </div>
          <div className="orbit-chart">
            <div className="chart-grid" />
            <svg viewBox="0 0 600 160" preserveAspectRatio="none">
              <path
                d="M0 125 C20 125 25 110 45 112 S70 130 90 100 S115 130 140 100 S165 95 190 110 S210 105 230 80 S250 110 280 78 S315 95 340 65 S370 85 395 58 S430 80 450 45 S480 65 500 35 S535 65 560 25 S585 40 600 16"
                fill="none"
                stroke="#b5c5b7"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="chart-times">
            <span>09:00</span>
            <span>12:00</span>
            <span>15:00</span>
            <span>18:00</span>
          </div>
          <div className="service-row">
            <span>
              <i /> api-production
            </span>
            <span>Healthy</span>
            <span>38 ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
