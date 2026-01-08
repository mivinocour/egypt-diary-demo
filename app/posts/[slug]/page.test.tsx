import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: (slug: string) => {
    if (slug === 'valid-post') {
      return {
        slug: 'valid-post',
        title: 'Valid Post',
        date: '2023-01-01',
        excerpt: 'Excerpt',
        content: '<p>Valid Content</p>',
      };
    }
    return undefined;
  },
  getPosts: () => [],
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders a valid post', async () => {
    const params = Promise.resolve({ slug: 'valid-post' });
    const result = await Post({ params });
    render(result);

    expect(screen.getByText('Valid Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Valid Content')).toBeInTheDocument();
  });

  it('calls notFound for an invalid post', async () => {
    const params = Promise.resolve({ slug: 'invalid-post' });

    // In Next.js, notFound() throws an error. We should mimic that behavior or handle the error in the test.
    // Since we mocked notFound to be a spy, it returns undefined and execution continues, causing a crash.
    // We should make our mock throw, or expect the crash.
    // Better yet, let's wrap the component call in a try-catch to allow execution to "fail" gracefully after checking the mock.

    try {
      await Post({ params });
    } catch (e) {
      // Ignore errors that happen after notFound
    }

    expect(navigation.notFound).toHaveBeenCalled();
  });
});
