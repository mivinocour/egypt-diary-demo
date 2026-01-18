import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: () => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-15',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Test content</p>',
    },
  ],
}));

// Mock next/link to avoid routing issues in test
vi.mock('next/link', () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => (
      <a href={href}>{children}</a>
    ),
  };
});

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
  });

  it('renders a link to the post', () => {
    render(<Home />);
    const link = screen.getByRole('link', { name: /Read Entry/i });
    expect(link).toHaveAttribute('href', '/posts/test-post');
  });

  it('renders the footer', () => {
    render(<Home />);
    expect(screen.getByText(/Desert Diary. Built with Next.js & Tailwind./)).toBeInTheDocument();
  });
});
