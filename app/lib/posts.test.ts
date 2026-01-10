import { describe, it, expect } from 'vitest';
import { getPosts, getPostBySlug, posts as sourcePosts } from './posts';

describe('posts lib', () => {
  it('getPosts should return all posts from source', () => {
    const posts = getPosts();
    // Verify it returns the source of truth
    expect(posts).toEqual(sourcePosts);
    // Also verify the structure of the source itself (sanity check)
    if (posts.length > 0) {
        expect(posts[0]).toHaveProperty('slug');
        expect(posts[0]).toHaveProperty('title');
    }
  });

  it('getPostBySlug should return the correct post for a valid slug', () => {
    // We use the exported posts to get a valid slug for testing
    // This ensures the test works as long as there is at least one post
    if (sourcePosts.length > 0) {
        const expectedPost = sourcePosts[0];
        const post = getPostBySlug(expectedPost.slug);
        expect(post).toBeDefined();
        expect(post).toEqual(expectedPost);
    }
  });

  it('getPostBySlug should return undefined for an invalid slug', () => {
    const post = getPostBySlug('non-existent-slug-12345');
    expect(post).toBeUndefined();
  });
});
