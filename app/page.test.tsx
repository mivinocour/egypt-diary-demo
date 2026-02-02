import { render, screen } from '@testing-library/react';
import Home from './page';
import { getPosts } from './lib/posts';
import { vi } from 'vitest';

// Mock dependencies
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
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

describe('Home Page', () => {
  const mockPosts = [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test excerpt',
      content: 'Content',
    },
  ];

  beforeEach(() => {
    (getPosts as unknown as ReturnType<typeof vi.fn>).mockReturnValue(mockPosts);
  });

  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    render(<Home />);
    // The link contains multiple elements, so we might need to search within it or use getByRole with looser matching
    // But since we mocked Link to just be <a>, getByRole('link') should work.
    // However, the link wraps the whole article content block.
    // The "Read Entry" text is inside the link.
    const links = screen.getAllByRole('link');
    const postLink = links.find(l => l.getAttribute('href') === '/posts/test-post');
    expect(postLink).toBeInTheDocument();
  });
});
