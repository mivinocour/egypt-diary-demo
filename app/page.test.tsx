import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts data
vi.mock('./lib/posts', () => ({
  getPosts: () => [
    {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'This is a test excerpt.',
      content: '<p>Test content</p>',
    },
  ],
}));

describe('Home Page', () => {
  it('renders the header', async () => {
    // Treat Home as a potential async component (standard for App Router pages)
    // Even if it's currently sync, this pattern is safe and future-proof.
    // For sync components returning JSX, await resolves to the JSX immediately.
    const ui = await Home();
    render(ui);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', async () => {
    const ui = await Home();
    render(ui);
    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });
});
