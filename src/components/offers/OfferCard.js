import BookingButton from '../booking/BookingButton';

export default function OfferCard({ offer }) {
  return (
    <article>
      <img src={offer.image} alt={offer.title} />
      <small>{offer.discount}</small>
      <h3>{offer.title}</h3>
      <p>{offer.description}</p>
      <BookingButton department={offer.departmentId} offer={offer.title}>BOOK THIS OFFER</BookingButton>
    </article>
  );
}
