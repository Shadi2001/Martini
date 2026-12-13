import FilterBar from '../common/FilterBar';

const categories = ['All', 'Healthy Meals', 'Breakfast', 'Salads', 'Snacks', 'Drinks'];
const options = categories.map((category) => ({ id: category, label: category }));

export default function MenuCategories({ selected, onChange }) {
  return <FilterBar options={options} selected={selected} onChange={onChange} />;
}
