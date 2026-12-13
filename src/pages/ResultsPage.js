import { useState } from 'react';
import { images } from '../assets/images';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import FilterBar from '../components/common/FilterBar';
import PageHero from '../components/common/PageHero';
import ResultsGallery from '../components/results/ResultsGallery';
import { departmentFilters } from '../data/departmentFilters';
import { results } from '../data/results';

export default function ResultsPage() {
  const [filter, setFilter] = useState('all');
  const items = filter === 'all' ? results : results.filter((result) => result.departmentId === filter);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Results' }]} />
      <PageHero title="Before & After" description="Real journeys. Considered treatment. Results that remain true to the individual." image={images.derma} />
      <Container>
        <FilterBar options={departmentFilters} selected={filter} onChange={setFilter} />
        <ResultsGallery items={items} />
      </Container>
    </>
  );
}
