import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts lib', () => {
  it('getPosts returns all posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug returns the correct post', () => {
    const post = getPostBySlug('arrival-in-cairo');
    expect(post).toBeDefined();
    expect(post?.title).toBe('Arrival in Cairo');
  });

  it('getPostBySlug returns undefined for invalid slug', () => {
    const post = getPostBySlug('non-existent-slug');
    expect(post).toBeUndefined();
  });
});
