import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { WatchPage } from '@/routes/WatchPage';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <WatchPage />
    </MemoryRouter>,
  );
}

describe('WatchPage', () => {
  it('shows the policy watch by default', () => {
    const { container } = renderAt('/watch');
    expect(screen.getByRole('tab', { name: '政策の行き先ウォッチ' }).getAttribute('aria-selected')).toBe('true');
    expect(container.querySelector('iframe')?.getAttribute('src')).toMatch(/policy-watch\/$/);
  });

  it('opens the opinion watch from ?tab=opinion and switches back on click', () => {
    const { container } = renderAt('/watch?tab=opinion');
    expect(container.querySelector('iframe')?.getAttribute('src')).toMatch(/opinion-watch\/$/);
    fireEvent.click(screen.getByRole('tab', { name: '政策の行き先ウォッチ' }));
    expect(container.querySelector('iframe')?.getAttribute('src')).toMatch(/policy-watch\/$/);
  });
});
