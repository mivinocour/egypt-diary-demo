import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-20',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Test content</p>',
    },
  ]),
}));

// Mock next/link to behave like a regular anchor tag
vi.mock('next/link', () => {
  return {
    __esModule: true,
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Home Page', () => {
  it('renders the title', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
  });

  it('renders the blog post list', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();
  });
});
