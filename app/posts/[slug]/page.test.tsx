import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as postsModule from '@/app/lib/posts';
import { notFound } from 'next/navigation';

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: any }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock posts module
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(), // mock getPosts if it's used elsewhere or implicitly
}));

describe('Post Page', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders post content when post is found', async () => {
    // Setup mock
    vi.mocked(postsModule.getPostBySlug).mockReturnValue({
      slug: 'test-slug',
      title: 'Test Title',
      date: '2023-10-27',
      excerpt: 'Test excerpt',
      content: '<p>Test Content</p>',
    });

    // Invoke the async component
    const jsx = await Post({ params: Promise.resolve({ slug: 'test-slug' }) });
    render(jsx);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('2023-10-27')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls notFound when post is not found', async () => {
    // Setup mock to return undefined
    vi.mocked(postsModule.getPostBySlug).mockReturnValue(undefined);

    // Invoke the async component
    try {
        await Post({ params: Promise.resolve({ slug: 'non-existent' }) });
    } catch (e) {
        // ignore errors (notFound might throw)
    }

    expect(notFound).toHaveBeenCalled();
  });
});
