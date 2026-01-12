import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Post from './page';
import * as navigation from 'next/navigation';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: vi.fn((slug) => {
    if (slug === 'valid-slug') {
      return {
        slug: 'valid-slug',
        title: 'Valid Post Title',
        date: '2023-10-01',
        excerpt: 'Excerpt',
        content: '<p>Valid content</p>',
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

describe('Post Page', () => {
  it('renders post content for valid slug', async () => {
    const params = Promise.resolve({ slug: 'valid-slug' });
    const Component = await Post({ params });

    render(Component);

    expect(screen.getByText('Valid Post Title')).toBeInTheDocument();
    expect(screen.getByText('2023-10-01')).toBeInTheDocument();
    expect(screen.getByText('Valid content')).toBeInTheDocument();
  });

  it('calls notFound for invalid slug', async () => {
    const params = Promise.resolve({ slug: 'invalid-slug' });

    try {
      await Post({ params });
    } catch (e) {
        // Post might throw or just return depending on how notFound is implemented mock-wise
        // But here we are mocking notFound to just be a spy, so it won't throw unless we make it.
        // However, the component execution continues after notFound() if not mocked to throw.
        // In Next.js notFound() throws an error.
    }

    expect(navigation.notFound).toHaveBeenCalled();
  });
});
