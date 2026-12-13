import BookingButton from '../booking/BookingButton';

export default function LocationCard({ location, departmentId }) {
  return (
    <article>
      <img src={location.image} alt={location.name} />
      <h3>{location.name}</h3>
      <p>{location.address}</p>
      <p>{location.hours}</p>
      <small>{location.phone}</small>
      <b>{location.services}</b>
      <div>
        <BookingButton department={departmentId}>WHATSAPP</BookingButton>
        <a className="outline" href="https://maps.google.com" target="_blank" rel="noreferrer">DIRECTIONS</a>
      </div>
    </article>
  );
}
