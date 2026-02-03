import { getPosts, getPostBySlug } from './posts';

describe('Posts Data', () => {
  it('getPosts should return a list of posts', () => {
    const posts = getPosts();
    expect(posts).toBeInstanceOf(Array);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('slug');
    expect(posts[0]).toHaveProperty('title');
  });

  it('getPostBySlug should return the correct post', () => {
    const posts = getPosts();
    const firstPost = posts[0];
    const post = getPostBySlug(firstPost.slug);
    expect(post).toEqual(firstPost);
  });

  it('getPostBySlug should return undefined for non-existent slug', () => {
    const post = getPostBySlug('non-existent-slug');
    expect(post).toBeUndefined();
  });
});
