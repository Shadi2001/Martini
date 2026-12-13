export default function SectionHeading({ eyebrow, children, description, className = 'title' }) {
  if (!className) {
    return <><div className="kicker">{eyebrow}</div><h2>{children}</h2></>;
  }

  return (
    <div className={className}>
      <small>{eyebrow}</small>
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
