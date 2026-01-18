import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import { notFound } from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: (slug: string) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-10-15',
        excerpt: 'Test excerpt',
        content: '<p>Test content body</p>',
      };
    }
    return undefined;
  },
  getPosts: () => [], // Not used in component rendering but good to mock
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => (
      <a href={href}>{children}</a>
    ),
  };
});

describe('Post Page', () => {
  it('renders the post content when found', async () => {
    // In Next.js 15+, params is a Promise
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-10-15')).toBeInTheDocument();
    expect(screen.getByText('Test content body')).toBeInTheDocument();
  });

  it('calls notFound when post is not found', async () => {
    const params = Promise.resolve({ slug: 'non-existent' });
    try {
      await Post({ params });
    } catch (e) {
      // ignore
    }
    expect(notFound).toHaveBeenCalled();
  });

  it('renders navigation links', async () => {
     const params = Promise.resolve({ slug: 'test-post' });
     const jsx = await Post({ params });
     render(jsx);

     expect(screen.getByText('Back to List')).toBeInTheDocument();
     expect(screen.getByText('Return Home')).toBeInTheDocument();
  });
});
