import BookingButton from '../booking/BookingButton';

export default function MealCard({ meal }) {
  return (
    <article>
      <img src={meal.image} alt={meal.name} />
      <small>{meal.category} · {meal.calories}</small>
      <h3>{meal.name}</h3>
      <p>{meal.description}</p>
      <b>{meal.ingredients}</b>
      <BookingButton department="verdi" service={meal.name}>ORDER ON WHATSAPP</BookingButton>
    </article>
  );
}
