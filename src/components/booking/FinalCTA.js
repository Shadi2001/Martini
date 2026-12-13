import BookingButton from './BookingButton';

export default function FinalCTA({ department, title = 'Your journey starts with a conversation.' }) {
  return (
    <section className="finalCta">
      <div className="kicker">COME AS YOU ARE</div>
      <h2>{title}</h2>
      <p>Our care team is ready to listen, answer your questions and guide your next step.</p>
      <BookingButton department={department}>CONTINUE TO WHATSAPP</BookingButton>
    </section>
  );
}
