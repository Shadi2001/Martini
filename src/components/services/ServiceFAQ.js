import { faqs } from '../../data/faqs';
import Accordion from '../common/Accordion';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function ServiceFAQ({ items = faqs }) {
  return (
    <Container className="faq">
      <SectionHeading className="" eyebrow="FREQUENTLY ASKED">Good questions,<br /><em>clearly answered.</em></SectionHeading>
      <Accordion items={items} />
    </Container>
  );
}
