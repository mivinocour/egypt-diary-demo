import { render, screen } from '@testing-library/react';
import Post from './page';
import { vi, describe, it, expect } from 'vitest';
import { notFound } from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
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
  getPosts: vi.fn(() => []),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => {
  return {
    __esModule: true,
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Post Page', () => {
  it('renders a valid post', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Post');
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('calls notFound for invalid post', async () => {
    const params = Promise.resolve({ slug: 'invalid-post' });

    // Mock notFound to throw an error to simulate Next.js behavior and prevent component from crashing on undefined post
    (notFound as unknown as ReturnType<typeof vi.fn>).mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });

    try {
        await Post({ params });
    } catch (error: any) {
        expect(error.message).toBe('NEXT_NOT_FOUND');
    }

    expect(notFound).toHaveBeenCalled();
  });
});
