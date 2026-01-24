import { getPosts, getPostBySlug } from './posts';
import { describe, it, expect } from 'vitest';

describe('Posts Library', () => {
  it('getPosts should return all posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post', () => {
    const posts = getPosts();
    const firstPost = posts[0];
    const post = getPostBySlug(firstPost.slug);
    expect(post).toEqual(firstPost);
  });

  it('getPostBySlug should return undefined for invalid slug', () => {
    const post = getPostBySlug('invalid-slug');
    expect(post).toBeUndefined();
  });
});
