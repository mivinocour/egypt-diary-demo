import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import Post from './page'
import { notFound } from 'next/navigation'

// Mock getPostBySlug to return predictable data
vi.mock('@/app/lib/posts', () => ({
  getPostBySlug: (slug: string) => {
    if (slug === 'test-post') {
      return {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-01-01',
        excerpt: 'Test Excerpt',
        content: '<p>Test Content</p>',
      }
    }
    return undefined
  },
  getPosts: () => []
}))

// Mock next/navigation
vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
}))

describe('Post Page', () => {
  it('renders the post content', async () => {
    const params = Promise.resolve({ slug: 'test-post' })
    const result = await Post({ params })
    render(result)

    expect(screen.getByText('Test Post Title')).toBeInTheDocument()
    expect(screen.getByText('2023-01-01')).toBeInTheDocument()
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('calls notFound when post is not found', async () => {
    const params = Promise.resolve({ slug: 'non-existent' })
    try {
      await Post({ params })
    } catch (e) {
      // Ignore errors (Post might throw if notFound throws, but notFound mock here just returns void usually unless we make it throw)
    }

    expect(notFound).toHaveBeenCalled()
  })
})
