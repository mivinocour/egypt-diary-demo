import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  it('should return all posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('should return a post by slug', () => {
    const posts = getPosts();
    const firstPostSlug = posts[0].slug;
    const post = getPostBySlug(firstPostSlug);
    expect(post).toBeDefined();
    expect(post?.slug).toBe(firstPostSlug);
  });

  it('should return undefined for a non-existent slug', () => {
    const post = getPostBySlug('non-existent-slug');
    expect(post).toBeUndefined();
  });
});
