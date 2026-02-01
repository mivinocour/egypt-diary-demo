import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts } from './posts';

describe('Posts Data Layer', () => {
  it('getPosts should return all posts', () => {
    const allPosts = getPosts();
    expect(allPosts).toEqual(posts);
    expect(allPosts.length).toBeGreaterThan(0);
  });

  it('getPostBySlug should return the correct post for a valid slug', () => {
    const firstPost = posts[0];
    const retrievedPost = getPostBySlug(firstPost.slug);
    expect(retrievedPost).toEqual(firstPost);
  });

  it('getPostBySlug should return undefined for an invalid slug', () => {
    const retrievedPost = getPostBySlug('non-existent-slug');
    expect(retrievedPost).toBeUndefined();
  });
});
