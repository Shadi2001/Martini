import { useState } from 'react';
import { images } from '../assets/images';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import FilterBar from '../components/common/FilterBar';
import PageHero from '../components/common/PageHero';
import ServiceGrid from '../components/services/ServiceGrid';
import { departmentFilters } from '../data/departmentFilters';
import { services } from '../data/services';

export default function ServicesPage() {
  const [filter, setFilter] = useState('all');
  const items = filter === 'all' ? services : services.filter((service) => service.departmentId === filter);

  return (
    <>
      <Breadcrumbs items={[{ label: 'Services' }]} />
      <PageHero title="Explore Our Services" description="Discover specialized care across the MARTINI house." image={images.skin} />
      <Container>
        <FilterBar options={departmentFilters} selected={filter} onChange={setFilter} />
        <ServiceGrid items={items} />
      </Container>
    </>
  );
}
