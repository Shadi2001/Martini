import { createContext, useContext } from 'react';

export const BookingContext = createContext(null);

export default function useBooking() {
  const booking = useContext(BookingContext);

  if (!booking) {
    throw new Error('useBooking must be used within the MARTINI site layout.');
  }

  return booking;
}
