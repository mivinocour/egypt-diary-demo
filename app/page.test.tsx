import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';
import * as postsLib from './lib/posts';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock next/link to avoid routing context issues
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Home Page', () => {
  const mockPosts = [
    {
      slug: 'test-post-1',
      title: 'Test Post 1',
      date: '2023-01-01',
      excerpt: 'This is a test excerpt 1.',
      content: 'Content 1',
    },
    {
      slug: 'test-post-2',
      title: 'Test Post 2',
      date: '2023-01-02',
      excerpt: 'This is a test excerpt 2.',
      content: 'Content 2',
    },
  ];

  it('renders the header', () => {
    vi.mocked(postsLib.getPosts).mockReturnValue([]);
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    vi.mocked(postsLib.getPosts).mockReturnValue(mockPosts);
    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt 1.')).toBeInTheDocument();

    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt 2.')).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    vi.mocked(postsLib.getPosts).mockReturnValue(mockPosts);
    render(<Home />);

    const links = screen.getAllByRole('link');
    // 2 posts + maybe other links? let's check hrefs
    // The component structure wraps the content in a Link.

    // We expect at least one link pointing to /posts/test-post-1
    const link1 = screen.getByRole('link', { name: /Test Post 1/i });
    expect(link1).toHaveAttribute('href', '/posts/test-post-1');
  });
});
