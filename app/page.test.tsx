import { render, screen } from '@testing-library/react';
import Home from './page';
import { vi, describe, it, expect } from 'vitest';

// Mock the posts library
vi.mock('@/app/lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post.',
      content: '<p>Content</p>',
    },
    {
      slug: 'another-post',
      title: 'Another Post',
      date: '2023-01-02',
      excerpt: 'Another test post.',
      content: '<p>Content</p>',
    },
  ]),
}));

// Mock next/link to avoid routing issues in test
vi.mock('next/link', () => {
  return {
    __esModule: true,
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Home Page', () => {
  it('renders the header correctly', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Desert Diary');
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('Another Post')).toBeInTheDocument();
  });

  it('renders links to posts', () => {
    render(<Home />);
    const postLink = screen.getByText('Test Post').closest('a');
    expect(postLink).toHaveAttribute('href', '/posts/test-post');
  });
});
