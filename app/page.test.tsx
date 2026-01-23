import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';
import * as postsLib from './lib/posts';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock next/link to avoid routing errors
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => (
      <a href={href}>{children}</a>
    ),
  };
});

describe('Home Page', () => {
  it('renders the header', () => {
    (postsLib.getPosts as any).mockReturnValue([]);
    render(<Home />);

    // Header
    expect(screen.getByRole('heading', { name: 'Desert Diary' })).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-01-01',
        excerpt: 'This is a test post excerpt.',
        content: '<p>Content</p>',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'Another test post excerpt.',
        content: '<p>Content</p>',
      },
    ];

    (postsLib.getPosts as any).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();

    // Check links
    const links = screen.getAllByRole('link');
    // We mocked Link to be <a>.
    // We have 2 posts, so 2 links wrapping the articles.
    // Plus "Read Entry" is inside that link.
    // Let's check if the link with correct href exists.
    expect(document.querySelector('a[href="/posts/test-post-1"]')).toBeInTheDocument();
  });
});
