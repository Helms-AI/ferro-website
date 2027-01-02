import { reducedMotion } from './motion';

/** Lets the visitor pick a crew member, lights that one, and shows its run. Without it, every run is on the page. */
export function startShift(): void {
  const shift = document.querySelector<HTMLElement>('.shift');
  const list = shift?.querySelector<HTMLElement>('.members');
  if (!shift || !list) return;
  const tabs = [...list.querySelectorAll<HTMLAnchorElement>('a[data-member]')];
  const panelOf = (tab: HTMLAnchorElement): HTMLElement | null => document.querySelector(tab.hash);

  const pick = (chosen: HTMLAnchorElement): void => {
    for (const tab of tabs) {
      const on = tab === chosen;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panelOf(tab)?.toggleAttribute('hidden', !on);
    }
    shift.style.setProperty('--at', chosen.style.getPropertyValue('--at'));
  };

  list.setAttribute('role', 'tablist');
  for (const tab of tabs) {
    const panel = panelOf(tab);
    tab.setAttribute('role', 'tab');
    tab.id = `tab-${tab.dataset['member'] ?? ''}`;
    tab.setAttribute('aria-controls', tab.hash.slice(1));
    panel?.setAttribute('role', 'tabpanel');
    panel?.setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', event => { event.preventDefault(); pick(tab); });
  }
  list.addEventListener('keydown', event => {
    const now = tabs.findIndex(tab => tab === document.activeElement);
    const to = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: tabs.length - 1, ' ': now }[event.key];
    const next = to === undefined || now < 0 ? undefined : tabs[(to + tabs.length) % tabs.length];
    if (!next) return;
    event.preventDefault();
    next.focus();
    pick(next);
  });
  const first = tabs.find(tab => tab.hash === location.hash) ?? tabs.find(tab => tab.dataset['member'] === 'disk') ?? tabs[0];
  if (first) pick(first);
  shift.dataset['ready'] = '';
  blink([...shift.querySelectorAll<HTMLElement>('.lids i')], shift);
}

/** While the visitor moves over the room, one of them blinks now and then. */
function blink(lids: readonly HTMLElement[], stage: HTMLElement): void {
  let next = 0;
  stage.addEventListener('pointermove', event => {
    if (event.timeStamp < next || reducedMotion.matches) return;
    next = event.timeStamp + 500 + Math.random() * 1200;
    const lid = lids[Math.floor(Math.random() * lids.length)];
    lid?.animate([{ opacity: 0 }, { opacity: 1, offset: .3 }, { opacity: 1, offset: .6 }, { opacity: 0 }], 190);
  }, { passive: true });
}
