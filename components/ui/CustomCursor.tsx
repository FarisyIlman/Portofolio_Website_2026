// components/ui/CustomCursor.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const auraConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const coreConfig = { damping: 50, stiffness: 800 };

  const cursorXSpringAura = useSpring(cursorX, auraConfig);
  const cursorYSpringAura = useSpring(cursorY, auraConfig);

  const cursorXSpringCore = useSpring(cursorX, coreConfig);
  const cursorYSpringCore = useSpring(cursorY, coreConfig);

  useEffect(() => {
    const hasMouse = window.matchMedia('(pointer: fine)').matches;
    if (!hasMouse) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer aura */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-50 mix-blend-screen hidden md:block"
        style={{
          x: cursorXSpringAura,
          y: cursorYSpringAura,
          borderColor: 'rgba(194, 112, 61, 0.3)',
          backgroundColor: 'rgba(194, 112, 61, 0.05)',
        }}
      />
      {/* Precision core */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-50 mix-blend-screen hidden md:block"
        style={{
          x: cursorXSpringCore,
          y: cursorYSpringCore,
          left: 12,
          top: 12,
          backgroundColor: 'var(--color-trace-copper)',
        }}
      />
    </>
  );
}