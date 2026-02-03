import { render, screen } from '@testing-library/react';
import Post from './page';
import { getPostBySlug } from '@/app/lib/posts';
import { notFound } from 'next/navigation';
import { vi } from 'vitest';

// Mock getPostBySlug
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Post Page', () => {
  it('renders the post content', async () => {
    const mockPost = {
      slug: 'test-slug',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'Test Excerpt',
      content: '<p>Test Content</p>',
    };
    (getPostBySlug as unknown as ReturnType<typeof vi.fn>).mockReturnValue(mockPost);

    const jsx = await Post({ params: Promise.resolve({ slug: 'test-slug' }) });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls notFound when post is not found', async () => {
    (getPostBySlug as unknown as ReturnType<typeof vi.fn>).mockReturnValue(undefined);

    (notFound as unknown as ReturnType<typeof vi.fn>).mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND');
    });

    try {
        await Post({ params: Promise.resolve({ slug: 'missing-slug' }) });
    } catch (e: any) {
        expect(e.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFound).toHaveBeenCalled();
  });
});
