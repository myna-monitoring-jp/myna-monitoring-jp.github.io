import { render, screen } from '@testing-library/react';
import { PolicyWatchLink } from '@/components/common/PolicyWatchLink';

describe('PolicyWatchLink', () => {
  it('links to policy-watch/ under the base path in a new tab', () => {
    render(<PolicyWatchLink />);
    const link = screen.getByRole('link', { name: /政策の行き先ウォッチを開く/ });
    expect(link.getAttribute('href')).toMatch(/policy-watch\/$/);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });
});
