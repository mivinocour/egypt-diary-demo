import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as postsLib from '../../lib/posts';
import { notFound } from 'next/navigation';

// Mock dependencies
vi.mock('../../lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => (
      <a href={href}>{children}</a>
    ),
  };
});

describe('Post Page', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders post content successfully', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>This is the content.</p>',
    };

    (postsLib.getPostBySlug as any).mockReturnValue(mockPost);

    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByRole('heading', { name: 'Test Post Title' })).toBeInTheDocument();
    expect(screen.getByText('This is the content.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });

  it('calls notFound if post does not exist', async () => {
    (postsLib.getPostBySlug as any).mockReturnValue(undefined);
    (notFound as any).mockImplementation(() => { throw new Error('NotFound'); });

    await expect(Post({ params: Promise.resolve({ slug: 'non-existent' }) })).rejects.toThrow('NotFound');
    expect(notFound).toHaveBeenCalled();
  });
});
