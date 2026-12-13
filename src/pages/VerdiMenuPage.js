import { images } from '../assets/images';
import FinalCTA from '../components/booking/FinalCTA';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHero from '../components/common/PageHero';
import MenuSection from '../components/verdi/MenuSection';

export default function VerdiMenuPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Verdi', to: '/verdi' }, { label: 'Menu' }]} />
      <PageHero title="The VERDI Menu" by="by Nabil Martini" description="Fresh, balanced and ready when you are." image={images.verdi} />
      <MenuSection eyebrow="COMPLETE MENU" />
      <FinalCTA department="verdi" title="Good food is only a message away." />
    </>
  );
}
