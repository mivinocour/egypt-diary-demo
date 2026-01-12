import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts } from './posts';

describe('posts lib', () => {
  it('getPosts returns all posts', () => {
    const result = getPosts();
    expect(result).toEqual(posts);
    expect(result.length).toBeGreaterThan(0);
  });

  it('getPostBySlug returns the correct post for a valid slug', () => {
    const slug = 'arrival-in-cairo';
    const result = getPostBySlug(slug);
    expect(result).toBeDefined();
    expect(result?.slug).toBe(slug);
    expect(result?.title).toBe('Arrival in Cairo');
  });

  it('getPostBySlug returns undefined for an invalid slug', () => {
    const slug = 'invalid-slug';
    const result = getPostBySlug(slug);
    expect(result).toBeUndefined();
  });
});
