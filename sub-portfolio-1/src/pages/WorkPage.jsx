import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projectsData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const { navigateWithTransition } = usePageTransition();

  const filterOptions = useMemo(() => {
    const counts = new Map();
    projectsData.forEach((p) => {
      [p.firstPreset, p.secondPreset, p.thirdPreset]
        .filter(Boolean)
        .forEach((tag) => {
          counts.set(tag, (counts.get(tag) || 0) + 1);
        });
    });

    return [
      { label: "All", count: projectsData.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    return projectsData.filter((p) =>
      [p.firstPreset, p.secondPreset, p.thirdPreset].includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <div className="work-page">
      <Navbar />

      <main className="work-main">
        <header className="work-header">
          <h1 className="work-title">
            Work
            <sup className="work-count">
              ({String(projectsData.length).padStart(2, "0")})
            </sup>
          </h1>

          <div className="work-header-right">
            <p className="work-header-desc">
              Full-stack AI platforms, cloud-deployed web apps, and UI/UX case
              studies—built from architecture to production.
            </p>
            <a
              href="/start-project"
              className="work-talk-link"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition("/start-project");
              }}
            >
              Talk about your project
            </a>
          </div>
        </header>

        <div className="work-controls">
          <div className="work-filters">
            <span className="work-filter-label">Category</span>
            <div className="work-filter-pills">
              {filterOptions.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className={`work-filter-pill ${
                    activeFilter === opt.label ? "is-active" : ""
                  }`}
                  onClick={() => setActiveFilter(opt.label)}
                >
                  <span>{opt.label}</span>
                  <span className="pill-count">{opt.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="work-view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`work-view-btn ${viewMode === "grid" ? "is-active" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <i className="ri-layout-grid-fill" aria-hidden="true"></i>
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`work-view-btn ${viewMode === "index" ? "is-active" : ""}`}
              onClick={() => setViewMode("index")}
            >
              <i className="ri-menu-line" aria-hidden="true"></i>
              <span>Index</span>
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <section className="work-grid">
            {filteredProjects.map((project, idx) => {
              const screenCount =
                project.resultNumber ||
                project.pages ||
                (project.images ? project.images.length : 4);
              const isStaggered = idx % 2 === 1;

              return (
                <a
                  key={project.src}
                  href={`/projects/${project.src}`}
                  className={`work-card ${isStaggered ? "is-staggered" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition(`/projects/${project.src}`);
                  }}
                >
                  <div className="work-card-media">
                    <img
                      src={project.backgroundImage || project.img}
                      alt={project.heading}
                    />
                  </div>
                  <div className="work-card-meta">
                    <div className="work-card-top">
                      <h2 className="work-card-title">{project.heading}</h2>
                      <span className="work-card-platform">
                        {project.firstPreset}
                      </span>
                    </div>
                    <div className="work-card-sub">
                      <span className="work-card-num">{screenCount}</span>{" "}
                      screens · {project.secondPreset || project.year}
                    </div>
                  </div>
                </a>
              );
            })}
          </section>
        ) : (
          <section className="work-index-list">
            {filteredProjects.map((project, idx) => (
              <a
                key={project.src}
                href={`/projects/${project.src}`}
                className="work-index-row"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition(`/projects/${project.src}`);
                }}
              >
                <span className="work-index-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="work-index-title">{project.heading}</span>
                <span className="work-index-tags">
                  {[project.firstPreset, project.secondPreset, project.thirdPreset]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
                <span className="work-index-year">{project.year}</span>
                <i
                  className="ri-arrow-right-line work-index-arrow"
                  aria-hidden="true"
                ></i>
              </a>
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
