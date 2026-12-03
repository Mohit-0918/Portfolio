import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('presents the candidate and professional experience', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Mohit Sharma' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /SAP Techno-Functional Consultant/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Purpose-built AI agents for SAP QM/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Transport and shipment tracking/i })).toBeInTheDocument();
});
