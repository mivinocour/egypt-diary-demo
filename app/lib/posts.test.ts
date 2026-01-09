import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts lib', () => {
  it('getPosts should return all posts', () => {
    const posts = getPosts();
    expect(posts).toBeDefined();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post for a valid slug', () => {
    const posts = getPosts();
    const firstPost = posts[0];
    const foundPost = getPostBySlug(firstPost.slug);
    expect(foundPost).toEqual(firstPost);
  });

  it('getPostBySlug should return undefined for an invalid slug', () => {
    const foundPost = getPostBySlug('invalid-slug');
    expect(foundPost).toBeUndefined();
  });
});
