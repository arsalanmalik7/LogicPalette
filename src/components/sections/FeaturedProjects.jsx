import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Bot, Stethoscope, Car, ArrowUpRight, ArrowRight } from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';

const projects = [
  {
    icon: UtensilsCrossed,
    tag: 'SaaS · Restaurant',
    title: 'Speak Your Menu',
    href: 'https://speakyourmenu.com/',
    problem:
      'Restaurants train staff on the menu once, then watch that knowledge fade — leading to errors, weak upsells, and inconsistent service across shifts.',
    solution:
      'A multi-tenant platform where restaurants upload their menu and an automated pipeline turns it into structured lessons and quizzes. Managers track progress and weak spots in real time.',
    metrics: [
      { k: 'Auto', v: 'lesson generation' },
      { k: 'Days', v: 'to floor-ready' },
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Queues'],
  },
  {
    icon: Bot,
    tag: 'AI · Healthcare',
    title: 'TalkToLisa',
    href: 'https://www.talktolisa.com/',
    problem:
      'Dementia caregivers face hard moments at all hours — the arguments, the guilt — often with no one to ask and no judgment-free space to turn to.',
    solution:
      'A private, 24/7 AI companion grounded in person-centered dementia care. It remembers each caregiver’s context through an encrypted care profile to give personalized, compassionate guidance.',
    metrics: [
      { k: '24/7', v: 'private support' },
      { k: 'RAG', v: 'grounded answers' },
    ],
    stack: ['LLM + RAG', 'Vector DB', 'Stripe', 'Auth'],
  },
  {
    icon: Stethoscope,
    tag: 'Enterprise · Healthcare',
    title: 'Hospital EMR System',
    problem:
      'Hospitals juggle patients, appointments, and clinical records across roles and paper trails — with no single, secure source of truth.',
    solution:
      'A role-based EMR where reception registers patients and books appointments, while doctors and nurses record diagnostics and treatment — all under strict access control and audit logging.',
    metrics: [
      { k: 'RBAC', v: 'per-role access' },
      { k: '100%', v: 'audit coverage' },
    ],
    stack: ['React', 'Node.js', 'SQL', 'RBAC'],
  },
  {
    icon: Car,
    tag: 'Mobile · Real-time',
    title: 'Shift — Ride Hailing',
    problem:
      'Launching a ride-hailing marketplace means solving real-time matching, live tracking, and payments — reliably, at city scale.',
    solution:
      'An Uber-style platform with rider and driver apps: live GPS tracking, a real-time matching engine, in-app payments, trip history, and two-sided ratings.',
    metrics: [
      { k: 'Live', v: 'GPS tracking' },
      { k: '2-sided', v: 'marketplace' },
    ],
    stack: ['React Native', 'Go', 'WebSockets', 'Redis'],
  },
];

const ProjectCard = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface/50 p-7 transition duration-300 hover:border-electric/30 hover:bg-surface-2/60">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-soft/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-soft">
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <span className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            {project.tag}
          </span>
        </div>
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition hover:text-cyan-soft"
          >
            Live
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <ArrowUpRight className="h-5 w-5 text-slate-600 transition group-hover:text-cyan-soft" />
        )}
      </div>

      <h3 className="mt-5 text-xl font-bold text-white">{project.title}</h3>

      <div className="mt-4 space-y-3 text-sm leading-relaxed">
        <p className="text-slate-400">
          <span className="font-mono text-[11px] uppercase tracking-wider text-rose-300/80">
            Problem ·{' '}
          </span>
          {project.problem}
        </p>
        <p className="text-slate-300">
          <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">
            Solution ·{' '}
          </span>
          {project.solution}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/5 pt-5">
        {project.metrics.map((m) => (
          <div key={m.v}>
            <div className="font-mono text-2xl font-bold text-gradient-accent">{m.k}</div>
            <div className="mt-0.5 text-xs text-slate-500">{m.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-400"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

const FeaturedProjects = () => {
  return (
    <section id="work" className="relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Featured work"
              title="Real systems solving real problems"
              description="A selection of production systems we've engineered — described by the problems they solved, not just the stack behind them."
            />
            <Link
              to="/projects"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-soft/40 hover:bg-white/5"
            >
              View all projects
              <ArrowRight className="h-4 w-4 text-cyan-soft transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
