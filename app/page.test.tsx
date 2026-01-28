import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';
import * as postsModule from './lib/posts';

// Mock the posts module
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock next/link to avoid issues with Next.js routing context
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Home Page', () => {
  it('renders the header and title', () => {
    vi.mocked(postsModule.getPosts).mockReturnValue([]);
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-10-01',
        excerpt: 'This is test post 1',
        content: 'Content 1',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-10-02',
        excerpt: 'This is test post 2',
        content: 'Content 2',
      },
    ];
    vi.mocked(postsModule.getPosts).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is test post 1')).toBeInTheDocument();
  });
});
