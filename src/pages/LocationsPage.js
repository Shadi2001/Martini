import { images } from '../assets/images';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHero from '../components/common/PageHero';
import LocationsSection from '../components/locations/LocationsSection';

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Locations' }]} />
      <PageHero title="Our Locations" description="MARTINI care in calm, considered surroundings." image={images.clinic} />
      <LocationsSection />
    </>
  );
}
