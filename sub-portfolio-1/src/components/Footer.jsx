import { usePageTransition } from "../context/usePageTransition";
import { projectsData } from "../data/portfolioData";
import PillButton from "./PillButton";

export default function Footer() {
  const { navigateWithTransition } = usePageTransition();

  const handleLinkClick = (e, to, options) => {
    e.preventDefault();
    navigateWithTransition(to, options);
  };

  return (
    <footer className="footer-reveal-wrap">
      <div className="footer-pin-hero">
        <img
          src="https://framerusercontent.com/images/wMoYduUKAz8Xh6RTKnOvPGEbro.png"
          alt="Abhinay Mhatre portfolio backdrop"
          className="footer-pin-bg"
        />
        <div className="footer-pin-scrim" aria-hidden="true"></div>

        <div className="footer-pin-content">
          <span className="footer-pin-eyebrow">
            OPEN TO ROLES &amp; SELECT PROJECTS
          </span>
          <h2 className="footer-pin-headline">
            LET&apos;S BUILD
            <br />
            SOMETHING GREAT
          </h2>
          <PillButton
            label="Start a project"
            href="/start-project"
            className="footer-pin-cta"
            onClick={(e) => handleLinkClick(e, "/start-project")}
          />
        </div>
      </div>

      <div className="footer-sheet-wrap">
        <div className="footer-sheet">
          <div className="footer-sheet-grid">
            <div className="footer-brand-col">
              <a
                href="/"
                className="footer-brand-mark"
                onClick={(e) => handleLinkClick(e, "/")}
              >
                Abhinay
              </a>
            </div>

            <div className="footer-links-cols">
              <div className="footer-col">
                <span className="footer-col-title">NAVIGATION</span>
                <a href="/" onClick={(e) => handleLinkClick(e, "/")}>
                  Home
                </a>
                <a
                  href="/#projects"
                  onClick={(e) =>
                    handleLinkClick(e, "/", { scrollTarget: "#projects" })
                  }
                >
                  Works
                </a>
                <a href="/about" onClick={(e) => handleLinkClick(e, "/about")}>
                  About
                </a>
                <a
                  href="/contacts"
                  onClick={(e) => handleLinkClick(e, "/contacts")}
                >
                  Contact
                </a>
              </div>

              <div className="footer-col">
                <span className="footer-col-title">PROJECTS</span>
                {projectsData.slice(0, 4).map((project) => (
                  <a
                    key={project.src}
                    href={`/projects/${project.src}`}
                    onClick={(e) =>
                      handleLinkClick(e, `/projects/${project.src}`)
                    }
                  >
                    {project.heading}
                  </a>
                ))}
              </div>

              <div className="footer-col">
                <span className="footer-col-title">CONNECT</span>
                <a
                  href="https://www.linkedin.com/in/abhinay-mhatre-33b5b9285"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/abhiii1120"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://leetcode.com/u/abhinaymhatre1234/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LeetCode
                </a>
                <a
                  href="https://x.com/AbhinayMhatre1"
                  target="_blank"
                  rel="noreferrer"
                >
                  X (Twitter)
                </a>
              </div>
            </div>

            <div className="footer-contact-col">
              <div className="footer-contact-item">
                <span className="footer-col-title">EMAIL</span>
                <a href="mailto:abhinaymhatre1234@gmail.com">
                  abhinaymhatre1234@gmail.com
                </a>
              </div>

              <div className="footer-contact-item">
                <span className="footer-col-title">PHONE</span>
                <a href="tel:+917738281080">+91 7738281080</a>
              </div>

              <div className="footer-contact-item">
                <span className="footer-col-title">LOCATION</span>
                <span>Navi Mumbai, India</span>
                <span className="footer-contact-note">Working worldwide</span>
              </div>
            </div>
          </div>

          <div className="footer-sheet-socials">
            <a
              href="https://www.linkedin.com/in/abhinay-mhatre-33b5b9285"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <i className="ri-linkedin-box-fill" aria-hidden="true"></i>
            </a>
            <a
              href="https://github.com/abhiii1120"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <i className="ri-github-fill" aria-hidden="true"></i>
            </a>
            <a
              href="https://leetcode.com/u/abhinaymhatre1234/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              title="LeetCode"
            >
              <i className="ri-code-box-fill" aria-hidden="true"></i>
            </a>
            <a
              href="https://x.com/AbhinayMhatre1"
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter)"
              title="X (Twitter)"
            >
              <i className="ri-twitter-x-fill" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 ABHINAY MHATRE</span>
          <span>FULL-STACK &amp; UI/UX DEVELOPER</span>
        </div>
      </div>
    </footer>
  );
}
