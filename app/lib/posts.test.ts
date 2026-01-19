import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts } from './posts';

describe('posts', () => {
  describe('getPosts', () => {
    it('should return all posts', () => {
      const result = getPosts();
      expect(result).toEqual(posts);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('getPostBySlug', () => {
    it('should return the correct post for a valid slug', () => {
      const validSlug = posts[0].slug;
      const result = getPostBySlug(validSlug);
      expect(result).toEqual(posts[0]);
    });

    it('should return undefined for an invalid slug', () => {
      const result = getPostBySlug('non-existent-slug');
      expect(result).toBeUndefined();
    });
  });
});
