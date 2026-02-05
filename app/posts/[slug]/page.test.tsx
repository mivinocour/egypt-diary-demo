import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock the data fetching
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'valid-slug') {
      return {
        slug: 'valid-slug',
        title: 'Valid Post',
        date: '2023-01-01',
        excerpt: 'Excerpt',
        content: '<p>Post Content</p>',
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

// Mock Link
vi.mock('next/link', () => {
  return {
    default: (props: any) => <a {...props}>{props.children}</a>,
  }
});

describe('Post Page', () => {
  it('renders the post content for a valid slug', async () => {
    const params = Promise.resolve({ slug: 'valid-slug' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Valid Post')).toBeInTheDocument();
    expect(screen.getByText('Post Content')).toBeInTheDocument();
  });

  it('calls notFound for an invalid slug', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });

    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalled();
  });
});
