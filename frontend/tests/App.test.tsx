import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders users dashboard', () => {
  render(<App />);
  const heading = screen.getByText(/Users Dashboard/i);
  expect(heading).toBeInTheDocument();
});
