import { useCallback, useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BookingContext } from '../../hooks/useBooking';
import useWhatsApp from '../../hooks/useWhatsApp';
import BookingModal from '../booking/BookingModal';
import FloatingWhatsApp from './FloatingWhatsApp';
import Footer from './Footer';
import Header from './Header';

export default function SiteLayout() {
  const [booking, setBooking] = useState(null);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const { department, service } = useWhatsApp();

  const openBooking = useCallback((data = {}) => setBooking(data), []);
  const closeBooking = useCallback(() => setBooking(null), []);
  const bookingContext = useMemo(() => ({ openBooking, closeBooking }), [openBooking, closeBooking]);

  useEffect(() => {
    window.scrollTo(0, 0);
    closeBooking();
  }, [pathname, closeBooking]);

  return (
    <BookingContext.Provider value={bookingContext}>
      <div>
        <Header key={pathname} isHome={isHome} department={department?.id} service={service?.name} />
        <Outlet />
        <Footer />
        <FloatingWhatsApp isHome={isHome} />
        <BookingModal data={booking} onClose={closeBooking} />
      </div>
    </BookingContext.Provider>
  );
}
