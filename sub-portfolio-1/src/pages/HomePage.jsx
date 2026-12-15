import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Navbar from "../components/Navbar";
import SocialIcons from "../components/SocialIcons";
import Footer from "../components/Footer";
import ImageTrail from "../components/ImageTrail";
import { projectsData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";
import { useTheme } from "../context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const pageRef = useRef(null);

  const { navigateWithTransition } = usePageTransition();
  const { theme } = useTheme();

  const trailImages = projectsData
    .flatMap((p) => [p.backgroundImage, p.img, ...(p.images || []).slice(0, 2)])
    .filter(Boolean)
    .slice(0, 10);

  const stackPills = [
    { label: "React", icon: "ri-reactjs-line" },
    { label: "Next.js", icon: "ri-nextjs-line" },
    { label: "TypeScript", icon: "ri-code-s-slash-line" },
    { label: "Node.js", icon: "ri-nodejs-line" },
    { label: "LangChain & AI", icon: "ri-sparkling-line" },
    { label: "AWS Cloud", icon: "ri-cloud-line" },
    { label: "UI/UX & GSAP", icon: "ri-layout-masonry-line" },
  ];

  useEffect(() => {
    const splitInstances = [];

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const t1 = gsap.timeline();
      t1.from(".initial-page .desktop-image, .initial-page .mobile-image", {
        scale: 2,
        duration: 1,
      })
        .from(".initial-page .main-content", {
          x: "100%",
          duration: 0.5,
          ease: "power2.out",
        })
        .from(
          ".initial-page .hover-underline, .initial-page .ri-menu-line, .initial-page .social-icon, .initial-page .web-designer, .initial-page .art-container",
          {
            opacity: 0,
            duration: 2.5,
            delay: -0.5,
          },
        );

      // Hero marquee
      gsap.to(".initial-page .main-text", {
        x: "-100%",
        duration: 50,
        ease: "none",
        repeat: -1,
      });

      // Pinned & scaled projects stack
      const projects = pageRef.current.querySelectorAll(".project");
      projects.forEach((project) => {
        gsap.to(project, {
          scrollTrigger: {
            trigger: project,
            start: "top top",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
            scrub: true,
            invalidateOnRefresh: true,
          },
          scale: 0.7,
          opacity: 0,
        });
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
      };
    }, pageRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, []);

  // Theme-aware intro scroll reveal
  useEffect(() => {
    const splitInstances = [];
    const ctx = gsap.context(() => {
      const primaryText = new SplitType(".intro-primary-text", {
        types: "chars",
        tagName: "span",
      });
      const mutedText = new SplitType(".intro-muted-text", {
        types: "chars",
        tagName: "span",
      });
      splitInstances.push(primaryText, mutedText);

      gsap.set(".reveal-text-container .char", { display: "inline" });

      const startColor = theme === "light" ? "#dad7cf" : "#2a2827";
      const primaryEnd = theme === "light" ? "#141414" : "#ffffff";
      const mutedEnd = "#f05038";

      const t2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".reveal-text-container",
          start: "top 75%",
          end: "bottom 40%",
          scrub: 1,
        },
      });

      t2.fromTo(
        primaryText.chars,
        { color: startColor },
        { color: primaryEnd, stagger: 0.8, duration: 1 },
      ).fromTo(
        mutedText.chars,
        { color: startColor },
        { color: mutedEnd, stagger: 0.8, duration: 1 },
      );
    }, pageRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, [theme]);

  const resumeTools = [
    "React.js",
    "TypeScript",
    "Next.js",
    "Node.js",
    "LangChain",
    "Docker",
    "Kubernetes",
    "AWS",
    "Figma",
  ];

  return (
    <div ref={pageRef} style={{ height: "100%", width: "100%" }}>
      <section className="initial-page">
        <Navbar />
        <div className="main-content">
          <div className="main-text">-Abhinay Mhatre</div>
          <div className="main-text">-Abhinay Mhatre</div>
          <div className="main-text">-Abhinay Mhatre</div>
        </div>

        <div className="secondary-content">
          <SocialIcons />
          <div className="web-designer-container">
            <div className="web-designer">// Full-Stack Developer</div>
            <div className="art-container">UI/UX &amp; AI</div>
          </div>
        </div>
        <img
          src="https://framerusercontent.com/images/Vf3ttwzzGytt7OUDblUErIlU.png?width=2527&height=2152"
          className="desktop-image"
          alt=""
        />
        <img
          src="https://framerusercontent.com/images/YZntridaSuh4p2a2ao83mCSmaw.png?width=2527&height=2152"
          className="mobile-image"
          alt=""
        />
      </section>

      <section className="intro">
        <ImageTrail
          items={trailImages}
          className="intro-image-trail"
          size={200}
          threshold={80}
          appearScale={0.1}
          zoom={1}
          flash={0}
          radius={15}
          lifetime={0.6}
          exitScale={1}
          drift={0.8}
          rotation={0}
          sizeVariance={0}
          alignToMotion
          stack={0}
          tilt={0}
        />

        <div className="intro-inner">
          <div className="intro-headline reveal-text-container">
            <span className="reveal-text intro-primary-text">
              I&apos;m Abhinay.{" "}
            </span>
            <span className="reveal-text intro-muted-text">
              A website is the first meeting with most of your customers. I make
              sure it goes well.
            </span>
          </div>

          <div className="intro-tech-pills">
            {stackPills.map((pill) => (
              <span className="intro-pill" key={pill.label}>
                <i className={pill.icon} aria-hidden="true"></i>
                <span>{pill.label}</span>
              </span>
            ))}
          </div>

          <div className="intro-columns">
            <div className="intro-col">
              <h3 className="intro-col-title">What I do</h3>
              <p className="intro-col-copy">
                Websites and full-stack AI applications designed from a blank
                page and built with React, Next.js, Node.js, and modern cloud
                infrastructure.
              </p>
            </div>
            <div className="intro-col">
              <h3 className="intro-col-title">Who it&apos;s for</h3>
              <p className="intro-col-copy">
                Founders, studios, and ambitious teams who want a fast,
                memorable product whose design and engineering finally match
                their vision.
              </p>
            </div>
            <div className="intro-col">
              <h3 className="intro-col-title">What you get</h3>
              <p className="intro-col-copy">
                A site that loads fast, reads clearly on every screen, and
                launches ready to scale.{" "}
                <a
                  href="/about"
                  className="intro-about-link"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition("/about");
                  }}
                >
                  About me
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="services"></section>

      <section className="projects" id="projects">
        <div className="selected-work-header">
          <h2 className="selected-work-title">
            Selected work
            <sup className="selected-work-count">
              ({String(projectsData.length).padStart(2, "0")})
            </sup>
          </h2>

          <div className="selected-work-meta">
            <p>
              Selected case studies and recent launches, each designed from a
              blank page.
            </p>
            <a
              href={`/projects/${projectsData[0].src}`}
              className="selected-work-all"
              onClick={(e) => {
                e.preventDefault();
                navigateWithTransition(`/projects/${projectsData[0].src}`);
              }}
            >
              All {projectsData.length} projects
            </a>
          </div>
        </div>

        <div className="project-container">
          {projectsData.map((item, idx) => {
            const indexLabel = `${String(idx + 1).padStart(2, "0")} / ${String(
              projectsData.length,
            ).padStart(2, "0")}`;
            const tags = [
              item.firstPreset,
              item.secondPreset,
              item.thirdPreset,
              String(item.year),
            ].filter(Boolean);
            const statNumber =
              item.resultNumber ||
              item.pages ||
              (item.images ? item.images.length : 4);
            const statLabel = item.resultLabel || "screens, designed and built";

            return (
              <article
                className="project"
                key={item.src}
                onClick={() => navigateWithTransition(`/projects/${item.src}`)}
              >
                <div className="project-card-inner">
                  <div className="project-info">
                    <div className="project-card-top">
                      <span>{indexLabel}</span>
                      <span>Case study</span>
                    </div>

                    <div className="first-container">
                      <h3 className="heading">{item.heading}</h3>
                      <div className="project-subtitle">
                        {item.firstPreset} · {item.year}
                      </div>
                      <p className="sub-heading">{item.desc}</p>
                      <div className="project-tags">
                        {tags.map((tag) => (
                          <span className="project-tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-card-bottom">
                      <div className="project-stat">
                        <span className="project-stat-num">{statNumber}</span>
                        <span className="project-stat-label">{statLabel}</span>
                      </div>

                      <span className="project-view-btn">
                        <span>View case study</span>
                        <span className="project-view-circle" aria-hidden="true">
                          <i className="ri-arrow-right-line"></i>
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="project-image">
                    <img
                      src={item.backgroundImage || item.img}
                      alt={item.heading}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="resume-section">
        <div className="resume-header">
          <h2 className="resume-title">My résumé</h2>
          <p className="resume-subtitle">
            The short version: experience, education and tools, on one page.
          </p>
        </div>

        <div className="resume-grid">
          <div className="resume-card">
            <div className="resume-card-top">
              <span className="resume-card-eyebrow">Abhinay Mhatre</span>
              <h3 className="resume-card-headline">
                Full-Stack Developer &amp; UI/UX designer, building AI-powered
                web apps end to end.
              </h3>
            </div>

            <div className="resume-card-footer">
              <div className="resume-card-actions">
                <a
                  href="/Abhinay_Mhatre_Resume.pdf"
                  download="Abhinay_Mhatre_Resume.pdf"
                  className="resume-download-btn"
                >
                  <span>Download CV</span>
                  <span className="resume-download-circle" aria-hidden="true">
                    <i className="ri-arrow-right-line"></i>
                  </span>
                </a>
                <a
                  href="/Abhinay_Mhatre_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="resume-browser-link"
                >
                  View in browser
                </a>
              </div>

              <span className="resume-card-meta">
                PDF · 1 page · Navi Mumbai, India
              </span>
            </div>
          </div>

          <div className="resume-rows">
            <div className="resume-row">
              <span className="resume-row-label">Latest</span>
              <div className="resume-row-main">
                <strong className="resume-row-title">
                  Software Developer, Comflex Tech
                </strong>
                <p className="resume-row-desc">
                  Designed UI/UX in Figma for 2 web platforms and built React
                  frontends across 3 company projects, including an
                  import-export portal with 6–7 multi-step forms.
                </p>
              </div>
              <span className="resume-row-date">Apr 2025 – Mar 2026</span>
            </div>

            <div className="resume-row">
              <span className="resume-row-label">Before</span>
              <div className="resume-row-main">
                <strong className="resume-row-title">
                  Internship Trainee, Comflex Tech
                </strong>
                <p className="resume-row-desc">
                  Developed a Python application for bidirectional JSON–Excel
                  conversion, a responsive doctor website UI, and dynamic
                  HTML/Tailwind CSS pages.
                </p>
              </div>
              <span className="resume-row-date">Apr 2024 – Jun 2024</span>
            </div>

            <div className="resume-row">
              <span className="resume-row-label">Education</span>
              <div className="resume-row-main">
                <strong className="resume-row-title">
                  B.Sc. in Computer Science
                </strong>
                <p className="resume-row-desc">
                  Pillai College of Arts, Commerce &amp; Science, Panvel · CGPA:
                  9.07/10
                </p>
              </div>
              <span className="resume-row-date">2022 – 2025</span>
            </div>

            <div className="resume-row resume-row-tools">
              <span className="resume-row-label">Tools</span>
              <div className="resume-tools-list">
                {resumeTools.map((tool) => (
                  <span className="resume-tool-pill" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
