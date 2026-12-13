import { Link } from 'react-router-dom';
import { pathForDepartmentServices } from '../../utils/paths';
import BookingButton from '../booking/BookingButton';
import PageHero from '../common/PageHero';

export default function DepartmentHero({ department }) {
  return (
    <PageHero title={department.name} by={department.byName} description={department.description} image={department.coverImage}>
      <BookingButton department={department.id} />
      <Link className="outline lightOutline" to={pathForDepartmentServices(department)}>EXPLORE TREATMENTS</Link>
    </PageHero>
  );
}
