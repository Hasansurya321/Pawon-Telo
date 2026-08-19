export default function SectionHeading({ label, title, desc, linkText, linkHref, align = 'left' }) {
  const handleClick = (e) => {
    if (linkHref?.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(linkHref);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`section-heading section-heading--${align}`}>
      {label && <span className="section-label">{label}</span>}
      {title && <h2 className="section-title">{title}</h2>}
      {desc && <p className="section-desc">{desc}</p>}
      {linkText && (
        <a href={linkHref || '#'} className="section-heading__link" onClick={handleClick}>
          {linkText} <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  );
}
