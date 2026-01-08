import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('Posts Library', () => {
  it('getPosts should return a list of posts', () => {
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
    expect(post?.title).toBe('Arrival in Cairo');
  });

  it('getPostBySlug should return undefined for invalid slug', () => {
    const post = getPostBySlug('invalid-slug');
    expect(post).toBeUndefined();
  });
});
