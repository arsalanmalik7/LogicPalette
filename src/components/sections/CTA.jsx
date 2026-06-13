import React from 'react';
import { ArrowUpRight, CalendarClock, Mail } from 'lucide-react';
import Reveal from '../Reveal';

const CTA = () => {
  return (
    <section id="contact" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-navy/80 via-surface to-ink px-7 py-16 md:px-16 md:py-20">
            {/* decorative grid + glows */}
            <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-40" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-electric/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-cyan-soft/15 blur-[100px]" />

            <div className="relative mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
                <span className="font-mono text-xs text-slate-300">Currently taking new projects</span>
              </div>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                Let&apos;s build something{' '}
                <span className="text-gradient-accent">production-ready</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
                Tell us about the problem you&apos;re solving. We&apos;ll come back with an
                honest assessment, an architecture direction, and a clear path forward.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="mailto:arsalantech277@gmail.com"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-soft px-7 py-3.5 text-sm font-bold text-ink shadow-lg shadow-electric/25 transition hover:shadow-cyan-soft/30 sm:w-auto"
                >
                  Discuss your project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-soft/40 hover:bg-white/5 sm:w-auto"
                >
                  <CalendarClock className="h-4 w-4 text-cyan-soft" />
                  Schedule a consultation
                </a>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 font-mono text-sm text-slate-500">
                <Mail className="h-4 w-4" />
                arsalantech277@gmail.com
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CTA;
