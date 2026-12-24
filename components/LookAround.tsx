'use client';

import type { ReactNode } from 'react';

/** Lets the landscape layers shift a little with the pointer, which gives the hills depth. */
export function LookAround({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={className}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const look = 0.5 - e.clientX / window.innerWidth;
        e.currentTarget.style.setProperty('--look', look.toFixed(3));
      }}
    >
      {children}
    </div>
  );
}
