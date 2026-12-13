import { images } from '../assets/images';
import BookingButton from '../components/booking/BookingButton';
import FinalCTA from '../components/booking/FinalCTA';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import HowToOrder from '../components/verdi/HowToOrder';
import MenuSection from '../components/verdi/MenuSection';

export default function VerdiPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Verdi' }]} />
      <PageHero title="Healthy meals delivered wherever you are." by="VERDI · by Nabil Martini" description="Nourishment, reimagined for modern life." image={images.verdi}>
        <BookingButton department="verdi">ORDER NOW</BookingButton>
      </PageHero>
      <Container className="split">
        <img src={images.verdi} alt="Verdi" />
        <div>
          <SectionHeading className="" eyebrow="ABOUT VERDI">Good food,<br /><em>beautifully balanced.</em></SectionHeading>
          <p className="lead">Fresh ingredients, considered nutrition and generous flavor in every meal.</p>
        </div>
      </Container>
      <MenuSection eyebrow="FEATURED MEALS" />
      <HowToOrder />
      <FinalCTA department="verdi" title="Good food is only a message away." />
    </>
  );
}
