import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the getPosts function
vi.mock('./lib/posts', () => {
  return {
    getPosts: vi.fn(() => [
      {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-01-01',
        excerpt: 'This is a test excerpt.',
        content: '<p>Test content</p>',
      },
      {
        slug: 'another-post',
        title: 'Another Post',
        date: '2023-01-02',
        excerpt: 'Another test excerpt.',
        content: '<p>More test content</p>',
      },
    ]),
  };
});

describe('Home Page', () => {
  it('renders the header correctly', () => {
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();

    expect(screen.getByText('Another Post')).toBeInTheDocument();
    expect(screen.getByText('Another test excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-02')).toBeInTheDocument();
  });

  it('renders links to the posts', () => {
    render(<Home />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', '/posts/test-post');
    expect(links[1]).toHaveAttribute('href', '/posts/another-post');
  });
});
