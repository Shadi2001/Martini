import { offers } from '../../data/offers';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import OfferCard from './OfferCard';

export default function OffersSection({ departmentId }) {
  const items = departmentId ? offers.filter((offer) => offer.departmentId === departmentId) : offers;

  return (
    <Container>
      <SectionHeading className="" eyebrow="CURATED OFFERS">A considered place<br /><em>to begin.</em></SectionHeading>
      <div className="pageCards offerCards">
        {items.map((offer) => <OfferCard key={offer.id} offer={offer} />)}
      </div>
    </Container>
  );
}
