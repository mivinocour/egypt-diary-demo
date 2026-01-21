import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  describe('getPosts', () => {
    it('should return an array of posts', () => {
      const posts = getPosts();
      expect(Array.isArray(posts)).toBe(true);
      expect(posts.length).toBeGreaterThan(0);
    });

    it('should return posts with correct structure', () => {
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
    it('should return a post if slug exists', () => {
      const posts = getPosts();
      const existingSlug = posts[0].slug;
      const post = getPostBySlug(existingSlug);
      expect(post).toBeDefined();
      expect(post?.slug).toBe(existingSlug);
    });

    it('should return undefined if slug does not exist', () => {
      const post = getPostBySlug('non-existent-slug');
      expect(post).toBeUndefined();
    });
  });
});
