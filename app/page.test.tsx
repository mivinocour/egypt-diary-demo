import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from './page'

// Mock getPosts to return predictable data
vi.mock('./lib/posts', () => ({
  getPosts: () => [
    {
      slug: 'test-post',
      title: 'Test Post Title',
      date: '2023-01-01',
      excerpt: 'Test Excerpt',
      content: '<p>Test Content</p>',
    },
  ],
}))

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1, name: /Desert Diary/i })
    expect(heading).toBeInTheDocument()
  })

  it('renders the post list', () => {
    render(<Home />)
    const postTitle = screen.getByText('Test Post Title')
    expect(postTitle).toBeInTheDocument()
    const postExcerpt = screen.getByText('Test Excerpt')
    expect(postExcerpt).toBeInTheDocument()
    const postDate = screen.getByText('2023-01-01')
    expect(postDate).toBeInTheDocument()
  })

  it('renders a link to the post', () => {
    render(<Home />)
    const link = screen.getByRole('link', { name: /Test Post Title/i })
    expect(link).toHaveAttribute('href', '/posts/test-post')
  })
})
