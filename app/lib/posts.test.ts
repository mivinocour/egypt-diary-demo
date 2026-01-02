import { describe, it, expect } from 'vitest'
import { getPosts, getPostBySlug } from './posts'

describe('Posts Lib', () => {
  it('getPosts returns all posts', () => {
    const posts = getPosts()
    expect(posts).toBeInstanceOf(Array)
    expect(posts.length).toBeGreaterThan(0)
  })

  it('getPostBySlug returns the correct post', () => {
    const posts = getPosts()
    const firstPost = posts[0]
    const post = getPostBySlug(firstPost.slug)
    expect(post).toEqual(firstPost)
  })

  it('getPostBySlug returns undefined for invalid slug', () => {
    const post = getPostBySlug('invalid-slug')
    expect(post).toBeUndefined()
  })
})
