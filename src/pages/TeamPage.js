import { images } from '../assets/images';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHero from '../components/common/PageHero';
import DoctorsGrid from '../components/doctors/DoctorsGrid';

export default function TeamPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Team' }]} />
      <PageHero title="Meet Our Specialists" description="A multidisciplinary team united by expertise, honesty and care." image={images.clinic} />
      <DoctorsGrid />
    </>
  );
}
