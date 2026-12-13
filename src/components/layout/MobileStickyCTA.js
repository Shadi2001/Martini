import BookingButton from '../booking/BookingButton';
import useWhatsApp from '../../hooks/useWhatsApp';

export default function MobileStickyCTA({ department, service }) {
  const { href } = useWhatsApp();

  return (
    <div className="mobileSticky">
      <a href={href({ message: `Hello, I am interested in ${service}.` })}>WHATSAPP</a>
      <BookingButton department={department} service={service}>BOOK NOW</BookingButton>
    </div>
  );
}
