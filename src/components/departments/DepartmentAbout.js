import { images } from '../../assets/images';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function DepartmentAbout({ department }) {
  return (
    <Container className="split">
      <img src={department.id === 'derma' ? images.skin : department.coverImage} alt="" />
      <div>
        <SectionHeading className="" eyebrow="ABOUT THE CLINIC">Care shaped<br /><em>around you.</em></SectionHeading>
        <p className="lead">{department.about}</p>
      </div>
    </Container>
  );
}
