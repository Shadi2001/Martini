import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items }) {
  return (
    <div className="crumbs" role="navigation" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map(({ label, to }) => (
        <span key={label} aria-current={to ? undefined : 'page'}>
          › {to ? <Link to={to}>{label}</Link> : label}
        </span>
      ))}
    </div>
  );
}
