import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-10-21',
        excerpt: 'Excerpt',
        content: '<p>Test Post Content</p>',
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
  it('renders post content when post exists', async () => {
    const params = Promise.resolve({ slug: 'test-post' });
    render(await Post({ params }));

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('Test Post Content')).toBeInTheDocument();
    expect(screen.getByText('2023-10-21')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    const params = Promise.resolve({ slug: 'non-existent' });

    try {
        await Post({ params });
    } catch (e) {
        // Post component might throw or just return null depending on notFound implementation details in Next.js
        // But here we mocked it.
    }

    expect(navigation.notFound).toHaveBeenCalled();
  });
});
