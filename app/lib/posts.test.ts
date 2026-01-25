import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  describe('getPosts', () => {
    it('should return an array of posts', () => {
      const posts = getPosts();
      expect(Array.isArray(posts)).toBe(true);
      expect(posts.length).toBeGreaterThan(0);
      expect(posts[0]).toHaveProperty('slug');
      expect(posts[0]).toHaveProperty('title');
    });
  });

  describe('getPostBySlug', () => {
    it('should return the correct post for a valid slug', () => {
      const posts = getPosts();
      const firstPost = posts[0];
      const result = getPostBySlug(firstPost.slug);
      expect(result).toEqual(firstPost);
    });

    it('should return undefined for an invalid slug', () => {
      const result = getPostBySlug('non-existent-slug');
      expect(result).toBeUndefined();
    });
  });
});
