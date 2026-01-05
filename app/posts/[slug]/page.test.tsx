import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as postsLib from '@/app/lib/posts';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders the post content', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>Test Content</p>',
    };

    (postsLib.getPostBySlug as any).mockReturnValue(mockPost);

    // Render the async component
    const Component = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(Component);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls notFound if post is not found', async () => {
    (postsLib.getPostBySlug as any).mockReturnValue(undefined);

    // When the component calls notFound(), it usually throws an error in Next.js environment.
    // In this mock, we just want to verify it's called.
    // However, since we are rendering the component, and the component calls notFound() which we mocked,
    // we need to be careful. The component function execution will continue after notFound() unless we throw or return.
    // In the real Next.js, notFound() throws.

    // Let's update the mock to throw to simulate Next.js behavior, or just check if it was called.
    // The component code:
    // if (!post) {
    //   notFound();
    // }
    // return ( ... )

    // If we don't throw, the component will try to render using 'post' which is undefined, causing a crash.
    // So we should make the mock throw.

    // Actually, let's just test that the function calls notFound.
    // Since it's an async server component, we can call existing function directly.

    try {
        await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
    } catch (e) {
        // ignore errors
    }

    expect(navigation.notFound).toHaveBeenCalled();
  });
});
