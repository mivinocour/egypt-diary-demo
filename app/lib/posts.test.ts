import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  describe('getPosts', () => {
    it('should return a list of posts', () => {
      const posts = getPosts();
      expect(Array.isArray(posts)).toBe(true);
      expect(posts.length).toBeGreaterThan(0);
      expect(posts[0]).toHaveProperty('slug');
      expect(posts[0]).toHaveProperty('title');
    });
  });

  describe('getPostBySlug', () => {
    it('should return the correct post when slug exists', () => {
      const posts = getPosts();
      const firstPost = posts[0];
      const foundPost = getPostBySlug(firstPost.slug);

      expect(foundPost).toBeDefined();
      expect(foundPost).toEqual(firstPost);
    });

    it('should return undefined when slug does not exist', () => {
      const foundPost = getPostBySlug('non-existent-slug');
      expect(foundPost).toBeUndefined();
    });
  });
});
