import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock the posts data
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: (slug: string) => {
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
  },
  getPosts: () => [],
}));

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
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('calls notFound for non-existent post', async () => {
    const params = Promise.resolve({ slug: 'non-existent' });

    // We expect the component to call notFound() and throw an error
    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFound).toHaveBeenCalled();
  });
});
