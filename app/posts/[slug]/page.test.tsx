import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Post, { generateStaticParams } from './page';
import { notFound } from 'next/navigation';

// Mock dependencies
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-10-15',
        excerpt: 'Test excerpt',
        content: '<p>Test content body</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => [
    { slug: 'test-post' },
    { slug: 'another-post' },
  ]),
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders post content correctly for valid slug', async () => {
    const params = Promise.resolve({ slug: 'test-post' });

    // Since Post is an async component, we can await it to get the JSX
    // @ts-ignore - React Server Components are not fully typed in tests yet
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
    expect(screen.getByText('Test content body')).toBeInTheDocument();
  });

  it('calls notFound for invalid slug', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });

    try {
        // @ts-ignore
        await Post({ params });
    } catch (e) {
        // Post component might not throw, but we check if notFound was called
    }

    expect(notFound).toHaveBeenCalled();
  });

  it('generateStaticParams returns correct slugs', async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([
      { slug: 'test-post' },
      { slug: 'another-post' },
    ]);
  });
});
