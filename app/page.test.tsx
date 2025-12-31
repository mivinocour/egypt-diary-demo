import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts data
vi.mock('./lib/posts', () => ({
  getPosts: () => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post.',
      content: '<p>Content</p>',
    },
  ],
}));

describe('Home Page', () => {
  it('renders the header', async () => {
    // Treat Home as a potential async Server Component
    const ui = await Home();
    render(ui);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', async () => {
    const ui = await Home();
    render(ui);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });

  it('renders links to posts', async () => {
    const ui = await Home();
    render(ui);
    const link = screen.getByRole('link', { name: /Test Post/i });
    expect(link).toHaveAttribute('href', '/posts/test-post');
  });
});
