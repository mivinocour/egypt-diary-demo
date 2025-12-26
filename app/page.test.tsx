import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import Home from './page';

// Mock the posts library
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(() => [
    {
      slug: 'test-post',
      title: 'Test Post',
      date: '2023-01-01',
      excerpt: 'This is a test post.',
      content: '<p>Content</p>',
    },
  ]),
}));

afterEach(() => {
  cleanup();
});

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeDefined();
    expect(screen.getByText('A Journey Through Egypt')).toBeDefined();
  });

  it('renders the list of posts', () => {
    render(<Home />);

    // Check if we still have duplicates
    const titles = screen.getAllByText('Test Post');
    // If we only have 1 post, we should only have 1 title in the list
    expect(titles.length).toBe(1);

    expect(screen.getByText('This is a test post.')).toBeDefined();
    expect(screen.getByText('2023-01-01')).toBeDefined();
  });
});
