import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Post from './page';
import { getPostBySlug } from '@/app/lib/posts';
import { notFound } from 'next/navigation';

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => (
      <a href={href}>{children}</a>
    ),
  };
});

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock getPostBySlug
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

describe('Post Page', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('renders the post content when slug is valid', async () => {
    const mockPost = {
      slug: 'valid-slug',
      title: 'Valid Post',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>Post content</p>',
    };

    (getPostBySlug as any).mockReturnValue(mockPost);

    const jsx = await Post({ params: Promise.resolve({ slug: 'valid-slug' }) });
    render(jsx);

    expect(screen.getByText('Valid Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Post content')).toBeInTheDocument();
  });

  it('calls notFound when slug is invalid', async () => {
    (getPostBySlug as any).mockReturnValue(undefined);

    (notFound as any).mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND');
    });

    try {
      await Post({ params: Promise.resolve({ slug: 'invalid-slug' }) });
    } catch (e: any) {
      expect(e.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFound).toHaveBeenCalled();
  });
});
