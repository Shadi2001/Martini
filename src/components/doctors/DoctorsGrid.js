import { doctors } from '../../data/doctors';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import DoctorCard from './DoctorCard';

export default function DoctorsGrid({ departmentId }) {
  const specialists = departmentId ? doctors.filter((doctor) => doctor.departmentId === departmentId) : doctors;

  return (
    <Container>
      <SectionHeading className="" eyebrow="OUR SPECIALISTS">Expertise, with <em>empathy.</em></SectionHeading>
      <div className="pageCards doctorCards">
        {specialists.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} />)}
      </div>
    </Container>
  );
}
