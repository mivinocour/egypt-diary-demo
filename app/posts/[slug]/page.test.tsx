import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';
import * as posts from '@/app/lib/posts';

// Mock the posts module
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));

describe('Post Page', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders the post content when post is found', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>Test Content</p>',
    };

    vi.mocked(posts.getPostBySlug).mockReturnValue(mockPost);

    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls notFound when post is not found', async () => {
    vi.mocked(posts.getPostBySlug).mockReturnValue(undefined);

    await expect(Post({ params: Promise.resolve({ slug: 'non-existent' }) }))
      .rejects
      .toThrow('NEXT_NOT_FOUND');

    expect(navigation.notFound).toHaveBeenCalled();
  });
});
