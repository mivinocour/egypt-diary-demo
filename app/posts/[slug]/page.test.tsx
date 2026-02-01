import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as postsLib from '@/app/lib/posts';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(), // mock this as it's imported
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Post Page', () => {
  const mockPost = {
    slug: 'test-post',
    title: 'Test Post Title',
    date: '2023-01-01',
    excerpt: 'Test Excerpt',
    content: '<p>Test Content</p>',
  };

  it('renders the post content when post exists', async () => {
    vi.mocked(postsLib.getPostBySlug).mockReturnValue(mockPost);

    // For async server components, we can await the component function
    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    vi.mocked(postsLib.getPostBySlug).mockReturnValue(undefined);

    // Mock notFound to throw an error to stop execution, mimicking Next.js behavior
    // or just check if it was called if the component allows continuing (it usually doesn't)
    // The component code: if (!post) { notFound(); }

    // Since notFound() usually throws or halts, we should mock it to perform a recognizable action or just spy on it.
    // However, if we don't throw, the function continues and might error out accessing `post.date`.
    // So we should verify it throws or handles it.

    const notFoundMock = vi.mocked(navigation.notFound);
    notFoundMock.mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });

    try {
        await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
    } catch (e: any) {
        expect(e.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFoundMock).toHaveBeenCalled();
  });
});
