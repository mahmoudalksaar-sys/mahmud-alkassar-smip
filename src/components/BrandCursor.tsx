import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'interactive' | 'text' | 'labeled';

export function BrandCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  // Track previous state in refs so mousemove triggers ZERO redundant React re-renders
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');
  const labelRef = useRef('');
  const lastTargetRef = useRef<EventTarget | null>(null);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  // Silky luxury inertia for the trailing emerald-gold ring (pure GPU transform)
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.45 });

  // Soft slower ambient glow aura trailing behind the ring
  const auraX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.7 });
  const auraY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.7 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 768;
    if (!isFinePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('has-luxury-cursor');

    const updateMode = (nextMode: CursorMode, nextLabel: string) => {
      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      if (labelRef.current !== nextLabel) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      if (e.target === lastTargetRef.current) return;
      lastTargetRef.current = e.target;

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labeledEl = target.closest<HTMLElement>('[data-cursor-label]');
      if (labeledEl?.dataset.cursorLabel) {
        updateMode('labeled', labeledEl.dataset.cursorLabel);
        return;
      }

      if (target.closest('input[type="text"], input[type="email"], textarea, select')) {
        updateMode('text', '');
        return;
      }

      const isHit = Boolean(
        target.closest('a, button, input[type="range"], [role="button"], .cursor-pointer'),
      );
      updateMode(isHit ? 'interactive' : 'default', '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      visibleRef.current = false;
      lastTargetRef.current = null;
      setVisible(false);
    };
    const onEnter = () => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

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

  // Pure GPU scale animation on a fixed 64px circle (zero layout width/height thrashing, zero backdrop-blur readback)
  const baseRingScale = isLabeled ? 1 : isInteractive ? 0.72 : isText ? 0.36 : 0.48;
  const ringScale = pressed ? baseRingScale * 0.86 : baseRingScale;

  return (
    <>
      {/* Soft Ambient Emerald-Gold Spotlight Trailing Cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9990] hidden h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(223,185,99,0.1)_0%,rgba(27,196,142,0.04)_44%,transparent_72%)] will-change-transform md:block"
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Precision Trailing Gold-Emerald Ring (GPU transform only, no backdrop-filter readback) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9991] hidden h-16 w-16 rounded-full border-[1.5px] will-change-transform md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: ringScale,
          borderColor: isLabeled
            ? 'rgba(244, 220, 150, 0.92)'
            : isInteractive
              ? 'rgba(40, 212, 158, 0.9)'
              : 'rgba(223, 185, 99, 0.65)',
          backgroundColor: isLabeled
            ? 'rgba(5, 29, 21, 0.92)'
            : isInteractive
              ? 'rgba(27, 196, 142, 0.14)'
              : 'rgba(223, 185, 99, 0.04)',
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Crisp Unscaled Label Centered Inside Ring When Hovering Products/Slider */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9992] hidden h-16 w-16 items-center justify-center will-change-transform md:flex"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isLabeled ? 1 : 0,
          scale: isLabeled ? (pressed ? 0.9 : 1) : 0.78,
        }}
        transition={{ duration: 0.14 }}
      >
        <span className="font-ui text-[10px] font-bold text-[#F4DC96]">{label}</span>
      </motion.div>

      {/* Center Brushed-Gold Diamond Core (Zero-Latency Precision Pointer, GPU Transform Only) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9993] hidden h-[7px] w-[7px] rounded-[1.5px] will-change-transform md:block"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isLabeled ? 0 : 1,
          scaleX: isText ? 0.3 : pressed ? 0.72 : isInteractive ? 1.25 : 1,
          scaleY: isText ? 2.6 : pressed ? 0.72 : isInteractive ? 1.25 : 1,
          rotate: isText ? 0 : 45,
          backgroundColor: isInteractive ? '#28D49E' : '#F4DC96',
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
