import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Navbar from "../components/Navbar";
import AnimatedButton from "../components/AnimatedButton";
import Footer from "../components/Footer";
import { usePageTransition } from "../context/usePageTransition";
import { useTheme } from "../context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { name: "React.js", count: "14" },
  { name: "Next.js", count: "06" },
  { name: "TypeScript", count: "10" },
  { name: "Node.js & Express", count: "08" },
  { name: "LangChain & AI", count: "05" },
  { name: "AWS & Docker", count: "04" },
  { name: "Figma UI/UX", count: "12" },
];

const principles = [
  {
    index: "01 / 04",
    title: "Clarity. Every decision brings focus.",
    desc: "Layouts, words and motion that point visitors to what they came for.",
  },
  {
    index: "02 / 04",
    title: "Precision. From layout to motion.",
    desc: "Spacing, type and timing checked on every screen size before launch.",
  },
  {
    index: "03 / 04",
    title: "Purpose. Each choice supports a goal.",
    desc: "Every page is planned around what the business needs a visitor to do.",
  },
  {
    index: "04 / 04",
    title: "Performance. Fast, fluid, reliable.",
    desc: "A design is complete only when it works as beautifully as it looks.",
  },
];

export default function AboutPage() {
  const pageRef = useRef(null);
  const { navigateWithTransition } = usePageTransition();
  const { theme } = useTheme();

  useEffect(() => {
    const splitInstances = [];

    const ctx = gsap.context(() => {
      const mainText = new SplitType(".about-us-info span", {
        types: "chars",
        tagName: "char",
      });
      splitInstances.push(mainText);
      gsap.set(".char", { display: "inline" });

      const t1 = gsap.timeline();
      t1.from(
        ".about-us-info, .first-container, .second-container, .third-container",
        {
          y: -100,
          opacity: 0,
          duration: 0.5,
          delay: 0.5,
        },
      );

      // Second page scroll text reveal
      const whiteText = new SplitType(".second-page .white-text", {
        types: "chars",
        tagName: "span",
      });
      const orangeText = new SplitType(".second-page .orange-text", {
        types: "chars",
        tagName: "span",
      });
      splitInstances.push(whiteText, orangeText);
      gsap.set(".second-page .char", { display: "inline" });

      const t2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".second-page .main-content",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });

      t2.fromTo(
        whiteText.chars,
        { color: "#222" },
        { color: "#fff", stagger: 1.25, duration: 1 },
      ).fromTo(
        orangeText.chars,
        { color: "#222" },
        { color: "#f05038", stagger: 1.25, duration: 1 },
      );
    }, pageRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, []);

  // Theme-aware scroll reveal for "What I hold to"
  useEffect(() => {
    const splitInstances = [];
    const ctx = gsap.context(() => {
      const startColor = theme === "light" ? "#dad7cf" : "#2a2827";
      const endColor = theme === "light" ? "#141414" : "#ffffff";
      const rows = pageRef.current.querySelectorAll(".principle-row");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".principles-list",
          start: "top 75%",
          end: "bottom 55%",
          scrub: 1,
        },
      });

      rows.forEach((row) => {
        const titleEl = row.querySelector(".principle-title");
        const descEl = row.querySelector(".principle-desc");
        const split = new SplitType(titleEl, {
          types: "chars",
          tagName: "span",
        });
        splitInstances.push(split);
        gsap.set(titleEl.querySelectorAll(".char"), { display: "inline" });

        tl.fromTo(
          split.chars,
          { color: startColor },
          { color: endColor, stagger: 0.08, duration: 0.8 },
        ).fromTo(
          descEl,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          "<+=0.2",
        );
      });
    }, pageRef);

    return () => {
      ctx.revert();
      splitInstances.forEach((instance) => instance.revert());
    };
  }, [theme]);

  return (
    <div ref={pageRef} style={{ height: "100%", width: "100%" }}>
      <section className="about-page">
        <Navbar />
        <div className="main-content">
          <div className="about-us-info">
            <img
              src="https://framerusercontent.com/images/eqdgLN4Xmuz8xCo2QQ4tl2zSs.png?width=687&height=618"
              alt=""
            />
            <span>
              I&apos;m a Full-Stack Developer with 1+ year of industry experience
              (including internship) in React and UI/UX design. I build
              AI-powered applications with Node.js, LangChain, and AWS — turning
              ideas into clean, scalable products from intuitive front-end
              interfaces to solid back-end systems.
            </span>
          </div>
          <div className="sub-about-us-container">
            <div className="first-container">
              I graduated with a B.Sc. in Computer Science (9.07 CGPA) from
              Pillai College of Arts, Commerce and Science in 2025 and worked as
              a Software Developer at Comflex Tech in Thane. There, I designed
              UI/UX in Figma for web platforms, built 20+ reusable React
              components, and developed an import-export management portal with
              complex multi-step forms and API integrations.
            </div>
            <div className="second-container">
              Most of my work sits at the intersection of front-end and back-end
              development. Whether it&apos;s building interfaces that ship on
              time or architecting systems that scale, I partner closely with
              designers and product teams to bring ideas to life — clean,
              functional, and with intention.
            </div>
            <div className="third-container">
              <AnimatedButton
                label="Let's Talk"
                onClick={() => navigateWithTransition("/contacts")}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="second-page">
        <div className="main-content">
          <span className="white-text">
            {" "}
            Distinctive design for brands with
          </span>{" "}
          <span className="orange-text">
            {" "}
            taste — built to stand apart in a word of sameness.
          </span>
        </div>
        <img
          src="https://framerusercontent.com/images/XAATaexdh4vD1T6i9MTnK26usrA.png?width=1446&height=1920"
          alt=""
        />
      </section>

      <section className="about-process-section">
        <div className="about-process-grid">
          <div className="about-process-left">
            <h2 className="about-process-title">
              One person,
              <br />
              start to finish
            </h2>
          </div>

          <div className="about-process-right">
            <p className="about-process-lead">
              I work with founders, studios, and ambitious teams across the
              globe, taking each product from the first conversation to launch
              and beyond.
            </p>
            <p className="about-process-body">
              Every project starts with clear goals, your audience, and product
              architecture—set down before a single pixel or line of code moves.
              Then I design every layout mobile-first in Figma and build it with
              React, Next.js, Node.js, and modern cloud infrastructure.
            </p>
            <p className="about-process-body">
              After launch I stay on for performance tuning, AI integrations,
              and technical support so the product keeps up as your business
              grows.
            </p>

            <div className="about-capabilities-grid">
              {capabilities.map((item) => (
                <div className="about-capability-cell" key={item.name}>
                  <span className="capability-name">{item.name}</span>
                  <span className="capability-count">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-principles-section">
        <div className="principles-header">
          <h2 className="principles-heading">What I hold to</h2>
          <p className="principles-subtitle">
            Four things every project has to get right before it goes live.
          </p>
        </div>

        <div className="principles-list">
          {principles.map((item) => (
            <div className="principle-row" key={item.index}>
              <span className="principle-index">{item.index}</span>
              <h3 className="principle-title">{item.title}</h3>
              <p className="principle-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
