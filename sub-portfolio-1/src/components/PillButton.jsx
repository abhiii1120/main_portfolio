export default function PillButton({
  label,
  href,
  onClick,
  className = "",
  as = "a",
  ...rest
}) {
  const classes = `pill-cta ${className}`.trim();

  const content = (
    <>
      <span className="pill-cta-label">{label}</span>
      <span className="pill-cta-circle" aria-hidden="true">
        <i className="ri-arrow-right-line pill-cta-arrow pill-cta-arrow-out"></i>
        <i className="ri-arrow-right-line pill-cta-arrow pill-cta-arrow-in"></i>
      </span>
    </>
  );

  if (as === "span") {
    return <span className={classes}>{content}</span>;
  }

  if (as === "button") {
    return (
      <button type="button" className={classes} onClick={onClick} {...rest}>
        {content}
      </button>
    );
  }

  return (
    <a href={href} className={classes} onClick={onClick} {...rest}>
      {content}
    </a>
  );
}
