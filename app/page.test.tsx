import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: any }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock the posts module
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Content</p>',
    },
    {
      slug: 'another-post',
      title: 'Another Post',
      date: '2023-01-02',
      excerpt: 'Another excerpt.',
      content: '<p>Content</p>',
    },
  ]),
}));

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('Another Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post excerpt.')).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    render(<Home />);
    const links = screen.getAllByRole('link');
    // Filter for links that go to posts
    const postLinks = links.filter(link => link.getAttribute('href')?.startsWith('/posts/'));

    expect(postLinks).toHaveLength(2);
    expect(postLinks[0]).toHaveAttribute('href', '/posts/test-post');
    expect(postLinks[1]).toHaveAttribute('href', '/posts/another-post');
  });
});
