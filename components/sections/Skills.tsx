'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SKILLS_DATA } from '@/data/portfolioData';
import { TabCategory } from '@/types';
import { Server, Brain, Layers, Code, Shield, Grid, Cpu } from 'lucide-react';
import { getSkillIcon } from '@/data/skillIcons';

const CATEGORIES: { name: TabCategory; icon: React.ReactNode }[] = [
  { name: 'All', icon: <Grid className="w-4 h-4" /> },
  { name: 'Languages', icon: <Code className="w-4 h-4" /> },
  { name: 'Frontend', icon: <Layers className="w-4 h-4" /> },
  { name: 'Backend', icon: <Server className="w-4 h-4" /> },
  { name: 'Machine Learning', icon: <Brain className="w-4 h-4" /> },
  { name: 'DevOps', icon: <Shield className="w-4 h-4" /> },
  { name: 'IoT & Hardware', icon: <Cpu className="w-4 h-4" /> },
];

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabCategory>('All');

  const filteredSkills =
    activeTab === 'All' ? SKILLS_DATA : SKILLS_DATA.filter((skill) => skill.category === activeTab);

  return (
    <section
      id="skills"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.06)' }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="mb-14 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
            Tech Stack
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14 max-w-4xl mx-auto">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => setActiveTab(cat.name)}
                className="font-technical flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-300"
                style={
                  isActive
                    ? {
                        backgroundColor: 'rgba(194,112,61,0.1)',
                        color: 'var(--color-trace-copper)',
                        borderColor: 'rgba(194,112,61,0.3)',
                        boxShadow: '0 0 20px rgba(194,112,61,0.12)',
                      }
                    : { backgroundColor: 'rgba(15,23,42,0.4)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-muted)' }
                }
              >
                {cat.icon}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 justify-center">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const SkillLogo = getSkillIcon(skill.name);

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.85 }}
                  transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="panel-flat p-4 rounded-2xl flex flex-col items-center justify-center text-center group transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 mb-3 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                    style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.05)' }}
                  >
                    <SkillLogo className="w-6 h-6 transition-colors duration-300" style={{ color: 'var(--color-trace-copper)' }} />
                  </div>

                  <h3
                    className="font-bold transition-colors text-xs mb-1 truncate max-w-full"
                    style={{ color: 'var(--color-signal-white)' }}
                  >
                    {skill.name}
                  </h3>

                  <span className="font-technical text-[10px] capitalize" style={{ color: 'var(--color-signal-muted)' }}>
                    {skill.level ?? 'Intermediate'}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}