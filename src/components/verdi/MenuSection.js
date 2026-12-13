import { useState } from 'react';
import { meals } from '../../data/meals';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import MealsGrid from './MealsGrid';
import MenuCategories from './MenuCategories';

export default function MenuSection({ eyebrow }) {
  const [category, setCategory] = useState('All');
  const items = category === 'All' ? meals : meals.filter((meal) => meal.category === category);

  return (
    <Container>
      <SectionHeading className="" eyebrow={eyebrow}>Made to help you<br /><em>feel good.</em></SectionHeading>
      <MenuCategories selected={category} onChange={setCategory} />
      <MealsGrid items={items} />
    </Container>
  );
}
