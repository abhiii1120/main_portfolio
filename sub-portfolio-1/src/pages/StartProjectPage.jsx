import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "../components/Navbar";
import PillButton from "../components/PillButton";

const STEPS = [
  { id: 1, num: "01", label: "Services" },
  { id: 2, num: "02", label: "Scope" },
  { id: 3, num: "03", label: "Details" },
  { id: 4, num: "04", label: "Review" },
];

const SERVICE_OPTIONS = [
  {
    id: "Web design",
    desc: "Custom websites designed from a blank page for clarity, structure and intent.",
  },
  {
    id: "Development",
    desc: "Pixel-perfect builds that load fast, scale cleanly and are easy to maintain.",
  },
  {
    id: "UI/UX",
    desc: "Structure, wireframes and flows grounded in how your visitors actually behave.",
  },
  {
    id: "E-commerce",
    desc: "Stores that sell the product properly, from product pages to checkout.",
  },
  {
    id: "Care & support",
    desc: "Updates, speed and technical support after launch, for as long as you need.",
    fullWidth: true,
  },
];

const PROJECT_TYPES = [
  { value: "Landing page", hint: "One page, one goal" },
  { value: "Full-stack web app", hint: "Custom frontend, API & database" },
  { value: "AI / RAG product", hint: "LLM workflows, search & chat" },
  { value: "Portfolio / Agency site", hint: "Multi-page editorial showcase" },
  { value: "E-commerce store", hint: "Catalog, cart & checkout" },
];

const BUDGET_OPTIONS = [
  "₹40,000 – ₹75,000",
  "₹75,000 – ₹1,25,000",
  "₹1,25,000 – ₹2,00,000",
  "Above ₹2,00,000",
];

const LAUNCH_OPTIONS = [
  "As soon as possible",
  "In 1 to 3 months",
  "In 3 to 6 months",
  "Just planning ahead",
];

const LOCATION_OPTIONS = [
  "India",
  "United States",
  "United Kingdom",
  "Europe",
  "Middle East",
  "Remote / Other",
].map((loc) => ({ value: loc }));

