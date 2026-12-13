import MealCard from './MealCard';

export default function MealsGrid({ items }) {
  return (
    <div className="pageCards mealCards">
      {items.map((meal) => <MealCard key={meal.id} meal={meal} />)}
    </div>
  );
}
