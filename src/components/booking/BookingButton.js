import useBooking from '../../hooks/useBooking';
import Button from '../common/Button';

export default function BookingButton({
  department,
  service,
  branch,
  offer,
  children = 'BOOK AN APPOINTMENT',
  className = 'btn',
  inlineArrow = false,
}) {
  const { openBooking } = useBooking();

  return (
    <Button
      className={className}
      arrow={!inlineArrow}
      onClick={() => openBooking({ department, service, branch, offer })}
    >
      {inlineArrow ? `${children} →` : children}
    </Button>
  );
}
