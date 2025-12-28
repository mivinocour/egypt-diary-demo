import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock dependencies
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'valid-slug') {
      return {
        slug: 'valid-slug',
        title: 'Valid Post',
        date: '2023-10-15',
        excerpt: 'Excerpt',
        content: '<p>This is the <strong>content</strong>.</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []), // Not used in component but good to mock if needed
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders the post content when slug is valid', async () => {
    const params = Promise.resolve({ slug: 'valid-slug' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Valid Post')).toBeDefined();
    expect(screen.getByText('2023-10-15')).toBeDefined();
    // Check for content rendered via dangerouslySetInnerHTML
    expect(screen.getByText('content')).toBeDefined();
  });

  it('calls notFound when post is not found', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });

    // Since notFound throws an error in Next.js but we mocked it,
    // we just want to ensure it is called.
    // However, the component will continue execution if notFound doesn't throw.
    // In a real Next.js env, notFound() halts execution.
    // Let's mock notFound to throw to simulate reality, or check if it was called.

    // If we don't make it throw, the component tries to render post.title and might crash.
    // So we should probably mock it to throw an error that we catch in the test.
    (notFound as any).mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });

    try {
        await Post({ params });
    } catch (e: any) {
        expect(e.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFound).toHaveBeenCalled();
  });
});
