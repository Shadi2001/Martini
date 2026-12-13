import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import BookingButton from '../booking/BookingButton';
import MobileMenu from './MobileMenu';
import Navigation from './Navigation';

export default function Header({ isHome, department, service }) {
  const [open, setOpen] = useState(false);
  const navigationId = useId();

  return (
    <header className={isHome ? undefined : 'internalHeader'}>
      <MobileMenu open={open} navigationId={navigationId} onToggle={() => setOpen(value => !value)} />
      <Link className="logo" to="/" onClick={() => setOpen(false)}>
        MARTINI<span>BY NABIL MARTINI</span>
      </Link>
      <Navigation id={navigationId} open={open} isHome={isHome} onNavigate={() => setOpen(false)} />
      <BookingButton department={department} service={service} inlineArrow={!isHome}>
        {isHome ? 'BOOK A VISIT' : 'BOOK NOW'}
      </BookingButton>
    </header>
  );
}
