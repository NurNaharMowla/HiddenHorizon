
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders HiddenHorizon website', () => {
  render(<App />);

  expect(screen.getByText(/HiddenHorizon/i)).toBeInTheDocument();
});
