import { render, screen } from '@testing-library/react';
import Home from './page';
import { getPosts } from './lib/posts';
import { describe, it, expect, vi } from 'vitest';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Home Page', () => {
  it('renders the header and title', () => {
    (getPosts as any).mockReturnValue([]);
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-01-01',
        excerpt: 'This is a test post excerpt.',
        content: 'Content',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'Another test post excerpt.',
        content: 'Content',
      },
    ];
    (getPosts as any).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();

    // Check links - note that the mock renders an anchor tag
    // The component structure puts the Link around a div, so the anchor will contain the div
    // We can search for the link by role
    const links = screen.getAllByRole('link');
    // We expect 2 links corresponding to the 2 posts
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', '/posts/test-post-1');
  });
});
