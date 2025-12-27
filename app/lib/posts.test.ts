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
    const post = getPostBySlug('arrival-in-cairo');
    expect(post).toBeDefined();
    expect(post?.title).toBe('Arrival in Cairo');
  });

  it('getPostBySlug should return undefined for non-existent slug', () => {
    const post = getPostBySlug('non-existent-slug');
    expect(post).toBeUndefined();
  });
});
