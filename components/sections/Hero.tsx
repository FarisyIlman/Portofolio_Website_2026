// components/sections/Hero.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion, Variants, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ROLES = [
  'Software Systems',
  'Intelligent Systems',
  'Full-Stack Website',
  'Machine Learning Pipelines & Models',
  'Deep Learning Architectures',
  'Large Language Models Integrations',
  'IoT & Embedded Systems',
  'Data-Driven Insights & Analytics',
  'Next-Gen LLM & RAG Solutions'
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const prefersReducedMotion = useReducedMotion();

  // Typing Effect Engine for the Dynamic Tagline — skipped entirely for reduced-motion users.
  // The reduced-motion branch returns immediately without touching state (previously it called
  // setCurrentText synchronously inside the effect body, which is what the audit flagged).
  useEffect(() => {
    if (prefersReducedMotion) return;

    const fullText = ROLES[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTypingSpeed(2000); // Wait at full word
          setIsDeleting(true);
        } else {
          setTypingSpeed(70);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
          setTypingSpeed(500); // Pause before next word
        } else {
          setTypingSpeed(40);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed, prefersReducedMotion]);

  // Derived, not stored in state — reduced-motion users see the first role statically
  // without the effect above ever writing to currentText.
  const displayText = prefersReducedMotion ? ROLES[0] : currentText;

  // Single orchestrated entrance — staggered once on load, nothing scattered after.
  // Reduced-motion users get an instant fade instead of the y-slide/stagger sequence.
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: prefersReducedMotion ? 0 : 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: prefersReducedMotion ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden px-6 md:px-12 py-20"
      style={{ backgroundColor: 'var(--color-cyber-dark)' }}
    >
      {/* Single ambient glow vector — one accent, not competing colors */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.08)' }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto max-w-5xl relative z-10 flex flex-col items-center text-center"
      >
        {/* Master Identity Statement — solid type, one weight of emphasis via the accent color, no gradient fill */}
        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl md:text-8xl font-bold tracking-tight mb-6 select-none"
          style={{ color: 'var(--color-signal-white)' }}
        >
          Farisy <span style={{ color: 'var(--color-trace-copper)' }}>Ilman</span>
        </motion.h1>

        {/* Dynamic Interactive Typing Subtitle */}
        <motion.div
          variants={itemVariants}
          className="font-technical min-h-12 text-xl md:text-3xl font-medium mb-10 flex flex-wrap items-center justify-center gap-2 text-center px-4"
          style={{ color: 'var(--color-signal-muted)' }}
        >
          <span>I build</span>
          <span
            className="pr-1 min-w-[20px] border-r-2 animate-caret"
            style={{ color: 'var(--color-trace-copper)', borderColor: 'var(--color-trace-copper)' }}
          >
            {displayText}
          </span>
        </motion.div>

        {/* Short narrative summary */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: 'var(--color-signal-muted)' }}
        >
          Seventh-semester Informatics undergraduate building a foundation in software engineering
          while moving toward machine learning, deep learning, and LLM-based systems. Aiming to grow
          into MLOps and designing and deploying reliable, production-ready AI pipelines.
        </motion.p>

        {/* Action controls */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 text-sm font-bold rounded-full transition-all flex items-center gap-2 overflow-hidden"
            style={{
              color: 'var(--color-cyber-dark)',
              backgroundColor: 'var(--color-trace-copper)',
              boxShadow: '0 0 25px rgba(194, 112, 61, 0.25)'
            }}
          >
            <span>View Projects</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 text-sm font-bold rounded-full border transition-all hover:bg-white/5"
            style={{ color: 'var(--color-signal-white)', borderColor: 'rgba(255,255,255,0.15)' }}
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom transition into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(69,10,10,0.35), transparent)' }}
      />
    </section>
  );
}