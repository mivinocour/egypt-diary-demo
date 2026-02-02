import { render, screen } from '@testing-library/react';
import Post from './page';
import { getPostBySlug } from '@/app/lib/posts';
import { notFound } from 'next/navigation';
import { vi } from 'vitest';

// Mock dependencies
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

vi.mock('next/link', () => {
  return {
    __esModule: true,
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Post Page', () => {
  const mockPost = {
    slug: 'test-post',
    title: 'Test Post',
    date: '2023-01-01',
    excerpt: 'Excerpt',
    content: '<p>Test Content</p>',
  };

  it('renders post content successfully', async () => {
    (getPostBySlug as unknown as ReturnType<typeof vi.fn>).mockReturnValue(mockPost);

    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    (getPostBySlug as unknown as ReturnType<typeof vi.fn>).mockReturnValue(undefined);
    (notFound as unknown as ReturnType<typeof vi.fn>).mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });

    try {
        await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
    } catch (e: any) {
        expect(e.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFound).toHaveBeenCalled();
  });
});
