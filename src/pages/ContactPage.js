import { images } from '../assets/images';
import BookingButton from '../components/booking/BookingButton';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import LocationsSection from '../components/locations/LocationsSection';

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <PageHero title="Let’s Talk" description="Questions, appointments and directions—our care team is here." image={images.clinic} />
      <Container className="contactGrid">
        <div>
          <small>WHATSAPP</small>
          <h3>+963 00 000 0000</h3>
          <BookingButton>START A CONVERSATION</BookingButton>
        </div>
        <div>
          <small>WORKING HOURS</small>
          <h3>Saturday–Thursday<br />10:00–20:00</h3>
        </div>
        <div>
          <small>INSTAGRAM</small>
          <h3>@martini.placeholder</h3>
          <a className="outline" href="https://instagram.com" target="_blank" rel="noreferrer">VISIT INSTAGRAM</a>
        </div>
      </Container>
      <LocationsSection />
    </>
  );
}
