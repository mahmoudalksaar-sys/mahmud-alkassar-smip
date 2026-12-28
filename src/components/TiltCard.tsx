import { useRef, useState, useCallback, type ReactNode, type MouseEvent } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Kept for backwards compatibility; 3D perspective tilt is intentionally replaced by zero-flicker 2D GPU elevation */
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Zero-flicker luxury interactive card:
 * - Static outer hit-target wrapper NEVER moves or rotates, eliminating border mouseenter/mouseleave oscillation.
 * - Inner visual card performs pure 2D GPU elevation + cursor-tracking specular sheen via CSS variables
 *   (zero preserve-3d, zero negative-Z clipping, zero backdrop-filter conflict, zero React re-renders on mousemove).
 */
export function TiltCard({
  children,
  className = '',
  onClick,
}: TiltCardProps) {
  const hitRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const isTouchRef = useRef<boolean | null>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = useCallback(() => {
    if (isTouchRef.current === null) {
      isTouchRef.current = window.matchMedia('(pointer: coarse)').matches;
    }
    if (isTouchRef.current) return;
    setHovered(true);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (isTouchRef.current || !hitRef.current || !innerRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const hitEl = hitRef.current;
      const innerEl = innerRef.current;
      if (!hitEl || !innerEl) return;

      const rect = hitEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const px = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
      const py = Math.max(0, Math.min(100, Math.round(((clientY - rect.top) / rect.height) * 100)));
      innerEl.style.setProperty('--sheen-x', `${px}%`);
      innerEl.style.setProperty('--sheen-y', `${py}%`);
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHovered(false);
  }, []);

  return (
    <div
      ref={hitRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-full"
    >
      <div
        ref={innerRef}
        data-hovered={hovered ? 'true' : 'false'}
        className={`luxury-card-surface relative h-full overflow-hidden ${className}`}
      >
        <div
          aria-hidden="true"
          className="luxury-card-sheen pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        />
        <div className="relative z-20 h-full">{children}</div>
      </div>
    </div>
  );
}
