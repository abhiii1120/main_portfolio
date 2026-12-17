import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projectsData } from "../data/portfolioData";

const BASE_URL = "https://main-portfolio-six-pink.vercel.app";

const ROUTE_META = {
  "/": {
    title:
      "Abhinay Mhatre — Full-Stack Developer | React, Node.js, LangChain & AWS",
    description:
      "Portfolio of Abhinay Mhatre, a Full-Stack & UI/UX Developer with 1+ year of experience building React, TypeScript, Node.js, LangChain AI, and AWS cloud products.",
  },
  "/work": {
    title: "Work — Abhinay Mhatre",
    description:
      "Full-stack AI platforms, cloud-deployed web apps, and UI/UX case studies built by Abhinay Mhatre.",
  },
  "/about": {
    title: "About — Abhinay Mhatre",
    description:
      "About Abhinay Mhatre — Full-Stack Developer at Comflex Tech, B.Sc. Computer Science graduate, and UI/UX builder.",
  },
  "/contacts": {
    title: "Hire Me — Abhinay Mhatre",
    description:
      "Get in touch with Abhinay Mhatre for Full-Stack, Frontend, or AI engineering roles and collaborations.",
  },
  "/start-project": {
    title: "Start a Project — Abhinay Mhatre",
    description:
      "Share your project scope, timeline, and goals with Abhinay Mhatre.",
  },
};

function setMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute(attr, value);
  }
}

export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    let meta = ROUTE_META[pathname];

    if (!meta && pathname.startsWith("/projects")) {
      const slug = pathname.replace(/^\/projects\/?/, "");
      const project =
        projectsData.find((p) => p.src === slug) || projectsData[0];
      meta = {
        title: `${project.heading} — Abhinay Mhatre`,
        description: project.desc,
      };
    }

    if (!meta) {
      meta = ROUTE_META["/"];
    }

    const canonicalUrl = `${BASE_URL}${pathname === "/" ? "/" : pathname}`;
    document.title = meta.title;
    setMetaTag('meta[name="description"]', "content", meta.description);
    setMetaTag('link[rel="canonical"]', "href", canonicalUrl);
    setMetaTag('meta[property="og:title"]', "content", meta.title);
    setMetaTag('meta[property="og:description"]', "content", meta.description);
    setMetaTag('meta[property="og:url"]', "content", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "content", meta.title);
    setMetaTag(
      'meta[name="twitter:description"]',
      "content",
      meta.description,
    );
  }, [pathname]);

  return null;
}
