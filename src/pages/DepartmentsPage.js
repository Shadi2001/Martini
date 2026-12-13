import { images } from '../assets/images';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import DepartmentCard from '../components/departments/DepartmentCard';
import { departments } from '../data/departments';

export default function DepartmentsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Departments' }]} />
      <PageHero title="MARTINI DEPARTMENTS" description="One house. Four distinct worlds of specialized care." image={images.clinic} />
      <Container>
        <p className="lead">MARTINI brings skin, dental, hair and nourishment together beneath one uncompromising standard—thoughtful expertise, elegant experiences and care centered entirely on you.</p>
        <div className="departmentList">
          {departments.map((department) => <DepartmentCard key={department.id} department={department} />)}
        </div>
      </Container>
    </>
  );
}
