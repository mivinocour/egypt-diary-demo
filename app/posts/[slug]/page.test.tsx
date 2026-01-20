import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post',
        date: '2023-01-01',
        excerpt: 'This is a test post excerpt.',
        content: '<p>Test content</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []),
}));

// Mock Link component
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

// Mock notFound
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));

describe('Post Page', () => {
  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const Component = await Post({ params });
    render(Component);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('calls notFound if post does not exist', async () => {
    const params = Promise.resolve({ slug: 'non-existent-post' });

    // We expect the component to call notFound, which in Next.js throws an error.
    // However, in our mock, it's just a function.
    // Depending on how `notFound` is implemented in the mock, we might need to adjust.
    // If it doesn't throw, the component might crash or render something else.
    // Let's modify the mock to throw to simulate Next.js behavior if needed,
    // or just check if it was called.

    // In this case, `Post` function calls `notFound()` and then continues execution if it doesn't throw.
    // But `notFound` usually throws `NEXT_NOT_FOUND`.

    // Let's update the mock to throw to be more realistic if we want to catch it,
    // or just check if it was called.

    // If I just call the component, it will call `notFound` mock.

    // Since `Post` is an async function component, we can call it directly.

    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');
    expect(navigation.notFound).toHaveBeenCalled();
  });
});
