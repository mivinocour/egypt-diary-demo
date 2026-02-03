import { render, screen } from '@testing-library/react';
import Home from './page';
import { getPosts } from './lib/posts';
import { vi } from 'vitest';

// Mock getPosts
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ href, children }: { href: string; children: React.ReactNode }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Home Page', () => {
  it('renders the title', () => {
    (getPosts as unknown as ReturnType<typeof vi.fn>).mockReturnValue([]);
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'post-1',
        title: 'Post 1',
        date: '2023-01-01',
        excerpt: 'Excerpt 1',
        content: 'Content 1',
      },
      {
        slug: 'post-2',
        title: 'Post 2',
        date: '2023-01-02',
        excerpt: 'Excerpt 2',
        content: 'Content 2',
      },
    ];
    (getPosts as unknown as ReturnType<typeof vi.fn>).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Post 1')).toBeInTheDocument();
    expect(screen.getByText('Post 2')).toBeInTheDocument();
    expect(screen.getByText('Excerpt 1')).toBeInTheDocument();

    // Check for links
    // Since we mocked Link to render <a> with href, we can check for that.
    // Post 1 link (Link wraps the whole div in page.tsx)
    // <Link href={`/posts/${post.slug}`} className="block"> ... <h2>{post.title}</h2> ... </Link>
    // So getByText('Post 1') should be inside an anchor with the correct href.
    const link1 = screen.getByText('Post 1').closest('a');
    expect(link1).toHaveAttribute('href', '/posts/post-1');
  });
});
