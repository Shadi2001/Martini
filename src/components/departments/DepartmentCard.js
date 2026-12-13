import { Link } from 'react-router-dom';
import { pathForDepartment } from '../../utils/paths';

export default function DepartmentCard({ department }) {
  return (
    <Link to={pathForDepartment(department)}>
      <img src={department.coverImage} alt={department.name} />
      <div>
        <small>{department.byName}</small>
        <h2>{department.name}</h2>
        <p>{department.description}</p>
        <span>EXPLORE DEPARTMENT →</span>
      </div>
    </Link>
  );
}
