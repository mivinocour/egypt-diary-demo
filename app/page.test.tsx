import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-10-01',
      excerpt: 'This is a test excerpt.',
      content: '<p>Test content</p>',
    },
    {
      slug: 'another-post',
      title: 'Another Post',
      date: '2023-10-02',
      excerpt: 'Another excerpt.',
      content: '<p>More content</p>',
    },
  ]),
}));

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);

    // Check first post
    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-10-01')).toBeInTheDocument();

    // Check second post
    expect(screen.getByText('Another Post')).toBeInTheDocument();
    expect(screen.getByText('Another excerpt.')).toBeInTheDocument();
  });

  it('links correctly to posts', () => {
    render(<Home />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', '/posts/test-post');
    expect(links[1]).toHaveAttribute('href', '/posts/another-post');
  });
});
