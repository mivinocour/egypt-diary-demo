import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-15',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Test content</p>',
    },
    {
      slug: 'another-post',
      title: 'Another Post',
      date: '2023-10-16',
      excerpt: 'Another test excerpt.',
      content: '<p>Another content</p>',
    },
  ]),
}));

describe('Home Page', () => {
  it('renders the header correctly', () => {
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('Another Post')).toBeInTheDocument();

    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();
    expect(screen.getByText('Another test excerpt.')).toBeInTheDocument();

    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
    expect(screen.getByText('2023-10-16')).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    render(<Home />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);

    expect(links[0]).toHaveAttribute('href', '/posts/test-post');
    expect(links[1]).toHaveAttribute('href', '/posts/another-post');
  });

  it('renders the footer', () => {
    render(<Home />);
    expect(screen.getByText(/Desert Diary. Built with Next.js & Tailwind./)).toBeInTheDocument();
  });
});
