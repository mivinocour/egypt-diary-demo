import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post',
        date: '2023-10-15',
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
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders the post content correctly', async () => {
    // Since Post is an async server component, we await it
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
    expect(screen.getByText('Return Home')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    const params = Promise.resolve({ slug: 'non-existent-post' });

    // We need to try/catch because notFound() usually throws an error in Next.js
    // but in our mock it's just a function. However, the component logic might stop after notFound()
    // if it throws. Let's see how our mock behaves.
    // In a real Next.js app, notFound() throws a specific error.

    // Let's render and check if notFound was called.
    try {
        await Post({ params });
    } catch (e) {
        // ignore errors
    }

    expect(notFound).toHaveBeenCalled();
  });
});
