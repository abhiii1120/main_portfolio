import { useEffect, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projectsData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";

export default function ProjectsPage() {
  const pageRef = useRef(null);
  const { name: paramName } = useParams();
  const [searchParams] = useSearchParams();
  const { navigateWithTransition } = usePageTransition();
  const slug = paramName || searchParams.get("name");

  const foundIndex = projectsData.findIndex((p) => p.src === slug);
  const projectIndex = foundIndex >= 0 ? foundIndex : 0;
  const project = projectsData[projectIndex];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  const currentCounter = String(projectIndex + 1).padStart(2, "0");
  const totalCounter = String(projectsData.length).padStart(2, "0");
  const presets = [
    project.firstPreset,
    project.secondPreset,
    project.thirdPreset,
  ]
    .filter(Boolean)
    .join(" · ");

  const heroImage = project.backgroundImage || project.img;
  const galleryImages = (project.images || []).filter(
    (src) => src && src !== heroImage
  );

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.from(".case-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project.src]);

  return (
    <div ref={pageRef} className="project-case-page">
      <Navbar />

      <main className="project-case-container">
        <div className="project-case-topbar case-reveal">
          <a
            href="/#projects"
            className="all-work-link"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition("/", { scrollTarget: "#projects" });
            }}
          >
            All work
          </a>
          <span className="project-case-counter">
            {currentCounter} / {totalCounter}
          </span>
        </div>

        <header className="project-case-header">
          <h1 className="project-case-title case-reveal">{project.heading}</h1>

          <div className="project-case-intro case-reveal">
            <p className="project-case-desc">{project.desc}</p>
            <div className="project-case-meta">
              <span>{project.year}</span>
              {presets && <span>{presets}</span>}
            </div>
          </div>
        </header>

        <section className="project-case-hero case-reveal">
          <img src={heroImage} alt={project.heading} />
        </section>

        {project.overview && project.overview !== project.desc && (
          <section className="project-case-overview case-reveal">
            <span className="overview-label">Overview</span>
            <p className="overview-copy">{project.overview}</p>
          </section>
        )}

        {galleryImages.length > 0 && (
          <section className="project-case-gallery">
            {galleryImages.map((src, idx) => (
              <div className="project-case-frame case-reveal" key={src + idx}>
                <img
                  src={src}
                  alt={`${project.heading} showcase ${idx + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </section>
        )}

        <div className="project-case-next case-reveal">
          <span className="next-label">Next project</span>
          <a
            href={`/projects/${nextProject.src}`}
            className="next-link"
            onClick={(e) => {
              e.preventDefault();
              navigateWithTransition(`/projects/${nextProject.src}`);
            }}
          >
            <span>{nextProject.heading}</span>
            <i className="ri-arrow-right-line" aria-hidden="true"></i>
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
