import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Post from './page';
import { getPostBySlug } from '../../lib/posts';
import { notFound } from 'next/navigation';

// Mock the posts data module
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
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Post Page', () => {
  it('renders the post content', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>This is the content.</p>',
    };
    (getPostBySlug as any).mockReturnValue(mockPost);

    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('This is the content.')).toBeInTheDocument();
  });

  it('calls notFound if post does not exist', async () => {
    (getPostBySlug as any).mockReturnValue(undefined);

    const notFoundError = new Error('NEXT_NOT_FOUND');
    (notFound as any).mockImplementation(() => {
      throw notFoundError;
    });

    try {
      await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
    } catch (e) {
      expect(e).toBe(notFoundError);
    }

    expect(notFound).toHaveBeenCalled();
  });
});
