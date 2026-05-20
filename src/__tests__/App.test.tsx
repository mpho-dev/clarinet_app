import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText('Clarinet')).toBeDefined();
    expect(screen.getByText('Learning Guide')).toBeDefined();
  });

  it('shows navigation tabs', () => {
    render(<App />);
    expect(screen.getByText('Fingering')).toBeDefined();
    expect(screen.getByText('Scales')).toBeDefined();
    expect(screen.getByText('Learn')).toBeDefined();
    expect(screen.getByText('Metronome')).toBeDefined();
  });

  it('shows register tabs by default', () => {
    render(<App />);
    expect(screen.getAllByText('Chalumeau').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Clarion').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Altissimo').length).toBeGreaterThanOrEqual(1);
  });

  it('renders the clarinet diagram', () => {
    render(<App />);
    const svg = document.querySelector('svg[role="img"]');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('aria-label')).toBe('Clarinet fingering diagram');
  });
});
