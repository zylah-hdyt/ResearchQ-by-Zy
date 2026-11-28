import { useEffect, useRef, useState } from 'react';

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * True once the first headline figures of this visit have had their count-up. After that, screens show the final
 * numbers at once when you navigate (figures you read are not decoration); a figure that CHANGES still counts to its
 * new value from the one on screen. The flag is set a moment after the first use so every figure of that first
 * screen animates together.
 */
let sessionPlayed = false;
let sessionTimer = 0;

/**
 * Animates a number towards `target`. The first figures of a session count up from 0; later mounts start at the
 * final value; a change animates from the value on screen. Rounded to `step`, exact at the end, instant with
 * reduced motion, strong ease-out, 480 ms.
 */
export function useCountUp(target: number, enabled = true, ms = 480, step = 100): number {
  const [shown, setShown] = useState(() => (enabled && !sessionPlayed && !reducedMotion() ? 0 : target));
  const cur = useRef(shown);
  useEffect(() => {
    if (enabled && !sessionPlayed) {
      window.clearTimeout(sessionTimer);
      sessionTimer = window.setTimeout(() => { sessionPlayed = true; }, ms + 200);
    }
    if (!enabled || reducedMotion() || cur.current === target) { cur.current = target; setShown(target); return; }
    const from = cur.current, t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - p, 4); // ease-out quart
      const v = p >= 1 ? target : Math.round((from + (target - from) * e) / step) * step;
      cur.current = v; setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, ms, step]);
  return shown;
}

/**
 * Sliding active indicator for every `.segmented` group: a pill under the active button (class "on" or aria-selected),
 * moved by CSS. Groups without an active button keep their own styling.
 *
 * Cheap on purpose: the observer only reacts to changes that can move an indicator (a button inside a segmented
 * group changing class/aria-selected, or a segmented group being added), and each pass reads every layout value
 * first and writes afterwards, so it costs one layout instead of one per group. (Observing every DOM change and
 * interleaving reads with writes doubled the time of busy pages.)
 */
export function installSegmentedIndicators() {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  let queued = false;
  const place = () => {
    queued = false;
    const segs = [...document.querySelectorAll<HTMLElement>('.segmented')];
    const reads = segs.map((seg) => {
      const on = seg.querySelector<HTMLElement>(':scope > button.on, :scope > button[aria-selected="true"]');
      if (!on || !on.offsetWidth) return null;
      const sr = seg.getBoundingClientRect(), or = on.getBoundingClientRect();
      return { x: or.left - sr.left - seg.clientLeft + seg.scrollLeft, w: or.width };
    });
    segs.forEach((seg, i) => {
      const r = reads[i];
      if (!r) { seg.classList.remove('has-ind'); return; }
      seg.style.setProperty('--seg-x', `${Math.round(r.x * 10) / 10}px`);
      seg.style.setProperty('--seg-w', `${r.w}px`);
      if (!seg.classList.contains('has-ind')) {
        seg.classList.add('has-ind');
        requestAnimationFrame(() => seg.classList.add('ind-ready'));
      }
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(place); } };
  const hasSegmented = (n: Node) => n instanceof Element && (n.matches('.segmented') || n.querySelector('.segmented') !== null);
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'attributes') {
        if ((r.target as Element).parentElement?.classList.contains('segmented')) return queue();
      } else if (r.addedNodes.length && [...r.addedNodes].some(hasSegmented)) return queue();
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-selected'] });
  addEventListener('resize', queue);
  document.fonts?.ready.then(queue).catch(() => {});
  queue();
}
