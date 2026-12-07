import type { StyleKey } from '../data';

/** Miniature preview of a design family, used in the style picker. */
export function FamilySwatch({ family, size = 22 }: { family: StyleKey; size?: number }) {
  return (
    <span
      className={`ml-swatch ml-swatch-${family}`}
      aria-hidden
      style={{ '--sw': `${size}px` } as React.CSSProperties}
    />
  );
}
