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
      posts.forEach(post => {
        expect(post).toHaveProperty('slug');
        expect(post).toHaveProperty('title');
        expect(post).toHaveProperty('date');
        expect(post).toHaveProperty('excerpt');
        expect(post).toHaveProperty('content');
      });
    });
  });

  describe('getPostBySlug', () => {
    it('should return the correct post for a valid slug', () => {
      const posts = getPosts();
      const firstPost = posts[0];
      const foundPost = getPostBySlug(firstPost.slug);
      expect(foundPost).toEqual(firstPost);
    });

    it('should return undefined for an invalid slug', () => {
      const foundPost = getPostBySlug('non-existent-slug');
      expect(foundPost).toBeUndefined();
    });
  });
});
