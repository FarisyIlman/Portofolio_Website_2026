// components/shared/Navbar.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const NAV_LINKS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Education', href: '#education', id: 'education' },
  { name: 'Work', href: '#work', id: 'work' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Vision', href: '#vision', id: 'vision' },
  { name: 'Ambitions', href: '#ambitions', id: 'ambitions' },
];

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Focus management for the mobile drawer:
  // - move focus into it on open (first link)
  // - Escape closes it and returns focus to the toggle button
  // - Tab is trapped inside the drawer while it's open (wraps from last to first
  //   focusable element and back), so keyboard focus can't escape into the page
  //   content sitting behind it
  // - clicking outside the drawer closes it
  useEffect(() => {
    if (!mobileMenuOpen) return;

    firstMobileLinkRef.current?.focus();

    const getFocusable = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
      );

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node) &&
        mobileToggleRef.current &&
        !mobileToggleRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -40% 0px' }
    );

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'education', 'work', 'experience', 'vision', 'ambitions'];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleDownloadCV = () => {
    const cvUrl = '/cv.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Farisy_Ilman_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.header
      initial={{ y: prefersReducedMotion ? 0 : -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={
        isScrolled
          ? {
              paddingTop: '1rem',
              paddingBottom: '1rem',
              backgroundColor: 'rgba(2,6,23,0.8)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }
          : { paddingTop: '1.5rem', paddingBottom: '1.5rem', backgroundColor: 'transparent' }
      }
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#hero" className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
          Farisy<span style={{ color: 'var(--color-trace-copper)' }}>.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-4 lg:gap-6">
          {NAV_LINKS.map((link) => {
            const isCurrent = activeId === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className="font-technical text-xs font-bold tracking-wide transition-colors relative py-1"
                style={{ color: isCurrent ? 'var(--color-trace-copper)' : 'var(--color-signal-muted)' }}
              >
                {link.name}
                {isCurrent && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--color-trace-copper)' }}
                    transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}

          <button
            onClick={handleDownloadCV}
            className="font-technical px-4 py-2 text-xs font-bold rounded-full transition-all flex items-center gap-1.5"
            style={{
              color: 'var(--color-cyber-dark)',
              backgroundColor: 'var(--color-trace-copper)',
              boxShadow: '0 0 15px rgba(194,112,61,0.25)',
            }}
          >
            <span>Download CV</span>
            <Download className="w-3.5 h-3.5" />
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          ref={mobileToggleRef}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 focus:outline-none focus-visible:ring-2"
          style={{ color: 'var(--color-signal-white)', outlineColor: 'var(--color-trace-copper)' }}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.3 }}
            className="lg:hidden overflow-hidden px-6 py-6 border-b"
            style={{ backgroundColor: 'rgba(2,6,23,0.95)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.name}
                  ref={index === 0 ? firstMobileLinkRef : undefined}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-technical text-sm font-bold tracking-wide py-2 border-b"
                  style={{
                    color: activeId === link.id ? 'var(--color-trace-copper)' : 'var(--color-signal-white)',
                    borderColor: 'rgba(255,255,255,0.05)',
                  }}
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleDownloadCV();
                }}
                className="font-technical mt-3 w-full py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                style={{ color: 'var(--color-cyber-dark)', backgroundColor: 'var(--color-trace-copper)' }}
              >
                <span>Download CV</span>
                <Download className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}