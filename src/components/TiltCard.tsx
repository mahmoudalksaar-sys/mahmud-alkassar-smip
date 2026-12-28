import { useRef, useState, useCallback, useEffect, type ReactNode, type MouseEvent } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Awwwards-grade Zero-Flicker 3D Tilt Card (Chromium Windows GPU-Safe):
 * 1. Outer hit-target wrapper stays 100% FLAT & STATIONARY — mouseenter/mousemove/mouseleave
 *    and getBoundingClientRect() run ONLY on this static box, eliminating edge oscillation forever.
 * 2. Outer wrapper uses `isolation: isolate` and inner card uses `transform-style: flat`
 *    (NEVER `preserve-3d` and NEVER paired with `backdrop-filter`), so Chromium renders a real
 *    3D perspective warp (`perspective(1000px) rotateX/Y`) on an isolated GPU quad without ever
 *    clipping or blacking out ancestor tiles (#main-content-sheet / Red Reishi card).
 * 3. Frame-rate-independent rAF lerp writes directly to DOM transform & CSS variables
 *    (zero React re-renders during mousemove; auto-stops at 0% CPU when settled).
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  onClick,
}: TiltCardProps) {
  const hitRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const isTouchRef = useRef<boolean | null>(null);
  const hoveredRef = useRef(false);
  const [hovered, setHovered] = useState(false);

  // Current & target physics state (degrees, px, scale, sheen %)
  const stateRef = useRef({
    rx: 0,
    ry: 0,
    ty: 0,
    sc: 1,
    sx: 50,
    sy: 50,
    targetRx: 0,
    targetRy: 0,
    targetTy: 0,
    targetSc: 1,
    targetSx: 50,
    targetSy: 50,
  });

  const stepAnimation = useCallback((now: number) => {
    const innerEl = innerRef.current;
    if (!innerEl) {
      rafRef.current = null;
      return;
    }

    const dt = lastTimeRef.current ? Math.min(32, now - lastTimeRef.current) : 16.67;
    lastTimeRef.current = now;

    // Frame-rate independent smooth exponential damping (feels identical on 60Hz/120Hz/144Hz)
    const factor = 1 - Math.exp(-0.0115 * dt);
    const s = stateRef.current;

    s.rx += (s.targetRx - s.rx) * factor;
    s.ry += (s.targetRy - s.ry) * factor;
    s.ty += (s.targetTy - s.ty) * factor;
    s.sc += (s.targetSc - s.sc) * factor;
    s.sx += (s.targetSx - s.sx) * factor;
    s.sy += (s.targetSy - s.sy) * factor;

    const settled =
      !hoveredRef.current &&
      Math.abs(s.rx) < 0.015 &&
      Math.abs(s.ry) < 0.015 &&
      Math.abs(s.ty) < 0.03 &&
      Math.abs(s.sc - 1) < 0.0005;

    if (settled) {
      s.rx = 0;
      s.ry = 0;
      s.ty = 0;
      s.sc = 1;
      innerEl.style.transform = '';
      rafRef.current = null;
      lastTimeRef.current = 0;
      return;
    }

    innerEl.style.transform = `perspective(1000px) translate3d(0, ${s.ty.toFixed(2)}px, 0) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) scale3d(${s.sc.toFixed(4)}, ${s.sc.toFixed(4)}, 1)`;
    innerEl.style.setProperty('--sheen-x', `${s.sx.toFixed(1)}%`);
    innerEl.style.setProperty('--sheen-y', `${s.sy.toFixed(1)}%`);

    rafRef.current = window.requestAnimationFrame(stepAnimation);
  }, []);

  const ensureLoopRunning = useCallback(() => {
    if (rafRef.current === null) {
      lastTimeRef.current = 0;
      rafRef.current = window.requestAnimationFrame(stepAnimation);
    }
  }, [stepAnimation]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (isTouchRef.current === null) {
      isTouchRef.current = window.matchMedia('(pointer: coarse)').matches;
    }
    if (isTouchRef.current) return;

    hoveredRef.current = true;
    setHovered(true);
    stateRef.current.targetTy = -5;
    stateRef.current.targetSc = 1.016;
    ensureLoopRunning();
  }, [ensureLoopRunning]);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (isTouchRef.current || !hitRef.current) return;

      const rect = hitRef.current.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      const s = stateRef.current;
      s.targetRx = (0.5 - ny) * (maxTilt * 2);
      s.targetRy = (nx - 0.5) * (maxTilt * 2);
      s.targetTy = -5;
      s.targetSc = 1.016;
      s.targetSx = nx * 100;
      s.targetSy = ny * 100;

      ensureLoopRunning();
    },
    [maxTilt, ensureLoopRunning],
  );

  const handleMouseLeave = useCallback(() => {
    hoveredRef.current = false;
    setHovered(false);

    const s = stateRef.current;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetTy = 0;
    s.targetSc = 1;
    s.targetSx = 50;
    s.targetSy = 50;

    ensureLoopRunning();
  }, [ensureLoopRunning]);

  return (
    <div
      ref={hitRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative h-full isolate ${hovered ? 'z-20' : 'z-0'}`}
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
        <div
          aria-hidden="true"
          className="luxury-card-border-spotlight pointer-events-none absolute inset-0 z-30 rounded-[inherit] transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        />
        <div className="relative z-20 h-full">{children}</div>
      </div>
    </div>
  );
}
