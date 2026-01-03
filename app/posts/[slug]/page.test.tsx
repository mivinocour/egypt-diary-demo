import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';

// Mock the posts data and navigation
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

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders post content correctly', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('calls notFound for non-existent post', async () => {
    // Make notFound throw an error to simulate Next.js behavior and stop execution
    vi.mocked(navigation.notFound).mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND');
    });

    const params = Promise.resolve({ slug: 'non-existent' });

    try {
      await Post({ params });
    } catch (error: any) {
      expect(error.message).toBe('NEXT_NOT_FOUND');
    }

    expect(navigation.notFound).toHaveBeenCalled();
  });
});
