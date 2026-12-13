import { images } from '../assets/images';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHero from '../components/common/PageHero';
import OffersSection from '../components/offers/OffersSection';

export default function OffersPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Offers' }]} />
      <PageHero title="MARTINI Offers" description="Curated introductions to our most requested treatments." image={images.skin} />
      <OffersSection />
    </>
  );
}
