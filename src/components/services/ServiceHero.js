import BookingButton from '../booking/BookingButton';
import PageHero from '../common/PageHero';

export default function ServiceHero({ service, department }) {
  return (
    <PageHero title={service.name} by={department.name} description={service.shortDescription} image={service.coverImage}>
      <BookingButton department={department.id} service={service.name}>BOOK NOW</BookingButton>
    </PageHero>
  );
}
