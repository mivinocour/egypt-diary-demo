import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { notFound } from 'next/navigation';
import Post from './page';

// Mock the posts module
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post',
        date: '2023-10-15',
        excerpt: 'Test excerpt',
        content: '<p>Test content</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []),
}));

// Mock notFound
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));

// Mock Next.js Link
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => (
      <a href={href}>{children}</a>
    ),
  };
});

describe('Post Page', () => {
  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    const params = Promise.resolve({ slug: 'non-existent' });

    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFound).toHaveBeenCalled();
  });
});
