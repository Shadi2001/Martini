import { Link } from 'react-router-dom';
import { departmentById, pathForService } from '../../utils/paths';

export default function ServiceCard({ service }) {
  return (
    <Link to={pathForService(service)}>
      <img src={service.image} alt={service.name} />
      <small>{departmentById(service.departmentId).shortName}</small>
      <h3>{service.name}</h3>
      <p>{service.shortDescription}</p>
      <span>DISCOVER →</span>
    </Link>
  );
}
