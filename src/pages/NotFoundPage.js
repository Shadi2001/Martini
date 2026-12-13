import BookingButton from '../components/booking/BookingButton';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <section className="notFound">
      <small>MARTINI · 404</small>
      <h1>Page Not Found</h1>
      <p>The page you’re looking for may have moved.</p>
      <div>
        <Button to="/" arrow={false}>BACK HOME →</Button>
        <Button to="/services" className="outline" arrow={false}>EXPLORE SERVICES</Button>
        <BookingButton>CONTACT ON WHATSAPP</BookingButton>
      </div>
    </section>
  );
}
