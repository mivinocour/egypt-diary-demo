import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts module
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-15',
      excerpt: 'Test excerpt',
      content: '<p>Test content</p>',
    },
  ]),
}));

// Mock Next.js Link
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => (
      <a href={href}>{children}</a>
    ),
  };
});

describe('Home Page', () => {
  it('renders the title', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('Test excerpt')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
  });
});
