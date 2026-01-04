import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  it('getPosts should return a list of posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post', () => {
    const posts = getPosts();
    const slug = posts[0].slug;
    const post = getPostBySlug(slug);
    expect(post).toBeDefined();
    expect(post?.slug).toBe(slug);
  });

  it('getPostBySlug should return undefined for invalid slug', () => {
    const post = getPostBySlug('non-existent-slug');
    expect(post).toBeUndefined();
  });
});
