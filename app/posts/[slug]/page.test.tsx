import { render, screen } from '@testing-library/react';
import Post from './page';
import { vi, describe, it, expect } from 'vitest';
import { getPostBySlug } from '@/app/lib/posts';
import { notFound } from 'next/navigation';

// Mock the posts data module
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}));

// Mock Link component
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Post Page', () => {
  it('renders post content when post exists', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>This is the content.</p>',
    };
    vi.mocked(getPostBySlug).mockReturnValue(mockPost);

    // Call the async component
    const params = Promise.resolve({ slug: 'test-post' });
    const jsx = await Post({ params });
    render(jsx);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
    expect(screen.getByText('This is the content.')).toBeInTheDocument();
    expect(screen.getByText('Back to List')).toBeInTheDocument();
  });

  it('calls notFound when post does not exist', async () => {
    vi.mocked(getPostBySlug).mockReturnValue(undefined);

    // Mock notFound to throw an error to stop execution
    vi.mocked(notFound).mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND');
    });

    const params = Promise.resolve({ slug: 'non-existent' });

    await expect(Post({ params })).rejects.toThrow('NEXT_NOT_FOUND');
    expect(notFound).toHaveBeenCalled();
  });
});
