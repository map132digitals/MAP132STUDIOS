import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

describe('MAP132 STUDIOS website', () => {
  it('renders the primary message and key sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /make it mean something/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /craft with purpose/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /every frame a feeling/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /one frame two moods/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /hello@map132studios.com/i })).toHaveAttribute('href', 'mailto:hello@map132studios.com');
  });

  it('filters portfolio cards by category', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'WEDDING' }));
    expect(screen.getByRole('heading', { name: 'Forever, In Frame' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'The Last Kingdom' })).not.toBeInTheDocument();
  });

  it('opens and closes the mobile navigation control', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /toggle navigation/i });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('updates the before-and-after comparison with its range control', () => {
    render(<App />);
    const slider = screen.getByRole('slider', { name: /compare natural and cinematic/i });
    fireEvent.change(slider, { target: { value: '72' } });
    expect(slider).toHaveValue('72');
    expect(screen.getByText('72% / 100%')).toBeInTheDocument();
  });
});
