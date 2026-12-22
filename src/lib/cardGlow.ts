/** Moves the soft light inside each card to the pointer. Returns a cleanup function. */
export function startCardGlow() {
  const move = (event: PointerEvent) => {
    const card = (event.target as Element | null)?.closest?.<HTMLElement>('.card');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${event.clientX - box.left}px`);
    card.style.setProperty('--y', `${event.clientY - box.top}px`);
  };
  document.addEventListener('pointermove', move, { passive: true });
  return () => document.removeEventListener('pointermove', move);
}
