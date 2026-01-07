import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';
import * as postsLib from '@/app/lib/posts';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(),
}));

describe('Home Page', () => {
  it('renders the header and footer', () => {
    (postsLib.getPosts as any).mockReturnValue([]);
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
    expect(screen.getByText(/Desert Diary. Built with Next.js & Tailwind./)).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-01-01',
        excerpt: 'This is a test post.',
        content: '<p>Content</p>',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'This is another test post.',
        content: '<p>Content</p>',
      },
    ];

    (postsLib.getPosts as any).mockReturnValue(mockPosts);
    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is a test post.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });
});
