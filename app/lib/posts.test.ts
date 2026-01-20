import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts } from './posts';

describe('posts', () => {
  it('getPosts returns all posts', () => {
    const result = getPosts();
    expect(result).toEqual(posts);
    expect(result.length).toBeGreaterThan(0);
  });

  it('getPostBySlug returns the correct post', () => {
    const slug = 'arrival-in-cairo';
    const result = getPostBySlug(slug);
    expect(result).toBeDefined();
    expect(result?.slug).toBe(slug);
  });

  it('getPostBySlug returns undefined for non-existent slug', () => {
    const result = getPostBySlug('non-existent-slug');
    expect(result).toBeUndefined();
  });
});
