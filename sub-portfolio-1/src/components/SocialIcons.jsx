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
      <div className="linkedin social-icon">
        <i className="ri-linkedin-box-fill i"></i>
        <span className="text"> LinkedIn</span>
      </div>
      <div className="github social-icon">
        <i className="ri-github-fill i"></i>
        <span className="text"> GitHub</span>
      </div>
      <div className="leetcode social-icon">
        <i className="ri-code-box-fill i"></i>
        <span className="text"> LeetCode</span>
      </div>
      <div className="twitter social-icon">
        <i className="ri-twitter-x-fill i"></i>
        <span className="text"> X</span>
      </div>
    </div>
  );
}
