import { useParams } from 'react-router-dom';
import FinalCTA from '../components/booking/FinalCTA';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import MobileStickyCTA from '../components/layout/MobileStickyCTA';
import ResultsGallery from '../components/results/ResultsGallery';
import RelatedServices from '../components/services/RelatedServices';
import ServiceBenefits from '../components/services/ServiceBenefits';
import ServiceFAQ from '../components/services/ServiceFAQ';
import ServiceHero from '../components/services/ServiceHero';
import { results } from '../data/results';
import { services } from '../data/services';
import { departmentBySlug, pathForDepartment, pathForDepartmentServices, serviceBySlug } from '../utils/paths';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { department: departmentSlug, slug } = useParams();
  const department = departmentBySlug(departmentSlug);
  const service = serviceBySlug(department?.id, slug);
  if (!department || !service) return <NotFoundPage />;

  const relatedServices = services.filter((item) => item.departmentId === department.id && item.id !== service.id).slice(0, 3);
  const result = results.find((item) =>
    item.departmentId === department.id && (!item.treatmentSlug || item.treatmentSlug === service.slug)
  );

  return (
    <>
      <Breadcrumbs items={[
        { label: department.shortName, to: pathForDepartment(department) },
        { label: 'Services', to: pathForDepartmentServices(department) },
        { label: service.name },
      ]} />
      <ServiceHero service={service} department={department} />
      <Container className="split textSplit">
        <div>
          <SectionHeading className="" eyebrow="ABOUT THE TREATMENT">Thoughtful care.<br /><em>Beautifully personal.</em></SectionHeading>
        </div>
        <p className="lead">{service.fullDescription}</p>
      </Container>
      <ServiceBenefits benefits={service.benefits} suitableFor={service.suitableFor} treatmentAreas={service.treatmentAreas} />
      {result && (
        <Container className="dark">
          <div className="kicker">{result.source ? 'PUBLISHED CASE STUDY' : 'BEFORE & AFTER'}</div>
          <ResultsGallery items={[result.source ? result : { ...result, procedure: service.name }]} />
        </Container>
      )}
      <ServiceFAQ />
      <RelatedServices items={relatedServices} />
      <FinalCTA department={department.id} />
      <MobileStickyCTA department={department.id} service={service.name} />
    </>
  );
}
