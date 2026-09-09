'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Brain, Cpu, ShieldCheck, Code2, Rocket } from 'lucide-react';

type StrategicFocusArea =
  | 'AI & LLM Architecture'
  | 'MLOps Infrastructure'
  | 'Enterprise Systems'
  | 'Security & SIEM'
  | 'Venture & Innovation';

interface StrategicPillar {
  title: string;
  category: StrategicFocusArea;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    title: 'Advanced LLM & Hybrid RAG Architectures',
    category: 'AI & LLM Architecture',
    description:
      'Developing high-precision retrieval systems and natural language backends combining sparse (BM25) and dense (BGE-M3) vector representations.',
    icon: <Brain className="w-5 h-5" style={{ color: 'var(--color-trace-copper)' }} />,
    tag: 'Research & Core AI',
  },
  {
    title: 'MLOps & Automated Inference Pipelines',
    category: 'MLOps Infrastructure',
    description:
      'Designing production-ready ML deployment workflows, model versioning, automated evaluation loops, and low-latency API wrappers.',
    icon: <Cpu className="w-5 h-5" style={{ color: 'var(--color-trace-copper)' }} />,
    tag: 'Systems & Infra',
  },
  {
    title: 'Robust Enterprise Web Solutions',
    category: 'Enterprise Systems',
    description:
      'Architecting maintainable full-stack systems with Laravel, Filament, and Next.js, emphasizing clean code and modular configuration registries.',
    icon: <Code2 className="w-5 h-5" style={{ color: 'var(--color-trace-copper)' }} />,
    tag: 'Full-Stack Eng',
  },
  {
    title: 'SIEM Integration & Active Threat Detection',
    category: 'Security & SIEM',
    description:
      'Integrating custom SIEM detection rules, automated response pipelines, and webhook alerting mechanisms to secure live environments.',
    icon: <ShieldCheck className="w-5 h-5" style={{ color: 'var(--color-trace-copper)' }} />,
    tag: 'Sec & DevOps',
  },
  {
    title: 'AI Product Engineering & Innovation',
    category: 'Venture & Innovation',
    description:
      'Translating complex machine learning techniques into scalable commercial products and domain-specific intelligent automated solutions.',
    icon: <Rocket className="w-5 h-5" style={{ color: 'var(--color-trace-copper)' }} />,
    tag: 'Future Ventures',
  },
];

export function Vision() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="vision"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      {/* Single ambient accent, not two competing colors */}
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full blur-[140px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.07)' }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Section header — no eyebrow label */}
        <div className="mb-16 text-center">
          <h2
            className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ color: 'var(--color-signal-white)' }}
          >
            Technical Vision & Core Pillars
          </h2>
          <p
            className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
            style={{ color: 'var(--color-signal-muted)' }}
          >
            The architectural foundations and technical domains driving my engineering methodology —
            bridging data science, web development, and secure system operations.
          </p>
        </div>

        {/* Pillars grid — five genuinely distinct focus areas, so numbering the sequence is warranted */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-16">
          {STRATEGIC_PILLARS.map((pillar, index) => {
            const colSpanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.4, delay: prefersReducedMotion ? 0 : index * 0.1 }}
                className={`${colSpanClass} panel-flat p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center mb-6 transition-colors"
                    style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)' }}
                  >
                    {pillar.icon}
                  </div>
                  <h3
                    className="text-lg font-bold mb-3 transition-colors"
                    style={{ color: 'var(--color-signal-white)' }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-signal-muted)' }}>
                    {pillar.description}
                  </p>
                </div>

                <div
                  className="font-technical mt-6 pt-4 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-muted)' }}
                >
                  <span>Pillar 0{index + 1}</span>
                  <span
                    className="px-2 py-0.5 rounded border text-[10px] font-semibold"
                    style={{
                      color: 'var(--color-trace-copper)',
                      backgroundColor: 'rgba(194, 112, 61, 0.1)',
                      borderColor: 'rgba(194, 112, 61, 0.2)',
                    }}
                  >
                    {pillar.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering philosophy banner — solid panel, one accent, no gradient wash */}
        <motion.div
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.6 }}
          className="glass-premium p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div
              className="p-3 rounded-xl font-bold shrink-0"
              style={{
                backgroundColor: 'var(--color-trace-copper)',
                color: 'var(--color-cyber-dark)',
                boxShadow: '0 0 20px rgba(194, 112, 61, 0.3)',
              }}
            >
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg" style={{ color: 'var(--color-signal-white)' }}>
                Engineering Philosophy
              </h4>
              <p className="text-sm mt-0.5" style={{ color: 'var(--color-signal-muted)' }}>
                Building real, usable systems that bridge analytical models with production-grade
                backend stability and security.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}