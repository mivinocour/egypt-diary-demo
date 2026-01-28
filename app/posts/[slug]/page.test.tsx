import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as postsModule from '../../lib/posts';
import * as navigationModule from 'next/navigation';

// Mock the posts module
vi.mock('../../lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Post Page', () => {
  it('renders the post content when post exists', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-01',
      excerpt: 'Excerpt',
      content: '<p>This is the content.</p>',
    };
    vi.mocked(postsModule.getPostBySlug).mockReturnValue(mockPost);

    // Call the async component
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is the content.')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    vi.mocked(postsModule.getPostBySlug).mockReturnValue(undefined);
    // Mock notFound to throw to simulate Next.js behavior and prevent further execution
    vi.mocked(navigationModule.notFound).mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });

    const params = Promise.resolve({ slug: 'non-existent' });

    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');

    expect(navigationModule.notFound).toHaveBeenCalled();
  });
});
