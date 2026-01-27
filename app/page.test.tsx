import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Home from './page';
import { getPosts } from './lib/posts';

// Mock the posts data module
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Home Page', () => {
  it('renders the header', () => {
    (getPosts as any).mockReturnValue([]);
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-01-01',
        excerpt: 'Excerpt 1',
        content: '<p>Content 1</p>',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'Excerpt 2',
        content: '<p>Content 2</p>',
      },
    ];
    (getPosts as any).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('Excerpt 1')).toBeInTheDocument();
    expect(screen.getByText('Excerpt 2')).toBeInTheDocument();

    const links = screen.getAllByRole('link');
    const postLinks = links.filter(link => link.getAttribute('href')?.startsWith('/posts/'));
    expect(postLinks.length).toBe(2);
    expect(postLinks[0]).toHaveAttribute('href', '/posts/test-post-1');
    expect(postLinks[1]).toHaveAttribute('href', '/posts/test-post-2');
  });
});
