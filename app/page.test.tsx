import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock the posts data
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Test content</p>',
    },
  ]),
}));

// Mock next/link to avoid router context issues
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);

    // Check if the mock post is rendered
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();

    // Check link
    const link = screen.getByRole('link', { name: /read entry/i });
    expect(link).toHaveAttribute('href', '/posts/test-post');
  });

  it('renders the footer', () => {
    render(<Home />);
    // There are multiple "Desert Diary" texts (header and footer)
    const texts = screen.getAllByText(/Desert Diary/i);
    expect(texts.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Built with Next.js & Tailwind/i)).toBeInTheDocument();
  });
});
