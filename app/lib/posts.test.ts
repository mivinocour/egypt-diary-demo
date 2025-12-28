import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts lib', () => {
  it('getPosts should return all posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post', () => {
    const slug = 'arrival-in-cairo';
    const post = getPostBySlug(slug);
    expect(post).toBeDefined();
    expect(post?.slug).toBe(slug);
  });

  it('getPostBySlug should return undefined for non-existing slug', () => {
    const post = getPostBySlug('non-existing-slug');
    expect(post).toBeUndefined();
  });
});
