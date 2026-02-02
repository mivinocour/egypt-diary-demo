import { getPosts, getPostBySlug } from './posts';

describe('posts', () => {
  it('getPosts returns all posts', () => {
    const posts = getPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
    expect(posts[0]).toHaveProperty('date');
    expect(posts[0]).toHaveProperty('excerpt');
    expect(posts[0]).toHaveProperty('content');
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
