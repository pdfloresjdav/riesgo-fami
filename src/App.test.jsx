import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('shows login form to signed-out visitors', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: 'Ingresar' });
  expect(button).toBeInTheDocument();
  expect(import.meta.env.BASE_URL === '/' ? window.location.pathname : window.location.hash.slice(1)).toBe('/auth/login');
});
