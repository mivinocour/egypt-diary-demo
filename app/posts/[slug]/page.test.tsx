import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock the getPostBySlug function
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post',
        date: '2023-10-27',
        excerpt: 'This is a test post excerpt.',
        content: '<p>Test content</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));

describe('Post Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeDefined();
    expect(screen.getByText('2023-10-27')).toBeDefined();
    expect(screen.getByText('Test content')).toBeDefined();
  });

  it('calls notFound if post does not exist', async () => {
    const params = Promise.resolve({ slug: 'non-existent' });

    await expect(async () => {
      await Post({ params });
    }).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFound).toHaveBeenCalled();
  });
});
