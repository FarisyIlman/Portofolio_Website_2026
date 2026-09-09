// components/sections/Education.tsx
'use client';

import React from 'react';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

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
      id="education"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.05)' }}
      />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
            Education
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
          className="panel-flat p-8 md:p-12 rounded-3xl transition-all duration-500 relative group"
        >
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-bl-full blur-xl pointer-events-none transition-all duration-500"
            style={{ backgroundColor: 'rgba(194,112,61,0.05)' }}
          />

          <div className="flex flex-col md:flex-row items-start gap-6 justify-between border-b pb-8 mb-8" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
            <div className="flex items-center gap-4">
              <div
                className="p-4 rounded-2xl border"
                style={{
                  backgroundColor: 'rgba(194,112,61,0.1)',
                  color: 'var(--color-trace-copper)',
                  borderColor: 'rgba(194,112,61,0.2)',
                  boxShadow: '0 0 15px rgba(194,112,61,0.08)',
                }}
              >
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
                  Bachelor of Informatics
                </h3>
                <p className="font-technical text-sm mt-1" style={{ color: 'var(--color-trace-copper)' }}>
                  Institut Teknologi Nasional (ITENAS)
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 font-technical text-xs" style={{ color: 'var(--color-signal-muted)' }}>
              <span
                className="flex items-center gap-1.5 px-3 py-1 rounded-full border"
                style={{ backgroundColor: 'rgba(194,112,61,0.05)', color: 'var(--color-trace-copper)', borderColor: 'rgba(194,112,61,0.15)' }}
              >
                <Calendar className="w-3.5 h-3.5" /> 2023 — Present
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1">
                <MapPin className="w-3.5 h-3.5" /> Bandung, Indonesia
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 space-y-4">
              <h4 className="font-technical text-xs uppercase tracking-widest" style={{ color: 'var(--color-trace-copper)' }}>
                Academic focus
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-signal-muted)' }}>
                Currently in my{' '}
                <strong className="font-medium" style={{ color: 'var(--color-signal-white)' }}>
                  7th semester
                </strong>
                , working on an undergraduate thesis that benchmarks classical and deep learning methods —
                Logistic Regression, Random Forest, XGBoost/LightGBM, TabNet, and FT-Transformer — on tabular data.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-signal-muted)' }}>
                Applying that theoretical foundation to hands-on work: production Laravel systems, deep learning
                coursework, and a Wazuh-based security lab covering detection rules and alert automation.
              </p>
            </div>

            <div className="md:col-span-5 p-6 rounded-2xl border space-y-4" style={{ backgroundColor: 'rgba(2,6,23,0.5)', borderColor: 'rgba(255,255,255,0.05)' }}>
              <h4
                className="font-technical text-xs uppercase tracking-widest flex items-center gap-2"
                style={{ color: 'var(--color-signal-muted)' }}
              >
                <Award className="w-4 h-4" style={{ color: 'var(--color-trace-copper)' }} /> Milestone tracking
              </h4>
              <ul className="font-technical space-y-3 text-xs">
                <li className="flex items-center justify-between">
                  <span style={{ color: 'var(--color-signal-muted)' }}>Current status:</span>
                  <span
                    className="font-bold px-2 py-0.5 rounded border"
                    style={{ color: 'var(--color-trace-copper)', backgroundColor: 'rgba(194,112,61,0.08)', borderColor: 'rgba(194,112,61,0.2)' }}
                  >
                    Active enrollment
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span style={{ color: 'var(--color-signal-muted)' }}>Specialization:</span>
                  <span style={{ color: 'var(--color-signal-white)' }}>Machine Learning & Deep Learning</span>
                </li>
                <li className="flex items-center justify-between">
                  <span style={{ color: 'var(--color-signal-muted)' }}>Core lab work:</span>
                  <span style={{ color: 'var(--color-signal-white)' }}>ML Benchmarking &amp; Wazuh SIEM</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}