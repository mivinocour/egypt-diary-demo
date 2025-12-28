import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Home from './page';

// Mock the getPosts function
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-15',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Content</p>',
    },
    {
      slug: 'another-post',
      title: 'Another Post',
      date: '2023-10-16',
      excerpt: 'Another test post excerpt.',
      content: '<p>More Content</p>',
    },
  ]),
}));

describe('Home Page', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeDefined();
    expect(screen.getByText('A Journey Through Egypt')).toBeDefined();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeDefined();
    expect(screen.getByText('Another Post')).toBeDefined();
    expect(screen.getByText('This is a test post excerpt.')).toBeDefined();
  });

  it('renders links to the posts', () => {
    render(<Home />);
    const links = screen.getAllByRole('link');
    // 2 post links.
    // However, the component structure has a Link wrapping the content.
    // Let's check if we can find the link with the correct href.

    // Check if there is a link pointing to /posts/test-post
    const testPostLink = links.find(link => link.getAttribute('href') === '/posts/test-post');
    expect(testPostLink).toBeDefined();

    const anotherPostLink = links.find(link => link.getAttribute('href') === '/posts/another-post');
    expect(anotherPostLink).toBeDefined();
  });
});
