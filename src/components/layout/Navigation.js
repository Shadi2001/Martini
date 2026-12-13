import { Link, NavLink } from 'react-router-dom';
import { departments } from '../../data/departments';
import { pathForDepartment } from '../../utils/paths';

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/departments', label: 'Departments' },
  { to: '/services', label: 'Services' },
  { to: '/offers', label: 'Offers' },
  { to: '/results', label: 'Results' },
  { to: '/contact', label: 'Contact' },
];

export default function Navigation({ id, open, isHome, onNavigate }) {
  const NavigationLink = isHome ? Link : NavLink;

  return (
    <nav id={id} className={open ? 'open' : ''} aria-label="Main navigation">
      {navigation.map(({ to, label }) => {
        if (to === '/departments' && !isHome) {
          return (
            <div className="navDrop" key={to}>
              <NavigationLink to={to} onClick={onNavigate}>{label}</NavigationLink>
              <div>
                {departments.map(department => (
                  <Link key={department.id} to={pathForDepartment(department)} onClick={onNavigate}>
                    {department.shortName}
                  </Link>
                ))}
              </div>
            </div>
          );
        }

        return <NavigationLink key={to} to={to} onClick={onNavigate}>{label}</NavigationLink>;
      })}
    </nav>
  );
}
