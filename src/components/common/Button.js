import { Link } from 'react-router-dom';

export default function Button({ to, children, className = 'btn', arrow = true, ...props }) {
  const content = <>{children}{arrow && <span className="arrow">→</span>}</>;

  if (to) {
    return <Link className={className} to={to} {...props}>{content}</Link>;
  }

  return <button type="button" className={className} {...props}>{content}</button>;
}
