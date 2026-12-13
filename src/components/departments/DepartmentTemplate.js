import { results } from '../../data/results';
import { services } from '../../data/services';
import FinalCTA from '../booking/FinalCTA';
import Breadcrumbs from '../common/Breadcrumbs';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import DoctorsGrid from '../doctors/DoctorsGrid';
import LocationsSection from '../locations/LocationsSection';
import OffersSection from '../offers/OffersSection';
import ResultsGallery from '../results/ResultsGallery';
import ServiceFAQ from '../services/ServiceFAQ';
import ServiceGrid from '../services/ServiceGrid';
import DepartmentAbout from './DepartmentAbout';
import DepartmentHero from './DepartmentHero';
import DepartmentServices from './DepartmentServices';

export default function DepartmentTemplate({ department }) {
  const items = services.filter((service) => service.departmentId === department.id);
  const departmentResults = results.filter((result) => result.departmentId === department.id);

  return (
    <>
      <Breadcrumbs items={[{ label: department.shortName }]} />
      <DepartmentHero department={department} />
      <DepartmentAbout department={department} />
      <DepartmentServices department={department} items={items} />
      <Container>
        <SectionHeading className="" eyebrow="FEATURED TREATMENTS">Signature <em>care.</em></SectionHeading>
        <ServiceGrid items={items.filter((service) => service.featured)} />
      </Container>
      <Container className="dark">
        <SectionHeading className="" eyebrow={departmentResults.some((result) => result.source) ? 'PUBLISHED CASE STUDY' : 'REAL RESULTS'}>
          A difference you can <em>feel.</em>
        </SectionHeading>
        <ResultsGallery items={departmentResults} />
      </Container>
      <DoctorsGrid departmentId={department.id} />
      <OffersSection departmentId={department.id} />
      <LocationsSection departmentId={department.id} />
      <ServiceFAQ />
      <FinalCTA department={department.id} />
    </>
  );
}
