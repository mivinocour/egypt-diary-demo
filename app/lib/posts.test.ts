import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts } from './posts';

describe('posts lib', () => {
  it('getPosts returns all posts', () => {
    const allPosts = getPosts();
    expect(allPosts).toEqual(posts);
    expect(allPosts.length).toBeGreaterThan(0);
  });

  it('getPostBySlug returns the correct post', () => {
    const post = posts[0];
    const foundPost = getPostBySlug(post.slug);
    expect(foundPost).toEqual(post);
  });

  it('getPostBySlug returns undefined for invalid slug', () => {
    const foundPost = getPostBySlug('invalid-slug');
    expect(foundPost).toBeUndefined();
  });
});
