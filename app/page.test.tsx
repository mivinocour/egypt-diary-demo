import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Home from './page';

// Mock the posts module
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

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1, name: /desert diary/i });
    expect(heading).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    const postTitle = screen.getByText('Test Post');
    const postExcerpt = screen.getByText('This is a test post.');
    const postDate = screen.getByText('2023-01-01');

    expect(postTitle).toBeInTheDocument();
    expect(postExcerpt).toBeInTheDocument();
    expect(postDate).toBeInTheDocument();
  });
});
