import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post, { generateStaticParams } from './page';
import { notFound } from 'next/navigation';

// Mock dependencies
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: (slug: string) => {
    if (slug === 'valid-slug') {
      return {
        slug: 'valid-slug',
        title: 'Valid Post',
        date: '2023-01-01',
        excerpt: 'Excerpt',
        content: '<p>Valid Content</p>',
      };
    }
    return undefined;
  },
  getPosts: () => [
    { slug: 'post-1' },
    { slug: 'post-2' },
  ],
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders post content for valid slug', async () => {
    const params = Promise.resolve({ slug: 'valid-slug' });
    const result = await Post({ params });
    render(result);

    expect(screen.getByText('Valid Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Valid Content')).toBeInTheDocument();
  });

  it('calls notFound for invalid slug', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });
    try {
        await Post({ params });
    } catch (e) {
        // Post component might not throw, but call notFound which we mocked
    }
    expect(notFound).toHaveBeenCalled();
  });

  it('generates static params correctly', async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([
      { slug: 'post-1' },
      { slug: 'post-2' },
    ]);
  });
});
