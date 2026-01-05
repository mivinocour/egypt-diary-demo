import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';
import * as postsLib from './lib/posts';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

describe('Home Page', () => {
  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-01-01',
        excerpt: 'Excerpt 1',
        content: '<p>Content 1</p>',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'Excerpt 2',
        content: '<p>Content 2</p>',
      },
    ];

    (postsLib.getPosts as any).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getAllByText(/Read Entry/i)).toHaveLength(2);
  });
});
