import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarClock, Zap, ShieldCheck, GitBranch } from 'lucide-react';
import AnimatedTerminal from '../AnimatedTerminal';

const stats = [
  { value: '40+', label: 'Systems shipped' },
  { value: '99.9%', label: 'Avg. uptime' },
  { value: '12+', label: 'Industries served' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
};

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Hero-local grid with radial fade */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-blueprint mask-radial-fade opacity-70" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Left: copy */}
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
            <span className="font-mono text-xs tracking-wide text-slate-300">
              Production-grade software, engineered to last
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            We engineer software that{' '}
            <span className="text-gradient-accent">solves real business problems</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            We&apos;re a senior engineering team specializing in full-stack development,
            scalable backend systems, AI integrations, and automation. We turn ambiguous
            requirements into reliable, production-ready systems.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-soft px-6 py-3.5 text-sm font-bold text-ink shadow-lg shadow-electric/25 transition hover:shadow-cyan-soft/30"
            >
              Discuss your project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-soft/40 hover:bg-white/5"
            >
              <CalendarClock className="h-4 w-4 text-cyan-soft" />
              Schedule a consultation
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/5 pt-7"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-2xl font-bold text-white">{s.value}</div>
                <div className="mt-1 text-xs leading-tight text-slate-500">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: terminal + request flow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-electric/10 via-transparent to-cyan-soft/10 blur-xl" />
          <AnimatedTerminal />
          <RequestFlow />
        </motion.div>
      </div>
    </section>
  );
};

/* Animated API request flow shown beneath the terminal */
const nodes = [
  { icon: GitBranch, label: 'Client' },
  { icon: Zap, label: 'API Gateway' },
  { icon: ShieldCheck, label: 'Services' },
];

const RequestFlow = () => {
  return (
    <div className="mt-4 rounded-xl border border-white/10 bg-surface/70 p-4 glass">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
          Request flow
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" /> 200 OK
        </span>
      </div>
      <div className="flex items-center justify-between">
        {nodes.map((n, i) => (
          <React.Fragment key={n.label}>
            <div className="flex flex-col items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-soft">
                <n.icon className="h-4.5 w-4.5" />
              </span>
              <span className="font-mono text-[11px] text-slate-400">{n.label}</span>
            </div>
            {i < nodes.length - 1 && (
              <svg className="h-8 flex-1" viewBox="0 0 100 20" preserveAspectRatio="none">
                <line
                  x1="0"
                  y1="10"
                  x2="100"
                  y2="10"
                  stroke="#22d3ee"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.7"
                />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Hero;
