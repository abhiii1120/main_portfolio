import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Navbar from "../components/Navbar";
import SocialIcons from "../components/SocialIcons";
import Footer from "../components/Footer";
import ImageTrail from "../components/ImageTrail";
import { projectsData, testimonialsData } from "../data/portfolioData";
import { usePageTransition } from "../context/usePageTransition";
import { useTheme } from "../context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const pageRef = useRef(null);
  const testimonialTextRef = useRef(null);
  const hasClickedTestimonialRef = useRef(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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

  // Testimonials text reveal (scroll-triggered initially, immediate color when switched)
  useEffect(() => {
    const container = testimonialTextRef.current;
    if (!container) return;

    const splitInstances = [];
    const ctx = gsap.context(() => {
      const whiteEl = container.querySelector(".testimonials-white-text");
      const orangeEl = container.querySelector(".testimonials-orange-text");

      if (hasClickedTestimonialRef.current) {
        if (whiteEl) whiteEl.style.color = "#fff";
        if (orangeEl) orangeEl.style.color = "#f05038";
        return;
      }

      const tWhite = new SplitType(whiteEl, {
        types: "chars",
        tagName: "span",
      });
      const tOrange = new SplitType(orangeEl, {
        types: "chars",
        tagName: "span",
      });
      splitInstances.push(tWhite, tOrange);

      gsap.set(container.querySelectorAll(".char"), { display: "inline" });

      const t3 = gsap.timeline({
        scrollTrigger: {
          trigger: ".testimonial",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      const startColor = theme === "light" ? "#dad7cf" : "#222";
      const whiteEnd = theme === "light" ? "#141414" : "#ffffff";

      t3.fromTo(
        tWhite.chars,
        { color: startColor },
        { color: whiteEnd, stagger: 1.25, duration: 1 },
      ).fromTo(
        tOrange.chars,
        { color: startColor },
        { color: "#f05038", stagger: 1.25, duration: 1 },
      );
    }, container);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, [activeTestimonial, theme]);

  const currentTestimonial = testimonialsData[activeTestimonial];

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

      <section className="testimonials">
        <div className="title">// Testimonials</div>
        <div className="testimonials-container">
          <div className="testimonial">
            <div className="left-container">
              <div
                className="revealing-text"
                key={activeTestimonial}
                ref={testimonialTextRef}
              >
                <span className="number">
                  <span className="orange-number">
                    {currentTestimonial.number}
                  </span>
                  /03
                </span>
                <span className="testimonials-white-text">
                  {currentTestimonial.whiteText}
                </span>
                <span className="testimonials-orange-text">
                  {currentTestimonial.orangeText}
                </span>
              </div>
              <div className="name-container">
                {currentTestimonial.name}{" "}
                <span className="designation">
                  {currentTestimonial.designation}
                </span>
              </div>
            </div>
            <div className="right-container">
              {testimonialsData.map((t, idx) => (
                <div
                  key={t.number}
                  className={`image-1 ${activeTestimonial === idx ? "active" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    hasClickedTestimonialRef.current = true;
                    setActiveTestimonial(idx);
                  }}
                >
                  <img src={t.image} alt={t.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
