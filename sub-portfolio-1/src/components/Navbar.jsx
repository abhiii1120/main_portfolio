import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { usePageTransition } from "../context/usePageTransition";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const { navigateWithTransition } = usePageTransition();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, to, options) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateWithTransition(to, options);
  };

  const isWorksActive = pathname === "/" || pathname.startsWith("/projects");
  const isAboutActive = pathname.startsWith("/about");
  const isContactActive = pathname.startsWith("/contacts");

  return (
    <>
      <header className="site-navbar">
        <div className="site-navbar-inner">
          <div className="site-navbar-left">
            <a
              href="/"
              className="brand-mark"
              onClick={(e) => handleNavClick(e, "/")}
            >
              Abhinay
            </a>

            <div className={`nav-info-group ${isScrolled ? "is-hidden" : ""}`}>
              <div className="nav-info-block">
                <span className="nav-info-primary">
                  <span className="status-dot" aria-hidden="true"></span>
                  Available for projects
                </span>
                <a
                  href="mailto:abhinaymhatre1234@gmail.com"
                  className="nav-info-secondary"
                >
                  abhinaymhatre1234@gmail.com
                </a>
              </div>

              <div className="nav-info-block">
                <span className="nav-info-primary">
                  Full-Stack &amp; UI/UX Developer
                </span>
                <span className="nav-info-secondary">Working worldwide</span>
              </div>
            </div>
          </div>

          <div className="site-navbar-right">
            <nav className="nav-pill" aria-label="Main navigation">
              <a
                href="/#projects"
                className={`nav-pill-link ${isWorksActive ? "is-active" : ""}`}
                onClick={(e) =>
                  handleNavClick(e, "/", { scrollTarget: "#projects" })
                }
              >
                Works
              </a>
              <a
                href="/about"
                className={`nav-pill-link ${isAboutActive ? "is-active" : ""}`}
                onClick={(e) => handleNavClick(e, "/about")}
              >
                About
              </a>
              <a
                href="/contacts"
                className={`nav-pill-link ${isContactActive ? "is-active" : ""}`}
                onClick={(e) => handleNavClick(e, "/contacts")}
              >
                Contact
              </a>
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              <i
                className={theme === "dark" ? "ri-sun-line" : "ri-moon-line"}
                aria-hidden="true"
              ></i>
            </button>

            <a
              href="/contacts"
              className="nav-cta-btn"
              onClick={(e) => handleNavClick(e, "/contacts")}
            >
              <span>Start a project</span>
              <span className="nav-cta-circle" aria-hidden="true">
                <i className="ri-arrow-right-line"></i>
              </span>
            </a>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <i className="ri-menu-line" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu-overlay">
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <i className="ri-close-line"></i>
          </button>
          <a href="/" onClick={(e) => handleNavClick(e, "/")}>
            Home
          </a>
          <a
            href="/#projects"
            onClick={(e) =>
              handleNavClick(e, "/", { scrollTarget: "#projects" })
            }
          >
            Works
          </a>
          <a href="/about" onClick={(e) => handleNavClick(e, "/about")}>
            About
          </a>
          <a href="/contacts" onClick={(e) => handleNavClick(e, "/contacts")}>
            Contact
          </a>
          <button
            type="button"
            className="mobile-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <i
              className={theme === "dark" ? "ri-sun-line" : "ri-moon-line"}
              aria-hidden="true"
            ></i>
            <span>{theme === "dark" ? "Light Theme" : "Dark Theme"}</span>
          </button>
        </div>
      )}
    </>
  );
}
