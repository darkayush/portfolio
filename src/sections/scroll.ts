import type Lenis from 'lenis';

// Scroll to a section id, using Lenis when it is running. A long trip (say,
// through the pinned day-to-night sky) jumps most of the way at once and only
// glides the last stretch, so the heavy scenes in between never play out.
export const scrollToId = (id: string) => {
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  const el = id === 'top' ? null : document.getElementById(id);
  if (id !== 'top' && !el) return;

  const marginTop = el ? parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0 : 0;
  const offset = Math.max(20, marginTop);
  const target = el ? el.getBoundingClientRect().top + window.scrollY - offset : 0;
  const dist = target - window.scrollY;
  const vh = window.innerHeight;

  if (!lenis) {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  if (Math.abs(dist) > vh * 1.5) {
    lenis.scrollTo(target - Math.sign(dist) * vh * 0.6, { immediate: true, force: true });
    requestAnimationFrame(() => lenis.scrollTo(target, { duration: 0.8, force: true }));
    return;
  }
  lenis.scrollTo(target, { force: true });
};