function CustomSelect({ id, value, options, onChange, compact = false }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const activeOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={`sp-custom-select ${compact ? "is-compact" : ""} ${
        open ? "is-open" : ""
      }`}
    >
      <button
        id={id}
        type="button"
        className="sp-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <div className="sp-select-preview">
          <strong>{activeOption?.value}</strong>
          {activeOption?.hint && <span>{activeOption.hint}</span>}
        </div>
        <i className="ri-arrow-down-s-line sp-select-chevron" aria-hidden="true"></i>
      </button>

      {open && (
        <div className="sp-select-menu" role="listbox">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`sp-select-option ${isSelected ? "is-selected" : ""}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <div className="sp-option-copy">
                  <strong>{opt.value}</strong>
                  {opt.hint && <span>{opt.hint}</span>}
                </div>
                {isSelected && (
                  <i className="ri-check-line sp-option-check" aria-hidden="true"></i>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function StartProjectPage() {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState(["Web design"]);
  const [projectType, setProjectType] = useState("Landing page");
  const [budget, setBudget] = useState("₹40,000 – ₹75,000");
  const [launch, setLaunch] = useState("As soon as possible");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("India");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const toggleService = (id) => {
    setServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const goToStep = (targetStep) => {
    setError("");
    setStep(targetStep);
  };

  const handleContinue = () => {
    setError("");
    if (step === 1 && services.length === 0) {
      setError("Please select at least one service.");
      return;
    }
    if (step === 3) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }
      if (!isEmailValid) {
        setError("Please enter a valid email address.");
        return;
      }
    }
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handleSend = async () => {
    setError("");
    setIsSubmitting(true);

    const summary = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Services: ${services.join(", ")}`,
      `Project: ${projectType}`,
      `Budget: ${budget}`,
      `Launch: ${launch}`,
      `Location: ${location}`,
      website.trim() ? `Current website: ${website.trim()}` : null,
      message.trim() ? `\nMessage:\n${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: name.trim(),
            to_name: import.meta.env.VITE_EMAILJS_TO_NAME || "Abhinay",
            from_email: email.trim(),
            to_email:
              import.meta.env.VITE_EMAILJS_TO_EMAIL ||
              "abhinaymhatre1234@gmail.com",
            message: summary,
          },
          publicKey,
        );
      }
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to send enquiry:", err);
      setError("Something went wrong sending your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPercent = (step / 4) * 100;

  return (
    <div className="start-project-page">
      <Navbar />

      <main className="start-project-main">
        <div className="start-project-left">
          <h1 className="start-project-heading">
            Tell me about
            <br />
            the project
          </h1>
          <p className="start-project-intro">
            Four short steps, about two minutes. I read every enquiry myself and
            reply within one working day.
          </p>

          <div className="start-project-email-block">
            <span className="sp-meta-label">Email</span>
            <a
              href="mailto:abhinaymhatre1234@gmail.com"
              className="sp-email-link"
            >
              abhinaymhatre1234@gmail.com
            </a>
          </div>

          <div className="start-project-meta-grid">
            <div className="sp-meta-cell">
              <span className="sp-meta-label">Where</span>
              <p className="sp-meta-value">
                Working with clients worldwide, across time zones
              </p>
            </div>
            <div className="sp-meta-cell">
              <span className="sp-meta-label">Reply</span>
              <p className="sp-meta-value">
                By email or WhatsApp, within one working day
              </p>
            </div>
          </div>

          <div className="sp-meta-now">
            <span className="sp-meta-label">Now</span>
            <span className="sp-now-status">
              <span className="sp-status-dot" aria-hidden="true"></span>
              Available for projects
            </span>
          </div>
        </div>

        <section className="start-project-card" aria-label="Project enquiry">
          <div className="sp-stepper">
            <div className="sp-step-tabs">
              {STEPS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`sp-step-tab ${step === s.id ? "is-current" : ""} ${
                    step > s.id ? "is-done" : ""
                  }`}
                  onClick={() => {
                    if (!submitted) goToStep(s.id);
                  }}
                >
                  <span className="sp-step-num">{s.num}</span>
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
            <div className="sp-progress-track">
              <div
                className="sp-progress-fill"
                style={{ width: `${progressPercent}%` }}
              >
                <span className="sp-progress-dot" aria-hidden="true"></span>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="sp-submitted">
              <div className="sp-submitted-icon" aria-hidden="true">
                <i className="ri-check-line"></i>
              </div>
              <h2 className="sp-step-title">Enquiry received</h2>
              <p className="sp-step-sub">
                Thanks, {name || "friend"}. I&apos;ve got your brief for{" "}
                <strong>{projectType}</strong> and will reply to{" "}
                <strong>{email}</strong> within one working day.
              </p>
              <button
                type="button"
                className="sp-reset-btn"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <>
              <div className="sp-step-body">
                {step === 1 && (
                  <>
                    <h2 className="sp-step-title">What do you need?</h2>
                    <p className="sp-step-sub">Choose as many as apply.</p>

                    <div className="sp-services-grid">
                      {SERVICE_OPTIONS.map((opt) => {
                        const selected = services.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={`sp-service-card ${
                              selected ? "is-selected" : ""
                            } ${opt.fullWidth ? "is-full" : ""}`}
                            onClick={() => toggleService(opt.id)}
                          >
                            <span
                              className="sp-radio-circle"
                              aria-hidden="true"
                            >
                              {selected && <i className="ri-check-line"></i>}
                            </span>
                            <div className="sp-service-copy">
                              <strong>{opt.id}</strong>
                              <span>{opt.desc}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="sp-step-title">Scope and timing</h2>
                    <p className="sp-step-sub">
                      A rough idea is fine. Every project gets a written quote
                      after the first call.
                    </p>

                    <div className="sp-field-group">
                      <label className="sp-field-label" htmlFor="sp-project">
                        Project
                      </label>
                      <CustomSelect
                        id="sp-project"
                        value={projectType}
                        options={PROJECT_TYPES}
                        onChange={setProjectType}
                      />
                    </div>

                    <div className="sp-field-group">
                      <span className="sp-field-label">Budget</span>
                      <div className="sp-chips-row">
                        {BUDGET_OPTIONS.map((item) => {
                          const selected = budget === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              className={`sp-chip ${
                                selected ? "is-selected" : ""
                              }`}
                              onClick={() => setBudget(item)}
                            >
                              <span
                                className="sp-radio-circle"
                                aria-hidden="true"
                              >
                                {selected && <i className="ri-check-line"></i>}
                              </span>
                              <span>{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="sp-field-group">
                      <span className="sp-field-label">Launch</span>
                      <div className="sp-chips-row">
                        {LAUNCH_OPTIONS.map((item) => {
                          const selected = launch === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              className={`sp-chip ${
                                selected ? "is-selected" : ""
                              }`}
                              onClick={() => setLaunch(item)}
                            >
                              <span
                                className="sp-radio-circle"
                                aria-hidden="true"
                              >
                                {selected && <i className="ri-check-line"></i>}
                              </span>
                              <span>{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="sp-step-title">About you</h2>
                    <p className="sp-step-sub">
                      So I know who to reply to. Fields marked optional can be
                      left blank.
                    </p>

                    <div className="sp-inputs-grid">
                      <div className="sp-input-field">
                        <label htmlFor="sp-name">Name</label>
                        <input
                          id="sp-name"
                          type="text"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>

                      <div className="sp-input-field">
                        <label htmlFor="sp-email">Email</label>
                        <div className="sp-input-with-icon">
                          <input
                            id="sp-email"
                            type="email"
                            placeholder="you@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                          {isEmailValid && (
                            <i
                              className="ri-check-line sp-valid-check"
                              aria-hidden="true"
                            ></i>
                          )}
                        </div>
                      </div>

                      <div className="sp-input-field">
                        <div className="sp-label-row">
                          <label htmlFor="sp-location">Location</label>
                          <span className="sp-optional">optional</span>
                        </div>
                        <CustomSelect
                          id="sp-location"
                          value={location}
                          options={LOCATION_OPTIONS}
                          onChange={setLocation}
                          compact
                        />
                      </div>

                      <div className="sp-input-field">
                        <div className="sp-label-row">
                          <label htmlFor="sp-website">Current website</label>
                          <span className="sp-optional">optional</span>
                        </div>
                        <input
                          id="sp-website"
                          type="text"
                          placeholder="yourcompany.com"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </div>

                      <div className="sp-input-field is-full">
                        <div className="sp-label-row">
                          <label htmlFor="sp-message">
                            What&apos;s prompting the project?
                          </label>
                          <span className="sp-optional">optional</span>
                        </div>
                        <textarea
                          id="sp-message"
                          rows={4}
                          placeholder="What's not working today, and what would a good result look like?"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {step === 4 && (
                  <>
                    <h2 className="sp-step-title">Check and send</h2>
                    <p className="sp-step-sub">
                      Here is what I&apos;ll receive. Change anything before you
                      send it.
                    </p>

                    <div className="sp-review-list">
                      <div className="sp-review-row">
                        <span className="sp-review-label">Services</span>
                        <span className="sp-review-value">
                          {services.join(", ")}
                        </span>
                        <button
                          type="button"
                          className="sp-edit-btn"
                          onClick={() => goToStep(1)}
                        >
                          Edit
                        </button>
                      </div>

                      <div className="sp-review-row">
                        <span className="sp-review-label">Project</span>
                        <span className="sp-review-value">{projectType}</span>
                        <button
                          type="button"
                          className="sp-edit-btn"
                          onClick={() => goToStep(2)}
                        >
                          Edit
                        </button>
                      </div>

                      <div className="sp-review-row">
                        <span className="sp-review-label">Budget</span>
                        <span className="sp-review-value">{budget}</span>
                        <button
                          type="button"
                          className="sp-edit-btn"
                          onClick={() => goToStep(2)}
                        >
                          Edit
                        </button>
                      </div>

                      <div className="sp-review-row">
                        <span className="sp-review-label">Launch</span>
                        <span className="sp-review-value">{launch}</span>
                        <button
                          type="button"
                          className="sp-edit-btn"
                          onClick={() => goToStep(2)}
                        >
                          Edit
                        </button>
                      </div>

                      <div className="sp-review-row">
                        <span className="sp-review-label">From</span>
                        <div className="sp-review-value-stack">
                          <strong>{name || "—"}</strong>
                          <span>
                            {email || "—"}
                            {location ? ` · ${location}` : ""}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="sp-edit-btn"
                          onClick={() => goToStep(3)}
                        >
                          Edit
                        </button>
                      </div>

                      <div className="sp-review-row">
                        <span className="sp-review-label">Message</span>
                        <span className="sp-review-value">
                          {message.trim() || "—"}
                        </span>
                        <button
                          type="button"
                          className="sp-edit-btn"
                          onClick={() => goToStep(3)}
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {error && <p className="sp-error">{error}</p>}
              </div>

              <div className="sp-card-footer">
                {step > 1 ? (
                  <button
                    type="button"
                    className="sp-back-btn"
                    onClick={() => goToStep(step - 1)}
                  >
                    <span className="sp-back-circle" aria-hidden="true">
                      <i className="ri-arrow-left-line"></i>
                    </span>
                    <span>Back</span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="sp-footer-right">
                  <span className="sp-step-counter">Step {step} of 4</span>
                  {step < 4 ? (
                    <button
                      type="button"
                      className="sp-continue-btn"
                      onClick={handleContinue}
                    >
                      <span>Continue</span>
                      <span className="sp-continue-circle" aria-hidden="true">
                        <i className="ri-arrow-right-line"></i>
                      </span>
                    </button>
                  ) : (
                    <PillButton
                      as="button"
                      label={isSubmitting ? "Sending..." : "Send enquiry"}
                      onClick={handleSend}
                      disabled={isSubmitting}
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
