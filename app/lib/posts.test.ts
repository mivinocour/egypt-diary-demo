import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts } from './posts';

describe('posts', () => {
  describe('getPosts', () => {
    it('should return all posts', () => {
      const result = getPosts();
      expect(result).toEqual(posts);
      expect(result).toHaveLength(1);
    });
  });

  describe('getPostBySlug', () => {
    it('should return the correct post for a valid slug', () => {
      const slug = 'arrival-in-cairo';
      const result = getPostBySlug(slug);
      expect(result).toEqual(posts[0]);
    });

    it('should return undefined for an invalid slug', () => {
      const result = getPostBySlug('non-existent-slug');
      expect(result).toBeUndefined();
    });
  });
});
