import { images } from '../assets/images';
import FinalCTA from '../components/booking/FinalCTA';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About' }]} />
      <PageHero title="The MARTINI Story" description="A contemporary house of care, created by Nabil Martini." image={images.hero} />
      <Container className="split">
        <img src={images.clinic} alt="MARTINI clinic" />
        <div>
          <SectionHeading className="" eyebrow="OUR STORY">One vision.<br /><em>Many disciplines.</em></SectionHeading>
          <p className="lead">MARTINI was founded on a simple belief: clinical expertise and human warmth should never be separate. Today, our departments work together to support confidence from every angle.</p>
        </div>
      </Container>
      <Container className="soft infoColumns">
        <div><small>VISION</small><p>To define a more thoughtful, personal standard of care.</p></div>
        <div><small>MISSION</small><p>To unite trusted expertise, refined environments and honest guidance.</p></div>
        <div><small>PHILOSOPHY</small><p>Enhance the individual. Never erase what makes them unique.</p></div>
      </Container>
      <FinalCTA />
    </>
  );
}
