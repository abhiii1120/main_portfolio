import { useEffect, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projectsData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const pageRef = useRef(null);
  const { name: paramName } = useParams();
  const [searchParams] = useSearchParams();
  const { navigateWithTransition } = usePageTransition();
  const slug = paramName || searchParams.get("name");

  const foundIndex = projectsData.findIndex((p) => p.src === slug);
  const projectIndex = foundIndex >= 0 ? foundIndex : 0;
  const project = projectsData[projectIndex];
  const nextIndex = (projectIndex + 1) % projectsData.length;
  const nextProject = projectsData[nextIndex];

  const currentCounter = String(projectIndex + 1).padStart(2, "0");
  const nextCounter = String(nextIndex + 1).padStart(2, "0");
  const totalCounter = String(projectsData.length).padStart(2, "0");
  const nextPresets = [
    nextProject.firstPreset,
    nextProject.secondPreset,
    nextProject.thirdPreset,
  ]
    .filter(Boolean)
    .slice(0, 2)
    .join(" · ");
  const resultStat =
    project.resultNumber ||
    project.pages ||
    (project.images ? project.images.length : 4);
  const resultLabel = project.resultLabel || "screens, designed and built";
  const resultText = project.resultText || project.overview || project.desc;
  const presets = [
    project.firstPreset,
    project.secondPreset,
    project.thirdPreset,
  ]
    .filter(Boolean)
    .join(" · ");

  const heroImage = project.firstImage || project.backgroundImage || project.img;
  const allImages = [
    ...(project.images || []),
    heroImage,
    project.img,
  ].filter(Boolean);
  const briefImages = (project.images || []).filter(Boolean);
  const desktopPreview = project.liveSiteImage || allImages[0] || heroImage;
  const mobilePreview =
    project.liveSiteMobile || allImages[1] || allImages[0] || heroImage;
  const liveDomain = project.liveDomain || "github.com/abhiii1120";
  const liveHref = project.liveUrl || "https://github.com/abhiii1120";

  useEffect(() => {
    window.scrollTo(0, 0);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-case-title, .project-case-intro",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
          delay:0.5,
        },
      );

      gsap.from(".case-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: ".project-case-brief",
          start: "top 110px",
          end: "bottom 65%",
          pin: ".brief-sticky-col",
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });
    }, pageRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [project.src]);

  return (
    <div ref={pageRef} className="project-case-page">
      <Navbar />

      <main className="project-case-container">
        <div className="project-case-topbar case-reveal">
          <a
            href="/work"
            className="all-work-link"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition("/work");
            }}
          >
            All work
          </a>
          <span className="project-case-counter">
            {currentCounter} / {totalCounter}
          </span>
        </div>

        <header className="project-case-header">
          <h1 className="project-case-title">{project.heading}</h1>

          <div className="project-case-intro">
            <p className="project-case-desc">{project.desc}</p>
            <div className="project-case-meta">
              {project.isDemo && (
                <span className="project-demo-badge">Demo / Concept</span>
              )}
              <span>{project.year}</span>
              {presets && <span>{presets}</span>}
            </div>
          </div>
        </header>

        <section className="project-case-hero case-reveal">
          <img
            src={heroImage}
            alt={project.heading}
            onLoad={() => ScrollTrigger.refresh()}
          />
        </section>

        <section className="project-case-specs case-reveal">
          <div className="spec-cell">
            <span className="spec-label">Project</span>
            <strong className="spec-value">{project.heading}</strong>
            <span className="spec-sub">
              {project.isDemo
                ? "Demo / Concept"
                : project.firstPreset || "Case study"}
            </span>
          </div>
          <div className="spec-cell">
            <span className="spec-label">Role</span>
            <strong className="spec-value">Design and development</strong>
            <span className="spec-sub">
              {[project.secondPreset, project.thirdPreset]
                .filter(Boolean)
                .join(", ") || "Full-stack, UI/UX"}
            </span>
          </div>
          <div className="spec-cell">
            <span className="spec-label">Platform</span>
            <strong className="spec-value">
              {project.platform || project.firstPreset || "Web"}
            </strong>
          </div>
          <div className="spec-cell">
            <span className="spec-label">Year</span>
            <strong className="spec-value">{project.year}</strong>
          </div>
          <div className="spec-cell">
            <span className="spec-label">Live site</span>
            <a
              href={liveHref}
              target="_blank"
              rel="noreferrer"
              className="spec-link"
            >
              {liveDomain}
            </a>
          </div>
        </section>

        <section className="project-case-brief">
          <div className="brief-sticky-col">
            <h2 className="brief-heading">The brief</h2>
          </div>

          <div className="brief-content-col">
            <p className="brief-statement">
              {project.brief || project.overview || project.desc}
            </p>

            {(briefImages.length > 0 ? briefImages : [heroImage]).map(
              (src, idx) => (
                <div className="brief-image-frame" key={src + idx}>
                  <img
                    src={src}
                    alt={`${project.heading} showcase ${idx + 1}`}
                    onLoad={() => ScrollTrigger.refresh()}
                  />
                </div>
              )
            )}
          </div>
        </section>

        <section className="project-case-live">
          <div className="live-header">
            <h2 className="live-title">The live site</h2>
            <div className="live-meta">
              <p>
                Desktop and phone, exactly as {project.heading} visitors see
                them.
              </p>
              <a
                href={liveHref}
                target="_blank"
                rel="noreferrer"
                className="live-visit-link"
              >
                Visit {liveDomain}
              </a>
            </div>
          </div>

          <div
            className="live-stage"
            style={
              project.liveStageBg
                ? { backgroundColor: project.liveStageBg }
                : undefined
            }
          >
            <div className="live-desktop-frame">
              <div className="browser-bar">
                <div className="browser-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="browser-url">
                  <i className="ri-search-line" aria-hidden="true"></i>
                  <span>{liveDomain}</span>
                </div>
              </div>
              <div className="browser-viewport">
                <img
                  src={desktopPreview}
                  alt={`${project.heading} desktop preview`}
                  onLoad={() => ScrollTrigger.refresh()}
                />
              </div>
            </div>

            <div className="live-mobile-asset">
              <img
                src={mobilePreview}
                alt={`${project.heading} mobile preview`}
                onLoad={() => ScrollTrigger.refresh()}
              />
            </div>
          </div>
        </section>

        <section className="project-case-result">
          <div className="result-stat-col">
            <span className="result-number">{resultStat}</span>
            <span className="result-caption">{resultLabel}</span>
          </div>
          <div className="result-copy-col">
            <span className="result-label">The result</span>
            <p className="result-statement">{resultText}</p>
          </div>
        </section>

        <a
          href={`/projects/${nextProject.src}`}
          className="project-case-next-card"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition(`/projects/${nextProject.src}`);
          }}
        >
          <img
            src={
              nextProject.firstImage ||
              nextProject.backgroundImage ||
              nextProject.img
            }
            alt={nextProject.heading}
            className="next-card-bg"
          />
          <div className="next-card-overlay" aria-hidden="true"></div>

          <div className="next-card-top">
            <span className="next-card-label">Next project</span>
            <span className="next-card-counter">
              {nextCounter} / {totalCounter}
            </span>
          </div>

          <div className="next-card-bottom">
            <div className="next-card-title-wrap">
              <h3 className="next-card-title">{nextProject.heading}</h3>
              {nextPresets && (
                <span className="next-card-sub">{nextPresets}</span>
              )}
            </div>
            <span className="next-card-arrow" aria-hidden="true">
              <i className="ri-arrow-right-line"></i>
            </span>
          </div>
        </a>
      </main>

      <Footer />
    </div>
  );
}
