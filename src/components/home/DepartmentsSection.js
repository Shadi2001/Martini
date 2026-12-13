import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import { departmentPreviews } from '../../data/home';
import { pathForDepartment } from '../../utils/paths';

export default function DepartmentsSection() {
  const navigate = useNavigate();

  return (
    <section className="departments" id="departments">
      <SectionHeading
        eyebrow="THE MARTINI HOUSE"
        description="Four worlds of expertise. One uncompromising standard of care."
      >
        A world designed<br /><em>around you.</em>
      </SectionHeading>
      <div className="deptGrid">
        {departmentPreviews.map(({ department, image, description }, index) => {
          const name = department.id.toUpperCase();
          const path = pathForDepartment(department);

          return (
            <article key={department.id} onClick={() => navigate(path)}>
              <img src={image} alt={name} />
              <span className="num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <small>MARTINI</small>
                <h3>{name}</h3>
                <p>{description}</p>
                <Button
                  to={path}
                  className="link pale"
                  aria-label={`Explore ${name}`}
                  style={{ textDecoration: 'none' }}
                  onClick={(event) => event.stopPropagation()}
                >
                  EXPLORE
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
