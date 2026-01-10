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
        title: 'Test Post Title',
        date: '2023-01-01',
        excerpt: 'This is a test excerpt.',
        content: '<p>Test content</p>',
      };
    }
    return undefined;
  },
  getPosts: () => [],
}));

// Mock notFound to throw an error
vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }),
}));

describe('Post Page', () => {
  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const result = await Post({ params });
    render(result);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('calls notFound when post is not found', async () => {
    const params = Promise.resolve({ slug: 'non-existent-post' });

    // Expect the function to throw the mocked error
    await expect(async () => {
        await Post({ params });
    }).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFound).toHaveBeenCalled();
  });
});
