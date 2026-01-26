import { render, screen } from '@testing-library/react';
import Post from './page';
import { getPostBySlug } from '@/app/lib/posts';
import { notFound } from 'next/navigation';
import { describe, it, expect, vi } from 'vitest';

// Mock dependencies
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Post Page', () => {
  it('renders post content when post exists', async () => {
    const mockPost = {
      slug: 'test-slug',
      title: 'Test Post Title',
      date: '2023-10-10',
      content: '<p>Test content HTML</p>',
      excerpt: 'Test excerpt'
    };

    (getPostBySlug as any).mockReturnValue(mockPost);

    // Call the async component directly
    const params = Promise.resolve({ slug: 'test-slug' });
    const jsx = await Post({ params });

    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-10-10')).toBeInTheDocument();
    expect(screen.getByText('Test content HTML')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    (getPostBySlug as any).mockReturnValue(undefined);

    // Mock notFound to throw an error so we can catch it
    (notFound as any).mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND');
    });

    const params = Promise.resolve({ slug: 'invalid-slug' });

    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');

    expect(notFound).toHaveBeenCalled();
  });
});
