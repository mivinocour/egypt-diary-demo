import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

describe('Home Page', () => {
  it('renders the blog title', () => {
    render(<Home />);
    const heading = screen.getByText('Desert Diary');
    expect(heading).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    render(<Home />);
    // Check for the first post's title as seen in the posts.ts file
    const postTitle = screen.getByText('Arrival in Cairo');
    expect(postTitle).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    render(<Home />);
    const link = screen.getByRole('link', { name: /Arrival in Cairo/i });
    expect(link).toHaveAttribute('href', '/posts/arrival-in-cairo');
  });
});
