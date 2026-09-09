// components/sections/About.tsx
'use client';

import React from 'react';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import { GraduationCap, Target, Terminal, Users } from 'lucide-react';

const INFO_CARDS = [
  {
    icon: GraduationCap,
    label: 'Education',
    title: 'Informatics Major',
    detail: 'Institut Teknologi Nasional (ITENAS)',
    tag: '7th Semester',
  },
  {
    icon: Terminal,
    label: 'Currently',
    title: 'Bachelor Thesis',
    detail:
      'Optimization of an Indonesian Hybrid Retrieval-Augmented Generation System, based on BM25 and BGE-M3, evaluated with RAGAS framework metrics.',
  },
  {
    icon: Users,
    label: 'Organizational Leadership',
    title: 'Secretary General, BPA HMIF',
    detail:
      'Leading documentation and workflow across HMIF ITENAS activities, from proposal to financial management.',
  },
  {
    icon: Target,
    label: 'Future Direction',
    title: "Master's Degree & MLOps",
    detail:
      'Pursuing graduate study, specializing in deploying LLM and deep learning systems as reliable, production-grade pipelines.',
  },
];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.2 : 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-slate-matte)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      {/* Ambient background — same single accent family used across the page */}
      <div
        className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full blur-[120px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.06)' }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section heading — no eyebrow label, the heading carries itself */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUpVariants}
          className="mb-16"
        >
          <h2
            className="font-display text-3xl md:text-5xl font-bold tracking-tight"
            style={{ color: 'var(--color-signal-white)' }}
          >
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Column A: Narrative Biography */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUpVariants}
            className="lg:col-span-7 space-y-6 leading-relaxed text-base md:text-lg"
            style={{ color: 'var(--color-signal-muted)' }}
          >
            <p>
              Hello, I am{' '}
              <strong style={{ color: 'var(--color-signal-white)' }} className="font-medium">
                Farisy Ilman
              </strong>
              , an undergraduate Informatics student currently in my seventh semester at{' '}
              <strong style={{ color: 'var(--color-trace-copper)' }} className="font-medium">
                ITENAS
              </strong>
              . My journey into computer science is driven by a fascination with system architecture,
              software engineering practices, and more recently the mechanics behind machine learning
              and intelligent processing frameworks.
            </p>
            <p>
              I approach development through an architectural lens. My work spans building and
              maintaining production Laravel systems, like a Good Corporate Governance module with
              centralized configuration and document handling on PT Dirgantara Indonesia Company
              Website and on Whistleblowing system website.
            </p>
            <p>
              For my undergraduate thesis, I am conducting a benchmark optimization study on an
              Indonesian Hybrid RAG system combining sparse (BM25) and dense (BGE-M3) retrieval
              methods to evaluate system performance using RAGAS framework metrics. I&apos;ve also
              worked hands-on with security tooling, configuring detection pipelines and response
              automation in Wazuh.
            </p>
            <p>
              Long-term, I am working toward a{' '}
              <strong style={{ color: 'var(--color-signal-white)' }} className="font-medium">
                Master&apos;s degree
              </strong>{' '}
              and a specialization in{' '}
              <strong style={{ color: 'var(--color-signal-white)' }} className="font-medium">
                MLOps
              </strong>
              , bridging the gap between experimental ML models and reliable, deployed systems, so
              that intelligent software can be shipped with the same rigor and stability as any
              production application.
            </p>
            <p>
              Beyond technical parameters, I am deeply committed to operational leadership. As
              Secretary General of BPA within HMIF ITENAS, I lead documentation and organizational
              workflows across student activities from proposal to financial management, because I
              believe engineering excellence is amplified when paired with transparent process and
              open communication across teams.
            </p>
          </motion.div>

          {/* Column B: Info cards — one accent throughout, differentiated by content, not color-coding */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.15 } },
            }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {INFO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  variants={fadeUpVariants}
                  className="panel-flat p-6 rounded-2xl relative group transition-colors duration-300"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="p-3 rounded-xl shrink-0"
                      style={{
                        backgroundColor: 'rgba(194, 112, 61, 0.1)',
                        color: 'var(--color-trace-copper)',
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4
                        className="font-technical text-xs uppercase tracking-wider mb-1"
                        style={{ color: 'var(--color-signal-muted)' }}
                      >
                        {card.label}
                      </h4>
                      <p className="font-bold text-sm" style={{ color: 'var(--color-signal-white)' }}>
                        {card.title}
                      </p>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-signal-muted)' }}>
                        {card.detail}
                      </p>
                      {card.tag && (
                        <span
                          className="font-technical inline-block mt-2 text-[10px] px-2 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'rgba(194, 112, 61, 0.08)',
                            color: 'var(--color-trace-copper)',
                            borderColor: 'rgba(194, 112, 61, 0.2)',
                          }}
                        >
                          {card.tag}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}