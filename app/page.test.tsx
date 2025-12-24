import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeDefined();
    expect(screen.getByText('A Journey Through Egypt')).toBeDefined();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    // Based on the mock data in posts.ts
    expect(screen.getByText('Arrival in Cairo')).toBeDefined();
    expect(screen.getByText('Touching down in the land of Pharaohs. The heat, the chaos, and the majesty of the Pyramids.')).toBeDefined();
  });
});
