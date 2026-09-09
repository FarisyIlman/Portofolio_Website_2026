// components/sections/Work.tsx
'use client';

import React from 'react';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import { Calendar, CheckCircle2, Code2, ExternalLink } from 'lucide-react';

const WORK_EXPERIENCES = [
  {
    role: 'Full-Stack Web & Systems Developer Intern',
    company: 'PT Dirgantara Indonesia (PTDI)',
    period: '2025 — Present',
    location: 'Bandung, Indonesia',
    type: 'Professional Internship',
    description:
      'Engineering administrative archive systems, dynamic data management portals, and internal backend tools using Laravel and Filament PHP.',
    stack: ['Laravel', 'Filament PHP', 'MySQL', 'PDF.js', 'Tailwind CSS', 'Git'],
    highlights: [
      'Built and extended the GCG (Good Corporate Governance) module, including a centralized configuration registry, PDF.js-based in-browser document viewer, and admin upload workflows.',
      'Built custom Filament PHP admin resources, form fields, and relation managers for internal data structures.',
      'Implemented robust backend logic, handled type-safe enum mappings, and resolved framework runtime errors.',
      'Optimized database queries and structured RESTful endpoints for efficient administrative workflows.',
    ],
    links: [
      { label: 'WBS Portal', url: 'https://wbs.indonesian-aerospace.com/' },
      { label: 'PTDI Website', url: 'https://www.indonesian-aerospace.com/en/' },
    ],
  },
];

export function Work() {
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
      id="work"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-slate-matte)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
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
            Work Experience
          </h2>
        </motion.div>

        <div className="space-y-8">
          {WORK_EXPERIENCES.map((job) => (
            <motion.div
              key={job.role}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              className="panel-flat p-6 md:p-8 rounded-2xl transition-all duration-300 relative group overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b pb-6" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="font-technical text-[10px] font-bold tracking-wide px-2.5 py-0.5 rounded border"
                      style={{
                        color: 'var(--color-trace-copper)',
                        backgroundColor: 'rgba(194,112,61,0.08)',
                        borderColor: 'rgba(194,112,61,0.2)',
                      }}
                    >
                      {job.type}
                    </span>
                    <span className="font-technical text-xs" style={{ color: 'var(--color-signal-muted)' }}>
                      • {job.location}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold" style={{ color: 'var(--color-signal-white)' }}>
                    {job.role}
                  </h3>
                  <p className="font-technical text-sm font-medium mt-1" style={{ color: 'var(--color-signal-muted)' }}>
                    {job.company}
                  </p>
                </div>

                <div
                  className="font-technical flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border self-start md:self-auto"
                  style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-white)' }}
                >
                  <Calendar className="w-3.5 h-3.5" style={{ color: 'var(--color-trace-copper)' }} />
                  <span>{job.period}</span>
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-signal-muted)' }}>
                {job.description}
              </p>

              <div className="space-y-3 mb-6">
                <h4
                  className="font-technical text-[10px] uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--color-signal-muted)' }}
                >
                  <Code2 className="w-3.5 h-3.5" style={{ color: 'var(--color-trace-copper)' }} /> Key deliverables
                </h4>
                <ul className="space-y-2">
                  {job.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs" style={{ color: 'var(--color-signal-muted)' }}>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-trace-copper)' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t mb-6" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-technical text-[10px] px-2.5 py-1 rounded-md border"
                    style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.08)', color: 'var(--color-signal-white)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {job.links && job.links.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  {job.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-technical flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors"
                      style={{
                        color: 'var(--color-trace-copper)',
                        backgroundColor: 'rgba(194,112,61,0.05)',
                        borderColor: 'rgba(194,112,61,0.2)',
                      }}
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}