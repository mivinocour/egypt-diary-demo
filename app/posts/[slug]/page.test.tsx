import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-01-01',
        content: '<p>Test Content</p>',
      };
    }
    return undefined;
  }),
  getPosts: vi.fn(() => []), // Mock getPosts if needed
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

describe('Post Page', () => {
  it('renders the post content', async () => {
    // The component is async, so we await it
    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    // We expect the component to call notFound, which might throw an error or just return,
    // depending on Next.js implementation. In tests, we mock it.

    // We need to catch the potential error if notFound throws (Next.js's notFound throws an error)
    // However, since we mocked it to vi.fn(), it won't throw unless we tell it to.
    // The component code: if (!post) { notFound(); }

    try {
        const jsx = await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
        render(jsx);
    } catch (e) {
        // ignore
    }

    expect(notFound).toHaveBeenCalled();
  });
});
