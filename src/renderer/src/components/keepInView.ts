interface Span { left: number; right: number }

/** How far a row must scroll sideways to show an item; negative is left. */
export function scrollToShow(row: Span, item: Span, rtl = false): number {
  // Too wide to fit: show where its words start.
  if (item.right - item.left > row.right - row.left) return rtl ? item.right - row.right : item.left - row.left;
  if (item.left < row.left) return item.left - row.left;
  if (item.right > row.right) return item.right - row.right;
  return 0;
}

/** Let a mouse wheel, which only turns up and down, scroll a row sideways. */
export function scrollWithWheel(row: { scrollLeft: number }, wheel: { deltaX: number; deltaY: number }, rtl: boolean): void {
  if (!wheel.deltaX) row.scrollLeft += rtl ? -wheel.deltaY : wheel.deltaY;
}

/** Keep the item with keyboard focus, or else the matching one, in view as the row or its items change size. Returns the cleanup. */
export function keepInView(row: HTMLElement, selector: string): () => void {
  const show = (): void => {
    const item = row.querySelector(':focus-visible') ?? row.querySelector(selector);
    const rtl = getComputedStyle(row).direction === 'rtl';
    if (item) row.scrollBy({ left: scrollToShow(row.getBoundingClientRect(), item.getBoundingClientRect(), rtl) });
  };
  show();
  const ro = new ResizeObserver(show);
  ro.observe(row);
  for (const item of row.children) ro.observe(item);
  return () => ro.disconnect();
}
