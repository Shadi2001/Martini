import BookingButton from '../booking/BookingButton';

export default function DoctorCard({ doctor }) {
  return (
    <article>
      <img src={doctor.image} alt={doctor.name} />
      <small>{doctor.specialty}</small>
      <h3>{doctor.name}</h3>
      <p>{doctor.bio}</p>
      <b>{doctor.qualifications}</b>
      <BookingButton department={doctor.departmentId}>BOOK APPOINTMENT</BookingButton>
    </article>
  );
}
