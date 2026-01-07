import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('Posts Library', () => {
  it('getPosts should return a list of posts', () => {
    const posts = getPosts();
    expect(posts).toBeInstanceOf(Array);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post', () => {
    const posts = getPosts();
    const firstPost = posts[0];
    const foundPost = getPostBySlug(firstPost.slug);
    expect(foundPost).toEqual(firstPost);
  });

  it('getPostBySlug should return undefined for non-existent slug', () => {
    const foundPost = getPostBySlug('non-existent-slug');
    expect(foundPost).toBeUndefined();
  });
});
