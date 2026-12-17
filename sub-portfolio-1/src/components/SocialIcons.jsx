import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SocialIcons() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const socials = containerRef.current.querySelectorAll(".social-icon");
      const listeners = [];

      socials.forEach((elem) => {
        const icon = elem.querySelector(".i");
        const onEnter = () => {
          gsap.to(icon, {
            rotationY: 360,
            duration: 0.5,
          });
        };
        const onLeave = () => {
          gsap.to(icon, {
            rotationY: 0,
            duration: 0.5,
          });
        };

        elem.addEventListener("mouseenter", onEnter);
        elem.addEventListener("mouseleave", onLeave);
        listeners.push({ elem, onEnter, onLeave });
      });

      return () => {
        listeners.forEach(({ elem, onEnter, onLeave }) => {
          elem.removeEventListener("mouseenter", onEnter);
          elem.removeEventListener("mouseleave", onLeave);
        });
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="socials" ref={containerRef}>
      <a
        href="https://www.linkedin.com/in/abhinay-mhatre-33b5b9285"
        target="_blank"
        rel="noreferrer"
        className="linkedin social-icon"
        style={{ color: "inherit", textDecoration: "none" }}
      >
        <i className="ri-linkedin-box-fill i"></i>
        <span className="text"> LinkedIn</span>
      </a>
      <a
        href="https://github.com/abhiii1120"
        target="_blank"
        rel="noreferrer"
        className="github social-icon"
        style={{ color: "inherit", textDecoration: "none" }}
      >
        <i className="ri-github-fill i"></i>
        <span className="text"> GitHub</span>
      </a>
      <a
        href="https://leetcode.com/u/abhinaymhatre1234/"
        target="_blank"
        rel="noreferrer"
        className="leetcode social-icon"
        style={{ color: "inherit", textDecoration: "none" }}
      >
        <i className="ri-code-box-fill i"></i>
        <span className="text"> LeetCode</span>
      </a>
      <a
        href="https://x.com/AbhinayMhatre1"
        target="_blank"
        rel="noreferrer"
        className="twitter social-icon"
        style={{ color: "inherit", textDecoration: "none" }}
      >
        <i className="ri-twitter-x-fill i"></i>
        <span className="text"> X</span>
      </a>
    </div>
  );
}
