import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/*
 * Photo flashcards with two layouts:
 *  - row:   a fanned horizontal row under the hero buttons (printer closed)
 *  - stack: a pile to the right of the printer, under the reaction clip's box
 *           (printer open). Click the pile to send the top photo to the back.
 * The same cards fly between the two layouts.
 *
 * Every image in src/assets/photos shows up automatically, in file-name order;
 * the file name becomes the caption: "01-goa-trip.jpg" -> "goa trip".
 */

const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

type Photo = { src: string | null; caption: string };

const PHOTOS: Photo[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({
    src,
    caption: path
      .split('/')
      .pop()!
      .replace(/\.[^.]+$/, '')
      .replace(/^\d+[-_ ]*/, '')
      .replace(/[-_]+/g, ' '),
  }));

// Shown while developing only, until real photos are added.
const PLACEHOLDERS: Photo[] = Array.from({ length: 5 }, (_, i) => ({
  src: null,
  caption: i === 0 ? 'add photos' : 'src/assets/photos',
}));

const ROW_TILTS = [-6, 4, -3, 6, -5, 3, -2];
const STACK_TILTS = [-2, 5, -7, 3];
const STACK_VISIBLE = 4;
const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  stacked: boolean;
  /** Card width; the stack is exactly as wide as the clip box above it. */
  cardW: number;
  /** Where the stack sits, relative to the deck's container. */
  stackX: number;
  stackY: number;
  /** Where the row starts (under the buttons). */
  rowY: number;
  /** Row cards are this many times the stack's card size. */
  rowScale: number;
  reduce: boolean;
};

export const PhotoDeck: React.FC<Props> = ({ stacked, cardW, stackX, stackY, rowY, rowScale, reduce }) => {
  const photos = PHOTOS.length ? PHOTOS : import.meta.env.DEV ? PLACEHOLDERS : [];
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState(440);

  // The row spreads across whatever width the column has.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!photos.length) return null;

  const cardH = Math.round(cardW * 1.2);
  const rowW = cardW * rowScale;
  const n = order.length;
  const step = n > 1 ? Math.min(rowW * 0.78, (boxW - rowW - 8) / (n - 1)) : 0;
  const top = order[0];

  const next = () => {
    if (!stacked || leaving !== null || n < 2) return;
    setLeaving(top);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, reduce ? 0 : 260);
  };

  return (
    <div ref={boxRef} className="absolute inset-0 pointer-events-none">
      {order.map((idx, pos) => {
        const p = photos[idx];
        const out = leaving === idx;
        // Scale shrinks around the card's centre; shift so the row starts at x = 0.
        const shrink = (cardW - rowW) / 2;
        const target = stacked
          ? out
            ? { x: stackX + cardW * 0.7, y: stackY - 10, rotate: 14, scale: 1, opacity: 0 }
            : {
                x: stackX + Math.min(pos, STACK_VISIBLE - 1) * 3,
                y: stackY + Math.min(pos, STACK_VISIBLE - 1) * 3,
                rotate: STACK_TILTS[Math.min(pos, STACK_VISIBLE - 1)],
                scale: 1 - Math.min(pos, STACK_VISIBLE - 1) * 0.04,
                opacity: pos < STACK_VISIBLE ? 1 : 0,
              }
          : {
              x: pos * step - shrink,
              y: rowY - (cardH - cardH * rowScale) / 2,
              rotate: ROW_TILTS[pos % ROW_TILTS.length],
              scale: rowScale,
              opacity: 1,
            };
        return (
          <motion.figure
            key={idx}
            initial={false}
            animate={target}
            whileHover={!stacked ? { y: target.y - 10, rotate: 0, scale: rowScale * 1.06, zIndex: 50 } : undefined}
            transition={{
              duration: reduce ? 0 : out ? 0.26 : 0.55,
              ease,
              // Cards gather one after another when stacking, and fan out the same way.
              delay: reduce || out ? 0 : (stacked ? pos : n - 1 - pos) * 0.045,
            }}
            className="absolute top-0 left-0 rounded-xl bg-white p-1.5 pb-6 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.4)] ring-1 ring-black/5 pointer-events-auto"
            style={{ width: cardW, height: cardH, zIndex: stacked ? STACK_VISIBLE + n - pos : pos + 1 }}
          >
            <div className="h-full w-full overflow-hidden rounded-lg bg-[#f1f1f1]">
              {p.src ? (
                <img src={p.src} alt={p.caption} draggable={false} className="h-full w-full object-cover select-none" />
              ) : (
                <div className="h-full w-full grid place-items-center border-2 border-dashed border-black/10 rounded-lg text-[20px] text-black/20">
                  +
                </div>
              )}
            </div>
            <figcaption className="absolute inset-x-1 bottom-1 truncate text-center font-mono text-[9.5px] text-muted">
              {p.caption}
            </figcaption>
          </motion.figure>
        );
      })}

      {/* In stack mode the whole pile is one button that shows the next photo. */}
      {stacked && n > 1 && (
        <>
          <button
            type="button"
            onClick={next}
            aria-label={`Photo ${top + 1} of ${n}: ${photos[top].caption}. Show next photo`}
            className="absolute pointer-events-auto rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            style={{ left: stackX, top: stackY, width: cardW, height: cardH, zIndex: STACK_VISIBLE + n + 1 }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.5 }}
            className="absolute whitespace-nowrap text-center font-mono text-[10px] text-muted"
            style={{ left: stackX, top: stackY + cardH + 12, width: cardW }}
            aria-hidden
          >
            {top + 1}/{n} · next →
          </motion.p>
        </>
      )}
    </div>
  );
};
