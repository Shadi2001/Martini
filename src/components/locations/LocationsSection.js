import { locations } from '../../data/locations';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import LocationCard from './LocationCard';

export default function LocationsSection({ departmentId }) {
  const branches = departmentId
    ? locations.filter((location) => location.departmentIds.includes(departmentId))
    : locations;

  return (
    <Container className="soft">
      <SectionHeading className="" eyebrow="OUR LOCATIONS">Care, close <em>to you.</em></SectionHeading>
      <div className="pageCards locationCards">
        {branches.map((location) => <LocationCard key={location.id} location={location} departmentId={departmentId} />)}
      </div>
    </Container>
  );
}
