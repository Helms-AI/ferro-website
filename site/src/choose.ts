import { reducedMotion } from './motion';

/** Which cells are wanted now. The 3D wall reads this to heat them. */
export const wanted = new Set<HTMLElement>();

/** Moves the cells that fit the choice to the front, and keeps all of them on the page. */
export function startChoose(): void {
  const wall = document.querySelector<HTMLElement>('.wall');
  const list = wall?.querySelector('ul');
  const status = wall?.querySelector('[role=status]');
  if (!wall || !list || !status) return;
  const cells = [...list.querySelectorAll<HTMLElement>('li')];
  const choose = (want: string): void => {
    const before = cells.map(cell => cell.getBoundingClientRect());
    const fits = (cell: HTMLElement): boolean => want !== 'all' && (cell.dataset['for'] ?? '').split(' ').includes(want);
    wanted.clear();
    for (const cell of cells) if (fits(cell)) wanted.add(cell);
    list.append(...cells.filter(fits), ...cells.filter(cell => !fits(cell)));
    for (const cell of cells) cell.toggleAttribute('data-wanted', wanted.has(cell));
    wall.toggleAttribute('data-chosen', want !== 'all');
    status.textContent = want === 'all' ? 'All 17 are shown.' : `${wanted.size} fit. They come first.`;
    if (reducedMotion.matches) return;
    cells.forEach((cell, index) => {
      const old = before[index];
      const now = cell.getBoundingClientRect();
      if (!old) return;
      const x = old.left - now.left, y = old.top - now.top;
      if (x || y) cell.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.5, 0, .1, 1)' });
    });
  };
  wall.addEventListener('change', event => { if (event.target instanceof HTMLInputElement) choose(event.target.value); });
  const first = wall.querySelector<HTMLInputElement>('input:checked');
  if (first && first.value !== 'all') choose(first.value);
}
