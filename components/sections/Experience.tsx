'use client';

import React, { useRef } from 'react';
import { motion, Variants, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { TIMELINE_DATA } from '@/data/portfolioData';

// Scroll-linked line + traveling marker, isolated in its own component so the
// useScroll/useSpring/useTransform subscription is only created when this
// component actually mounts. The parent conditionally renders this vs. a static
// line based on prefersReducedMotion, which — unlike an if-check inside a single
// component — genuinely avoids creating the scroll listener/spring at all for
// reduced-motion users (Rules of Hooks means you can't conditionally skip a hook
// call inside one component, but you *can* conditionally mount a whole component).
function ScrollLinkedTimelineIndicator({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 60%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const starTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <>
      <motion.div
        style={{ height: lineScaleY, backgroundColor: 'var(--color-trace-copper)' }}
        className="absolute left-4 md:left-1/2 top-0 w-[2px] -translate-x-1/2 origin-top z-10 shadow-[0_0_12px_rgba(194,112,61,0.6)]"
      />
      <motion.div
        style={{ top: starTop }}
        className="absolute left-4 md:left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 transition-transform duration-75"
      >
        <div
          className="absolute left-1/2 bottom-1/2 w-[2px] h-20 -translate-x-1/2"
          style={{ background: 'linear-gradient(to top, var(--color-trace-copper), transparent)' }}
        />
        <div
          className="relative w-7 h-7 rounded-full border flex items-center justify-center"
          style={{
            backgroundColor: 'var(--color-cyber-dark)',
            borderColor: 'var(--color-trace-copper)',
            boxShadow: '0 0 18px rgba(194,112,61,0.6)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" style={{ color: 'var(--color-trace-copper)' }} />
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ backgroundColor: 'rgba(194,112,61,0.25)' }}
          />
        </div>
      </motion.div>
    </>
  );
}

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const experiences = TIMELINE_DATA.filter((item) => item.type !== 'education');

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="experience"
      className="relative min-h-dvh py-24 px-4 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.05)' }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
            Track Record
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative space-y-16">
          {/* Base timeline line — always present, static */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
          />

          {/* Scroll-linked glow + traveling marker: only mounted (and only subscribes
              to scroll) when the user hasn't requested reduced motion. Reduced-motion
              users get a plain fully-lit line instead — no scroll listener at all. */}
          {prefersReducedMotion ? (
            <div
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
              style={{ backgroundColor: 'var(--color-trace-copper)' }}
            />
          ) : (
            <ScrollLinkedTimelineIndicator containerRef={containerRef} />
          )}

          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="relative pl-10 md:pl-0"
            >
              <div
                className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 w-8 h-8 rounded-full border flex items-center justify-center z-20"
                style={{
                  backgroundColor: 'var(--color-cyber-dark)',
                  borderColor: 'rgba(194,112,61,0.4)',
                  color: 'var(--color-trace-copper)',
                }}
              >
                <Briefcase className="w-3.5 h-3.5" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-stretch">
                <div className="panel-flat p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-technical text-[10px] font-bold tracking-wide px-2.5 py-0.5 rounded border capitalize"
                        style={{
                          color: 'var(--color-trace-copper)',
                          backgroundColor: 'rgba(194,112,61,0.08)',
                          borderColor: 'rgba(194,112,61,0.2)',
                        }}
                      >
                        {exp.type}
                      </span>
                      <span className="font-technical text-[10px]" style={{ color: 'var(--color-signal-muted)' }}>
                        ID: {exp.id}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: 'var(--color-signal-white)' }}>
                      {exp.title}
                    </h3>

                    <p className="font-technical text-xs" style={{ color: 'var(--color-signal-muted)' }}>
                      {exp.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                    <div
                      className="font-technical inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border"
                      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-white)' }}
                    >
                      <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--color-trace-copper)' }} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                <div className="panel-flat p-6 rounded-2xl transition-all duration-300 flex flex-col justify-center">
                  <h4 className="font-technical text-[10px] uppercase tracking-wider mb-3" style={{ color: 'var(--color-signal-muted)' }}>
                    Key outcomes
                  </h4>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm leading-relaxed" style={{ color: 'var(--color-signal-white)' }}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-trace-copper)' }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}