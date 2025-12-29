import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-01-01',
        excerpt: 'This is a test excerpt',
        content: '<p>Test content</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const Component = await Post({ params });
    // Post is an async component, so it returns a Promise<JSX.Element>
    render(Component);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('calls notFound if post does not exist', async () => {
    const params = Promise.resolve({ slug: 'non-existent' });
    try {
        await Post({ params });
    } catch (e) {
        // Ignore errors
    }
    expect(navigation.notFound).toHaveBeenCalled();
  });
});
