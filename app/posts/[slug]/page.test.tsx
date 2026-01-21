import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';

// Mock the posts data
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug: string) => {
    if (slug === 'valid-slug') {
      return {
        slug: 'valid-slug',
        title: 'Valid Post',
        date: '2023-01-01',
        excerpt: 'Excerpt',
        content: '<p>Content</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Post Page', () => {
  it('renders the post content when slug is valid', async () => {
    const params = Promise.resolve({ slug: 'valid-slug' });
    const Component = await Post({ params });
    render(Component);

    expect(screen.getByText('Valid Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('calls notFound when slug is invalid', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });

    try {
      await Post({ params });
    } catch (error: any) {
      expect(error.message).toBe('NEXT_NOT_FOUND');
    }
  });
});
