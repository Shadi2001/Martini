import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the MARTINI homepage', () => {
  const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /the art of being you/i })).toBeInTheDocument();
  scrollTo.mockRestore();
});
