import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Home from './page';

// Mock the getPosts function
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-10-27',
      excerpt: 'This is a test post excerpt.',
      content: '<p>Test content</p>',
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
    expect(screen.getByText('This is a test post excerpt.')).toBeDefined();
    expect(screen.getByText('2023-10-27')).toBeDefined();
  });

  it('renders links to posts', () => {
    render(<Home />);
    const link = screen.getByRole('link', { name: /Test Post/i });
    expect(link.getAttribute('href')).toBe('/posts/test-post');
  });
});
