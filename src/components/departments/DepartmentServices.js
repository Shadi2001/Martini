import { serviceCategories } from '../../data/serviceCategories';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ServiceCategory from './ServiceCategory';

export default function DepartmentServices({ department, items, directory = false }) {
  const categories = serviceCategories.filter((category) => category.departmentId === department.id);

  return (
    <Container className={directory ? undefined : 'soft'}>
      {!directory && <SectionHeading className="" eyebrow="SERVICES & TREATMENTS">Explore our <em>expertise.</em></SectionHeading>}
      {categories.map((category) => (
        <ServiceCategory
          key={category.id}
          name={category.name}
          items={items.filter((service) => service.categoryId === category.id)}
          heading={directory ? 'h2' : 'h3'}
        />
      ))}
    </Container>
  );
}
