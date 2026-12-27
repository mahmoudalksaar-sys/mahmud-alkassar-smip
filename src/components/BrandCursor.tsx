import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'interactive' | 'text' | 'labeled';

export function BrandCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  // Silky luxury inertia for the trailing emerald-gold ring
  const ringX = useSpring(mouseX, { stiffness: 250, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 250, damping: 26, mass: 0.45 });

  // Soft slower ambient glow aura trailing behind the ring
  const auraX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.7 });
  const auraY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.7 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 768;
    if (!isFinePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('has-luxury-cursor');

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest<HTMLElement>('[data-cursor-label]');
      if (labeledEl?.dataset.cursorLabel) {
        setMode('labeled');
        setLabel(labeledEl.dataset.cursorLabel);
        return;
      }

      if (target.closest('input[type="text"], input[type="email"], textarea, select')) {
        setMode('text');
        setLabel('');
        return;
      }

      const isHit = Boolean(
        target.closest('a, button, input[type="range"], [role="button"], .cursor-pointer'),
      );
      setMode(isHit ? 'interactive' : 'default');
      setLabel('');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-luxury-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isLabeled = mode === 'labeled' && label.length > 0;
  const isInteractive = mode === 'interactive';
  const isText = mode === 'text';

  const ringSize = isLabeled ? 66 : isInteractive ? 46 : isText ? 22 : 30;

  return (
    <>
      {/* Soft Ambient Emerald-Gold Spotlight Trailing Cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[88] hidden h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(223,185,99,0.11)_0%,rgba(27,196,142,0.05)_42%,transparent_72%)] md:block"
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Precision Trailing Frosted Gold-Emerald Ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden items-center justify-center rounded-full border backdrop-blur-[2px] md:flex"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.84 : 1,
          borderColor: isLabeled
            ? 'rgba(244, 220, 150, 0.92)'
            : isInteractive
              ? 'rgba(40, 212, 158, 0.9)'
              : 'rgba(223, 185, 99, 0.62)',
          backgroundColor: isLabeled
            ? 'rgba(5, 29, 21, 0.82)'
            : isInteractive
              ? 'rgba(27, 196, 142, 0.14)'
              : 'rgba(223, 185, 99, 0.04)',
          boxShadow: isInteractive || isLabeled
            ? '0 0 24px rgba(223, 185, 99, 0.28), inset 0 0 12px rgba(27, 196, 142, 0.18)'
            : '0 0 10px rgba(223, 185, 99, 0.12)',
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        {isLabeled && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-ui text-[10px] font-bold text-[#F4DC96]"
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* Center Brushed-Gold Diamond Core (Zero-Latency Precision Pointer) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden md:block"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isLabeled ? 0 : 1,
          scale: pressed ? 0.7 : isInteractive ? 1.25 : 1,
          rotate: isText ? 0 : 45,
          width: isText ? 2 : 7,
          height: isText ? 20 : 7,
          borderRadius: isText ? 2 : 1.5,
          backgroundColor: isInteractive ? '#28D49E' : '#F4DC96',
          boxShadow: isInteractive
            ? '0 0 12px rgba(40, 212, 158, 0.95)'
            : '0 0 10px rgba(244, 220, 150, 0.85)',
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
