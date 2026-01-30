import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Home from './page';
import * as postsModule from './lib/posts';
import React from 'react';

// Mock the posts module
vi.mock('./lib/posts', () => ({
  getPosts: vi.fn(),
}));

// Mock Next.js Link
vi.mock('next/link', () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe('Home Page', () => {
  it('renders the header and footer', () => {
    (postsModule.getPosts as any).mockReturnValue([]);
    render(<Home />);

    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
    expect(screen.getByText(/Built with Next.js & Tailwind/)).toBeInTheDocument();
  });

  it('renders a list of posts', () => {
    const mockPosts = [
      {
        slug: 'test-post',
        title: 'Test Post Title',
        date: '2023-01-01',
        excerpt: 'This is a test excerpt.',
        content: 'Content',
      },
    ];
    (postsModule.getPosts as any).mockReturnValue(mockPosts);

    render(<Home />);

    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
    expect(screen.getByText('This is a test excerpt.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();

    // Check link attribute. The link wraps the whole card, so looking for the heading inside it is one way,
    // or just finding the link that contains the text.
    // screen.getByText('Test Post Title') finds the h2.
    // The link wraps the h2.
    // Let's search for the link directly.
    // The link text content is complex, so let's try finding by role.

    // Since the link wraps everything, the accessible name of the link is the text content of the card.
    // That might be long.
    // Let's just find the `a` tag by `href`.

    // render(<Home />)
    // const link = screen.getByRole('link'); // multiple links?

    const links = screen.getAllByRole('link');
    const postLink = links.find(l => l.getAttribute('href') === '/posts/test-post');
    expect(postLink).toBeInTheDocument();
  });
});
