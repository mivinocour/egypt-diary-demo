import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  it('getPosts returns all posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug returns the correct post', () => {
    const posts = getPosts();
    const firstPost = posts[0];
    const post = getPostBySlug(firstPost.slug);
    expect(post).toBeDefined();
    expect(post?.slug).toBe(firstPost.slug);
    expect(post?.title).toBe(firstPost.title);
  });

  it('getPostBySlug returns undefined for non-existent slug', () => {
    const post = getPostBySlug('non-existent-slug-12345');
    expect(post).toBeUndefined();
  });
});
