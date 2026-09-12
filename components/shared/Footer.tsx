// components/shared/Footer.tsx
'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUp, Send, Terminal, CheckCircle, AlertCircle } from 'lucide-react';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setErrorMessage('Network error — please check your connection and try again.');
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t pt-24 pb-12 px-6 md:px-12 overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(194,112,61,0.2), transparent)' }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Contact intro + form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-3xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
              Let&apos;s Build Something
            </h2>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--color-signal-muted)' }}>
              Open for technical consultations, full-stack systems design engagements, or organizational
              collaboration inquiries.
            </p>

            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://github.com/FarisyIlman"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl border transition-all"
                style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-muted)' }}
                aria-label="GitHub Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/farisy-ilman-syarif-890294317/"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl border transition-all"
                style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-muted)' }}
                aria-label="LinkedIn Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              <a
                href="mailto:farisysyarif@gmail.com"
                className="p-3 rounded-xl border transition-all"
                style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-muted)' }}
                aria-label="Send Direct Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7 panel-flat rounded-3xl p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="font-technical w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors border"
                    style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-white)', outlineColor: 'var(--color-trace-copper)' }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">Your email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="font-technical w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors border"
                    style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-white)', outlineColor: 'var(--color-trace-copper)' }}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="What are you looking to build?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="font-technical w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors resize-none border"
                  style={{ backgroundColor: 'var(--color-cyber-dark)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-white)', outlineColor: 'var(--color-trace-copper)' }}
                />
              </div>

              <motion.button
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="font-technical w-full py-3.5 px-6 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2"
                style={
                  status === 'sent'
                    ? { backgroundColor: '#10b981', color: 'var(--color-cyber-dark)' }
                    : status === 'error'
                    ? { backgroundColor: '#ef4444', color: 'var(--color-signal-white)' }
                    : {
                        backgroundColor: 'var(--color-trace-copper)',
                        color: 'var(--color-cyber-dark)',
                        boxShadow: '0 0 20px rgba(194,112,61,0.2)',
                      }
                }
              >
                {status === 'sending' && <span>Sending...</span>}
                {status === 'sent' && (
                  <>
                    <span>Message Sent</span>
                    <CheckCircle className="w-3.5 h-3.5" />
                  </>
                )}
                {status === 'error' && (
                  <>
                    <span>Try Again</span>
                    <AlertCircle className="w-3.5 h-3.5" />
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </motion.button>

              {/* Screen-reader + visual announcement of submission result.
                  aria-live="polite" means assistive tech announces this without
                  interrupting whatever the user is currently doing. */}
              <div aria-live="polite" className="min-h-[1.25rem]">
                {status === 'error' && errorMessage && (
                  <p className="text-xs mt-1" style={{ color: '#f87171' }}>
                    {errorMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Footer links */}
        <div className="border-t pt-12 flex flex-col md:flex-row items-center justify-between gap-8" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <div className="space-y-2 text-center md:text-left">
            <div className="font-display text-xl font-bold tracking-tight" style={{ color: 'var(--color-signal-white)' }}>
              Farisy<span style={{ color: 'var(--color-trace-copper)' }}>.</span>
            </div>
            <p className="text-xs max-w-xs" style={{ color: 'var(--color-signal-muted)' }}>
              Building secure full-stack applications, intelligent systems, and reliable engineering
              pipelines.
            </p>
          </div>

          <div className="font-technical flex flex-wrap justify-center gap-6 text-xs" style={{ color: 'var(--color-signal-muted)' }}>
            <a href="#about" className="transition-colors hover:opacity-80">About</a>
            <a href="#skills" className="transition-colors hover:opacity-80">Skills</a>
            <a href="#projects" className="transition-colors hover:opacity-80">Projects</a>
            <a href="#education" className="transition-colors hover:opacity-80">Education</a>
            <a href="#work" className="transition-colors hover:opacity-80">Work</a>
            <a href="#experience" className="transition-colors hover:opacity-80">Experience</a>
            <a href="#vision" className="transition-colors hover:opacity-80">Vision</a>
            <a href="#ambitions" className="transition-colors hover:opacity-80">Ambitions</a>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Return to top of page"
            className="p-3 rounded-full border transition-all duration-300 group"
            style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.05)', color: 'var(--color-signal-muted)' }}
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Signature line */}
        <div
          className="mt-12 border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-technical text-[10px]"
          style={{ borderColor: 'rgba(255,255,255,0.03)', color: 'var(--color-signal-muted)' }}
        >
          <p>© {new Date().getFullYear()} Farisy Ilman. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3" style={{ color: 'var(--color-trace-copper)' }} />
            <span>Built with Next.js (Turbopack), Tailwind CSS, TypeScript, Framer Motion.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}