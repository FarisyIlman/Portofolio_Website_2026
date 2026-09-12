'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROJECTS_DATA } from '@/data/portfolioData';
import { Project } from '@/types';
import { ExternalLink, Search, FolderKanban } from 'lucide-react';

const SECTIONS = ['All', 'Web Development', 'Machine Learning', 'Security', 'IoT / Embedded'] as const;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const matchesTag = selectedTag === 'All' || project.category === selectedTag;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesTag && matchesSearch;
  });

  return (
    <section
      id="projects"
      className="relative min-h-dvh py-24 px-6 md:px-12 border-t overflow-hidden"
      style={{ backgroundColor: 'var(--color-slate-matte)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full blur-[150px] pointer-events-none"
        style={{ backgroundColor: 'rgba(194, 112, 61, 0.06)' }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header + search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2
              className="font-display text-3xl md:text-5xl font-bold tracking-tight"
              style={{ color: 'var(--color-signal-white)' }}
            >
              Projects
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: 'var(--color-signal-muted)' }}
            />
            <input
              id="project-search"
              name="project-search"
              type="text"
              autoComplete="off"
              placeholder="Search stack, feature, title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="font-technical w-full pl-11 pr-4 py-3 text-sm rounded-xl border focus:outline-none focus-visible:ring-2 transition-all"
              style={{
                backgroundColor: 'var(--color-cyber-dark)',
                borderColor: 'rgba(255,255,255,0.1)',
                color: 'var(--color-signal-white)',
                outlineColor: 'var(--color-trace-copper)',
              }}
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2 mb-12 border-b pb-6" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          {SECTIONS.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className="font-technical px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 border focus:outline-none focus-visible:ring-2"
                style={
                  isActive
                    ? {
                        backgroundColor: 'rgba(194, 112, 61, 0.1)',
                        color: 'var(--color-trace-copper)',
                        borderColor: 'rgba(194, 112, 61, 0.2)',
                        outlineColor: 'var(--color-trace-copper)',
                      }
                    : {
                        backgroundColor: 'transparent',
                        color: 'var(--color-signal-muted)',
                        borderColor: 'transparent',
                        outlineColor: 'var(--color-trace-copper)',
                      }
                }
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Project cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project) => {
              const targetUrl = project.liveUrl || project.githubUrl;

              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.95 }}
                  transition={{ duration: prefersReducedMotion ? 0.15 : 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="panel-flat rounded-2xl flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
                >
                  <div className="p-8 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span
                          className="font-technical text-[10px] font-bold tracking-wide px-2.5 py-1 rounded border"
                          style={{
                            color: 'var(--color-trace-copper)',
                            backgroundColor: 'rgba(194, 112, 61, 0.06)',
                            borderColor: 'rgba(194, 112, 61, 0.15)',
                          }}
                        >
                          {project.category}
                        </span>
                        <FolderKanban className="w-4 h-4" style={{ color: 'var(--color-signal-muted)' }} />
                      </div>

                      <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--color-signal-white)' }}>
                        {targetUrl ? (
                          <a
                            href={targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-visible:outline-none focus-visible:ring-2 rounded"
                            style={{ outlineColor: 'var(--color-trace-copper)' }}
                          >
                            {/* Stretched link: covers the whole card so the card is clickable,
                                while Source/Live below remain separate real, focusable links
                                instead of nested interactive elements. */}
                            <span className="absolute inset-0 z-0" aria-hidden="true" />
                            {project.title}
                          </a>
                        ) : (
                          project.title
                        )}
                      </h3>

                      <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-signal-muted)' }}>
                        {project.shortDescription}
                      </p>

                      <div className="space-y-2 mb-6">
                        <h4
                          className="font-technical text-[10px] uppercase tracking-wider"
                          style={{ color: 'var(--color-signal-muted)' }}
                        >
                          Core features
                        </h4>
                        <ul
                          className="text-xs space-y-1.5 list-disc list-inside"
                          style={{ color: 'var(--color-signal-white)' }}
                        >
                          {project.features.map((feature, i) => (
                            <li key={i} className="line-clamp-1">
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-technical text-[10px] px-2 py-0.5 rounded border"
                            style={{
                              backgroundColor: 'var(--color-cyber-dark)',
                              borderColor: 'rgba(255,255,255,0.06)',
                              color: 'var(--color-signal-muted)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-technical text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer relative z-10 focus-visible:outline-none focus-visible:ring-2 rounded"
                            style={{ color: 'var(--color-signal-muted)', outlineColor: 'var(--color-trace-copper)' }}
                          >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                              <path d="M9 18c-4.51 2-5-2-7-2" />
                            </svg>
                            <span>Source</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-technical text-xs font-bold flex items-center gap-1.5 transition-colors ml-auto relative z-10 focus-visible:outline-none focus-visible:ring-2 rounded"
                            style={{ color: 'var(--color-trace-copper)', outlineColor: 'var(--color-trace-copper)' }}
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border border-dashed rounded-2xl"
            style={{ borderColor: 'rgba(255,255,255,0.05)' }}
          >
            <p className="font-technical text-sm" style={{ color: 'var(--color-signal-muted)' }}>
              No projects match that search.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}