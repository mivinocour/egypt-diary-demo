import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Home from './page';
import { getPosts } from '@/app/lib/posts';

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => (
      <a href={href}>{children}</a>
    ),
  };
});

// Mock getPosts
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(),
}));

describe('Home Page', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('renders the header and footer', () => {
    (getPosts as any).mockReturnValue([]);
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
    expect(screen.getByText(/Built with Next.js/)).toBeInTheDocument();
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
        content: 'Content 2',
      },
    ];

    (getPosts as any).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });
});
