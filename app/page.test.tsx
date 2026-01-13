import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post.',
      content: '<p>Content</p>',
    },
    {
      slug: 'another-post',
      title: 'Another Post',
      date: '2023-01-02',
      excerpt: 'This is another test post.',
      content: '<p>Content</p>',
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

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();

    expect(screen.getByText('Another Post')).toBeInTheDocument();
    expect(screen.getByText('This is another test post.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-02')).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    render(<Home />);

    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/posts/test-post');
    expect(links[1]).toHaveAttribute('href', '/posts/another-post');
  });
});
