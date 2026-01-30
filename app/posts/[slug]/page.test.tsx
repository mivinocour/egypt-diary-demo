import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Post from './page';
import * as postsModule from '@/app/lib/posts';
import * as navigationModule from 'next/navigation';
import React from 'react';

// Mock the posts module
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock Next.js Link
vi.mock('next/link', () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Post Page', () => {
  it('renders the post content when post is found', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>Test Content</p>',
    };
    (postsModule.getPostBySlug as any).mockReturnValue(mockPost);

    // Call the async component function
    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
    expect(screen.getByText('Back to List')).toBeInTheDocument();
  });

  it('calls notFound when post is not found', async () => {
    (postsModule.getPostBySlug as any).mockReturnValue(undefined);

    (navigationModule.notFound as any).mockImplementation(() => {
        throw new Error('NEXT_NOT_FOUND');
    });

    try {
        await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
    } catch (e: any) {
        expect(e.message).toBe('NEXT_NOT_FOUND');
    }

    expect(navigationModule.notFound).toHaveBeenCalled();
  });
});
