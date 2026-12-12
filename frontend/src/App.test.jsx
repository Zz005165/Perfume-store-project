import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App main flow', () => {
  it('renders the dashboard title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Perfume Store Dashboard/i);
    expect(titleElement).toBeInTheDocument();
  });
});