import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts lib', () => {
  it('getPosts should return all posts', () => {
    const posts = getPosts();
    expect(posts).toHaveLength(1);
    expect(posts[0].slug).toBe('arrival-in-cairo');
  });

  it('getPostBySlug should return the correct post', () => {
    const post = getPostBySlug('arrival-in-cairo');
    expect(post).toBeDefined();
    expect(post?.title).toBe('Arrival in Cairo');
  });

  it('getPostBySlug should return undefined for non-existent slug', () => {
    const post = getPostBySlug('non-existent');
    expect(post).toBeUndefined();
  });
});
