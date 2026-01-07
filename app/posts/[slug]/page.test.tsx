import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post, { generateStaticParams } from './page';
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
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post.',
      content: '<p>Test Content</p>',
    };

    (postsLib.getPostBySlug as any).mockReturnValue(mockPost);

    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
    expect(screen.getByText('Back to List')).toBeInTheDocument();
  });

  it('calls notFound if post does not exist', async () => {
    (postsLib.getPostBySlug as any).mockReturnValue(undefined);

    const params = Promise.resolve({ slug: 'non-existent' });
    try {
        await Post({ params });
    } catch (e) {
        // ignore
    }

    expect(navigation.notFound).toHaveBeenCalled();
  });

  it('generateStaticParams returns correct slugs', async () => {
     const mockPosts = [
      {
        slug: 'post-1',
        title: 'Post 1',
        date: '2023-01-01',
        excerpt: 'Excerpt 1',
        content: 'Content 1',
      },
      {
        slug: 'post-2',
        title: 'Post 2',
        date: '2023-01-02',
        excerpt: 'Excerpt 2',
        content: 'Content 2',
      },
    ];
    (postsLib.getPosts as any).mockReturnValue(mockPosts);

    const params = await generateStaticParams();
    expect(params).toEqual([{ slug: 'post-1' }, { slug: 'post-2' }]);
  });
});
