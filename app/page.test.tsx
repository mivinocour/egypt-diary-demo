import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from './page'
import * as postsLib from './lib/posts'

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}))

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => {
      return <a href={href} className={className}>{children}</a>;
    },
  };
});

describe('Home Page', () => {
  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post-1',
        title: 'Test Post 1',
        date: '2023-01-01',
        excerpt: 'This is a test post.',
        content: '<p>Content</p>',
      },
      {
        slug: 'test-post-2',
        title: 'Test Post 2',
        date: '2023-01-02',
        excerpt: 'Another test post.',
        content: '<p>Content</p>',
      },
    ]

    vi.mocked(postsLib.getPosts).mockReturnValue(mockPosts)

    render(<Home />)

    // Check for header
    expect(screen.getByText('Desert Diary')).toBeInTheDocument()

    // Check for posts
    expect(screen.getByText('Test Post 1')).toBeInTheDocument()
    expect(screen.getByText('Test Post 2')).toBeInTheDocument()
    expect(screen.getByText('This is a test post.')).toBeInTheDocument()

    // Check links
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    expect(links[0]).toHaveAttribute('href', '/posts/test-post-1')
    expect(links[1]).toHaveAttribute('href', '/posts/test-post-2')
  })
})
