import { useId } from 'react';
import Modal from '../common/Modal';
import BookingForm from './BookingForm';

export default function BookingModal({ data, onClose }) {
  const titleId = useId();

  if (!data) return null;

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <BookingForm titleId={titleId} data={data} onClose={onClose} />
    </Modal>
  );
}
