import { render, screen } from '@testing-library/react';
import Home from './page';
import { vi, describe, it, expect } from 'vitest';
import { getPosts } from './lib/posts';

// Mock the posts data module
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock Link component since it's used in the component
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe('Home Page', () => {
  it('renders the title and subtitle', () => {
    vi.mocked(getPosts).mockReturnValue([]);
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
        excerpt: 'This is a test excerpt 1.',
        content: '<p>Content 1</p>',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'This is a test excerpt 2.',
        content: '<p>Content 2</p>',
      },
    ];
    vi.mocked(getPosts).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post 1')).toBeInTheDocument();
    expect(screen.getByText('Test Post 2')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt 1.')).toBeInTheDocument();

    // Check if links exist and point to correct URL
    // Since the whole card is a link, checking for text inside ensures we find the link containing that text
    const post1Title = screen.getByText('Test Post 1');
    const post1Link = post1Title.closest('a');
    expect(post1Link).toHaveAttribute('href', '/posts/test-post-1');
  });
});
