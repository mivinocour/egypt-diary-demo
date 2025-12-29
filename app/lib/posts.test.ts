import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts lib', () => {
  it('getPosts returns a list of posts with correct shape', () => {
    const posts = getPosts();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);

    const post = posts[0];
    expect(post).toHaveProperty('slug');
    expect(post).toHaveProperty('title');
    expect(post).toHaveProperty('date');
    expect(post).toHaveProperty('excerpt');
    expect(post).toHaveProperty('content');
  });

  it('getPostBySlug returns a post if slug exists', () => {
    // Get a valid slug from the posts list dynamically
    const allPosts = getPosts();
    const validSlug = allPosts[0].slug;

    const post = getPostBySlug(validSlug);
    expect(post).toBeDefined();
    expect(post?.slug).toBe(validSlug);
  });

  it('getPostBySlug returns undefined for non-existent slug', () => {
    const post = getPostBySlug('non-existent-slug-12345');
    expect(post).toBeUndefined();
  });
});
