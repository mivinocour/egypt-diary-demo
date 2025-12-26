import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Post, { generateStaticParams } from './page';
import { notFound } from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post.',
      content: '<p>Content</p>',
    },
  ]),
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post',
        date: '2023-01-01',
        excerpt: 'This is a test post.',
        content: '<p>This is the content.</p>',
      };
    }
    return undefined;
  }),
}));

// Mock notFound
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));

afterEach(() => {
  cleanup();
});

describe('Post Page', () => {
  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeDefined();
    expect(screen.getByText('2023-01-01')).toBeDefined();
    expect(screen.getByText('This is the content.')).toBeDefined();
  });

  it('calls notFound if post does not exist', async () => {
    const params = Promise.resolve({ slug: 'invalid-post' });

    // Expect the function to throw due to our mock
    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFound).toHaveBeenCalled();
  });

  it('generates static params correctly', async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([{ slug: 'test-post' }]);
  });
});
