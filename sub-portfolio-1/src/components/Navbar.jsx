import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { usePageTransition } from "../context/usePageTransition";
import { useTheme } from "../context/ThemeContext";
import { useMusic } from "../context/MusicContext";
import PillButton from "./PillButton";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);
  const isClosingRef = useRef(false);
  const { pathname } = useLocation();
  const { navigateWithTransition } = usePageTransition();
  const { theme, toggleTheme } = useTheme();
  const { isPlaying, openFromNavbar } = useMusic();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen || !menuRef.current) return;
    isClosingRef.current = false;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        menuRef.current,
        { clipPath: "circle(0% at calc(100% - 2.25rem) 2.1rem)" },
        {
          clipPath: "circle(150% at calc(100% - 2.25rem) 2.1rem)",
          duration: 0.65,
          ease: "power4.inOut",
        },
      )
        .fromTo(
          ".mobile-menu-close",
          { rotation: -90, scale: 0.5, opacity: 0 },
          {
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(1.7)",
          },
          0.18,
        )
        .fromTo(
          ".mobile-menu-link",
          { yPercent: 115, skewY: 5 },
          {
            yPercent: 0,
            skewY: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power4.out",
          },
          0.22,
        )
        .fromTo(
          ".mobile-menu-footer",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
          0.36,
        );
    }, menuRef);

    return () => ctx.revert();
  }, [menuOpen]);

  const closeMenu = (onDone) => {
    if (!menuRef.current || isClosingRef.current) {
      setMenuOpen(false);
      onDone?.();
      return;
    }

    isClosingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        setMenuOpen(false);
        onDone?.();
      },
    });

    tl.to(".mobile-menu-close", {
      rotation: 90,
      scale: 0.6,
      opacity: 0,
      duration: 0.2,
      ease: "power2.in",
    })
      .to(
        ".mobile-menu-footer",
        { y: 16, opacity: 0, duration: 0.2, ease: "power2.in" },
        0,
      )
      .to(
        ".mobile-menu-link",
        {
          yPercent: 115,
          duration: 0.24,
          stagger: 0.03,
          ease: "power3.in",
        },
        0.04,
      )
      .to(
        menuRef.current,
        {
          clipPath: "circle(0% at calc(100% - 2.25rem) 2.1rem)",
          duration: 0.45,
          ease: "power4.inOut",
        },
        0.14,
      );
  };

  const handleNavClick = (e, to, options) => {
    e.preventDefault();
    if (menuOpen) {
      closeMenu(() => navigateWithTransition(to, options));
    } else {
      navigateWithTransition(to, options);
    }
  };

  const isWorksActive =
    pathname === "/work" || pathname.startsWith("/projects");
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
                  Open to roles &amp; projects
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
                <span className="nav-info-secondary">
                  Navi Mumbai · Worldwide
                </span>
              </div>
            </div>
          </div>

          <div className="site-navbar-right">
            <nav className="nav-pill" aria-label="Main navigation">
              <a
                href="/work"
                className={`nav-pill-link ${isWorksActive ? "is-active" : ""}`}
                onClick={(e) => handleNavClick(e, "/work")}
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
              className={`theme-toggle music-nav-btn ${isPlaying ? "is-playing" : ""}`}
              onClick={openFromNavbar}
              aria-label={isPlaying ? "Pause music" : "Play fav songs"}
              title={isPlaying ? "Pause music" : "Play fav songs"}
            >
              <i
                className={isPlaying ? "ri-disc-line" : "ri-music-2-line"}
                aria-hidden="true"
              ></i>
            </button>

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

            <PillButton
              label="Start a project"
              href="/start-project"
              onClick={(e) => handleNavClick(e, "/start-project")}
            />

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
        <div className="mobile-menu-overlay" ref={menuRef}>
          <button
            type="button"
            className="mobile-menu-close"
            onClick={() => closeMenu()}
            aria-label="Close navigation menu"
          >
            <i className="ri-close-line"></i>
          </button>

          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            <div className="mobile-menu-item">
              <a
                href="/"
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(e, "/")}
              >
                <span className="mobile-menu-num">01</span>
                <span>Home</span>
              </a>
            </div>
            <div className="mobile-menu-item">
              <a
                href="/work"
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(e, "/work")}
              >
                <span className="mobile-menu-num">02</span>
                <span>Works</span>
              </a>
            </div>
            <div className="mobile-menu-item">
              <a
                href="/about"
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(e, "/about")}
              >
                <span className="mobile-menu-num">03</span>
                <span>About</span>
              </a>
            </div>
            <div className="mobile-menu-item">
              <a
                href="/contacts"
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(e, "/contacts")}
              >
                <span className="mobile-menu-num">04</span>
                <span>Contact</span>
              </a>
            </div>
          </nav>

          <div className="mobile-menu-footer">
            <PillButton
              label="Start a project"
              href="/start-project"
              onClick={(e) => handleNavClick(e, "/start-project")}
            />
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
        </div>
      )}
    </>
  );
}
