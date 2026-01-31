import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as posts from '@/app/lib/posts';
import * as navigation from 'next/navigation';

// Mock dependencies
vi.mock('@/app/lib/posts');
vi.mock('next/navigation');
vi.mock('next/link', () => ({
  default: ({ href, children, className }: any) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

describe('Post Page', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('renders the post content when slug is valid', async () => {
    // Setup mock return value
    const mockPost = {
      slug: 'valid-slug',
      title: 'Valid Post',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>Valid Content</p>',
    };
    vi.mocked(posts.getPostBySlug).mockReturnValue(mockPost);

    // Call the async component
    const jsx = await Post({ params: Promise.resolve({ slug: 'valid-slug' }) });
    render(jsx);

    expect(screen.getByText('Valid Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Valid Content')).toBeInTheDocument();
  });

  it('calls notFound when slug is invalid', async () => {
    // Setup mock return value
    vi.mocked(posts.getPostBySlug).mockReturnValue(undefined);

    const notFoundMock = vi.fn(() => { throw new Error('NEXT_NOT_FOUND') });
    vi.mocked(navigation.notFound).mockImplementation(notFoundMock);

    try {
        await Post({ params: Promise.resolve({ slug: 'invalid-slug' }) });
    } catch (error: any) {
        expect(error.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFoundMock).toHaveBeenCalled();
  });
});
