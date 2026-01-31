import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Home from './page';

vi.mock('@/app/lib/posts', () => ({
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

vi.mock('next/link', () => ({
  default: ({ href, children, className }: any) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

describe('Home Page', () => {
  it('renders the header', () => {
    render(<Home />);
    expect(screen.getByText('Desert Diary')).toBeInTheDocument();
    expect(screen.getByText('A Journey Through Egypt')).toBeInTheDocument();
  });

  it('renders the list of posts', () => {
    render(<Home />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post.')).toBeInTheDocument();
    expect(screen.getByText('2023-01-01')).toBeInTheDocument();
  });
});
