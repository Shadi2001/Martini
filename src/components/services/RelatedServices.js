import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ServiceGrid from './ServiceGrid';

export default function RelatedServices({ items }) {
  return (
    <Container>
      <SectionHeading className="" eyebrow="YOU MAY ALSO CONSIDER">Related <em>treatments.</em></SectionHeading>
      <ServiceGrid items={items} />
    </Container>
  );
}
