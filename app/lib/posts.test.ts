import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  it('getPosts returns all posts', () => {
    const posts = getPosts();
    expect(posts).toHaveLength(1);
    expect(posts[0].slug).toBe('arrival-in-cairo');
  });

  it('getPostBySlug returns the correct post', () => {
    const post = getPostBySlug('arrival-in-cairo');
    expect(post).toBeDefined();
    expect(post?.title).toBe('Arrival in Cairo');
  });

  it('getPostBySlug returns undefined for non-existent slug', () => {
    const post = getPostBySlug('non-existent');
    expect(post).toBeUndefined();
  });
});
