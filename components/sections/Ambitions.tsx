'use client';

import React from 'react';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import { Sparkles, ArrowRight, Target } from 'lucide-react';
import { FUTURE_AMBITIONS } from '@/data/portfolioData';

export function Ambitions() {
  const prefersReducedMotion = useReducedMotion();

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 25 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.2 : 0.8,
        delay: prefersReducedMotion ? 0 : i * 0.15,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="ambitions"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[160px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.05)' }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="mb-20 text-center md:text-left">
          <h2
            className="font-display text-3xl md:text-5xl font-bold tracking-tight"
            style={{ color: 'var(--color-signal-white)' }}
          >
            Future Horizons
          </h2>
          <p className="text-sm max-w-md mt-4 leading-relaxed" style={{ color: 'var(--color-signal-muted)' }}>
            Strategic outline of professional goals, academic milestones, and engineering targets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FUTURE_AMBITIONS.map((ambition, index) => (
            <motion.div
              key={ambition.id || index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="panel-flat p-8 rounded-3xl relative overflow-hidden group transition-all duration-300 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span
                    className="font-technical text-[10px] font-bold tracking-wide px-2.5 py-1 rounded border"
                    style={{
                      color: 'var(--color-trace-copper)',
                      backgroundColor: 'rgba(194, 112, 61, 0.08)',
                      borderColor: 'rgba(194, 112, 61, 0.2)',
                    }}
                  >
                    {ambition.timeline}
                  </span>
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--color-signal-muted)' }} />
                </div>

                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--color-signal-white)' }}>
                  {ambition.title}
                </h3>

                {ambition.description && (
                  <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--color-signal-muted)' }}>
                    {ambition.description}
                  </p>
                )}

                {Array.isArray(ambition.goals) && ambition.goals.length > 0 && (
                  <ul className="space-y-1.5 mb-4">
                    {ambition.goals.map((goal: string, gIdx: number) => (
                      <li key={gIdx} className="text-xs flex items-start gap-2" style={{ color: 'var(--color-signal-white)' }}>
                        <Target className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--color-trace-copper)' }} />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6">
                <div className="w-full h-[1px] rounded-full overflow-hidden relative mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1/4 group-hover:w-full transition-all duration-1000 ease-out"
                    style={{ backgroundColor: 'var(--color-trace-copper)' }}
                  />
                </div>
                <div className="font-technical text-xs flex items-center justify-between" style={{ color: 'var(--color-signal-muted)' }}>
                  <span>Status: Planned</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
                    style={{ color: 'var(--color-trace-copper)' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}