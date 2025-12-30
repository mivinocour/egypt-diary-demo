import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PostPage from './page';
import { notFound } from 'next/navigation';

// Mock the posts module
vi.mock('../../lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post',
        date: '2023-01-01',
        excerpt: 'This is a test post.',
        content: '<p>Content</p>',
      };
    }
    return undefined;
  }),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn().mockImplementation(() => { throw new Error('notFound'); }),
}));

describe('Post Page', () => {
  it('renders a post for a valid slug', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await PostPage({ params });
    render(jsx);

    const title = screen.getByRole('heading', { level: 1, name: /test post/i });
    const content = screen.getByText('Content');

    expect(title).toBeInTheDocument();
    expect(content).toBeInTheDocument();
  });

  it('calls notFound for an invalid slug', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });

    await expect(PostPage({ params })).rejects.toThrow('notFound');
    expect(notFound).toHaveBeenCalled();
  });
});
