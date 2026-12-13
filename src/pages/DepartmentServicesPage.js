import { useParams } from 'react-router-dom';
import FinalCTA from '../components/booking/FinalCTA';
import Breadcrumbs from '../components/common/Breadcrumbs';
import PageHero from '../components/common/PageHero';
import DepartmentServices from '../components/departments/DepartmentServices';
import { services } from '../data/services';
import { departmentBySlug, pathForDepartment } from '../utils/paths';
import NotFoundPage from './NotFoundPage';

export default function DepartmentServicesPage() {
  const { department: departmentSlug } = useParams();
  const department = departmentBySlug(departmentSlug);
  const items = services.filter((service) => service.departmentId === department?.id);
  if (!items.length) return <NotFoundPage />;

  return (
    <>
      <Breadcrumbs items={[{ label: department.shortName, to: pathForDepartment(department) }, { label: 'Services' }]} />
      <PageHero
        title={`${department.shortName} Services`}
        by={department.byName}
        description={`Explore the complete ${department.shortName.toLowerCase()} treatment collection.`}
        image={department.coverImage}
      />
      <DepartmentServices department={department} items={items} directory />
      <FinalCTA department={department.id} />
    </>
  );
}
