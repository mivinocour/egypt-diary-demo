import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  describe('getPosts', () => {
    it('should return an array of posts', () => {
      const posts = getPosts();
      expect(Array.isArray(posts)).toBe(true);
      expect(posts.length).toBeGreaterThan(0);
    });

    it('should return posts with required fields', () => {
      const posts = getPosts();
      const post = posts[0];
      expect(post).toHaveProperty('slug');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('date');
      expect(post).toHaveProperty('excerpt');
      expect(post).toHaveProperty('content');
    });
  });

  describe('getPostBySlug', () => {
    it('should return a post for a valid slug', () => {
      const posts = getPosts();
      const firstPost = posts[0];
      const post = getPostBySlug(firstPost.slug);
      expect(post).toEqual(firstPost);
    });

    it('should return undefined for an invalid slug', () => {
      const post = getPostBySlug('non-existent-slug');
      expect(post).toBeUndefined();
    });
  });
});
