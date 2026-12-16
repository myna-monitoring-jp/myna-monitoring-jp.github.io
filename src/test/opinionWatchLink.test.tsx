import { render, screen } from '@testing-library/react';
import { OpinionWatchLink } from '@/components/common/OpinionWatchLink';

describe('OpinionWatchLink', () => {
  it('links to opinion-watch/ under the base path in a new tab', () => {
    render(<OpinionWatchLink />);
    const link = screen.getByRole('link', { name: /世論・炎上ウォッチを開く/ });
    expect(link.getAttribute('href')).toMatch(/opinion-watch\/$/);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });
});
