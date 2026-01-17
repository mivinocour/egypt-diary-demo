import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Post from './page'
import * as postsLib from '../../lib/posts'
import * as navigation from 'next/navigation'

// Mock the posts library
vi.mock('../../lib/posts', () => ({
  getPostBySlug: vi.fn(),
  getPosts: vi.fn(),
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}))

// Mock next/link
vi.mock('next/link', () => {
  return {
    default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => {
      return <a href={href} className={className}>{children}</a>;
    },
  };
});

describe('Post Page', () => {
  it('renders post content when post exists', async () => {
    const mockPost = {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'Excerpt',
      content: '<p>This is the content.</p>',
    }

    vi.mocked(postsLib.getPostBySlug).mockReturnValue(mockPost)

    const jsx = await Post({ params: Promise.resolve({ slug: 'test-post' }) })
    render(jsx)

    expect(screen.getByText('Test Post')).toBeInTheDocument()
    expect(screen.getByText('2023-01-01')).toBeInTheDocument()
    expect(screen.getByText('This is the content.')).toBeInTheDocument()
  })

  it('calls notFound when post does not exist', async () => {
    vi.mocked(postsLib.getPostBySlug).mockReturnValue(undefined)

    vi.mocked(navigation.notFound).mockImplementation(() => {
      throw new Error('NEXT_NOT_FOUND')
    })

    await expect(Post({ params: Promise.resolve({ slug: 'non-existent' }) })).rejects.toThrow('NEXT_NOT_FOUND')

    expect(navigation.notFound).toHaveBeenCalled()
  })
})
