import { getPosts, getPostBySlug } from './posts';
import { describe, it, expect } from 'vitest';

describe('Posts Data Logic', () => {
  it('getPosts should return a list of posts', () => {
    const posts = getPosts();
    expect(posts).toBeInstanceOf(Array);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post for a valid slug', () => {
    const allPosts = getPosts();
    const firstPostSlug = allPosts[0].slug;
    const post = getPostBySlug(firstPostSlug);
    expect(post).toBeDefined();
    expect(post?.slug).toBe(firstPostSlug);
  });

  it('getPostBySlug should return undefined for an invalid slug', () => {
    const post = getPostBySlug('non-existent-slug');
    expect(post).toBeUndefined();
  });
});
