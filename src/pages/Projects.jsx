import React from 'react';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  Bot,
  Stethoscope,
  Car,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import Reveal, { SectionHeading } from '../components/Reveal';
import TechStack from '../components/sections/TechStack';
import CTA from '../components/sections/CTA';

const projects = [
  {
    icon: UtensilsCrossed,
    name: 'Speak Your Menu',
    tag: 'SaaS · Restaurant Training',
    status: 'Live',
    href: 'https://speakyourmenu.com/',
    domain: 'speakyourmenu.com',
    summary:
      'A menu-training platform that turns a restaurant’s real menu into staff training — automatically.',
    problem:
      'Restaurants teach the menu once during onboarding and then expect it to hold up under the pressure of a busy floor. It rarely does. Knowledge fades, new hires shadow whoever is around, and the result is order mistakes, missed upsells, and service that varies shift to shift.',
    solution:
      'We built a multi-tenant SaaS where each restaurant registers and uploads its menu — dishes, ingredients, allergens, dietary tags, and photos. From that, a fully automated pipeline generates structured micro-lessons and recall quizzes tailored to that exact menu. Staff practice in minutes a day, and managers get a dashboard showing completion, weak spots, and who is keeping up.',
    features: [
      'Self-serve restaurant onboarding & menu ingestion',
      'Fully automated lesson + quiz generation pipeline',
      'Spaced repetition to make knowledge stick',
      'Manager progress dashboards & weak-spot detection',
      'Multi-location rollout from a single source of truth',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Job Queues', 'Cloud Infra'],
    highlights: [
      { k: 'Automated', v: 'lesson generation' },
      { k: 'Days', v: 'not weeks to ramp' },
      { k: 'Multi-tenant', v: 'architecture' },
    ],
  },
  {
    icon: Bot,
    name: 'TalkToLisa',
    tag: 'AI · Dementia Care',
    status: 'Live',
    href: 'https://www.talktolisa.com/',
    domain: 'talktolisa.com',
    summary:
      'A gentler way to get through the day — a private, 24/7 AI companion for dementia caregivers.',
    problem:
      'Caring for a loved one with dementia is relentless and isolating. The hardest moments — the behaviors, the arguments, the guilt — happen at any hour, often when no friend, family member, or professional is available to talk to.',
    solution:
      'We built a conversational AI grounded in person-centered dementia care techniques. Caregivers can ask anything, judgment-free, and get practical, compassionate guidance instantly. An encrypted care profile lets the assistant remember each family’s context, so responses stay personal and relevant over time — with privacy and security treated as first-class requirements.',
    features: [
      'Empathetic, person-centered conversational guidance',
      'Encrypted, per-user care profiles for personalization',
      'Knowledge grounded in real caregiving techniques (RAG)',
      'Available 24/7 — nights, weekends, holidays',
      'Subscriptions, billing & secure account management',
    ],
    stack: ['LLM + RAG', 'Vector DB', 'Stripe', 'Memberstack', 'Encryption'],
    highlights: [
      { k: '24/7', v: 'always available' },
      { k: 'Private', v: 'encrypted profiles' },
      { k: 'RAG', v: 'grounded answers' },
    ],
  },
  {
    icon: Stethoscope,
    name: 'Hospital EMR System',
    tag: 'Enterprise · Healthcare',
    status: 'Production',
    href: null,
    domain: 'internal-emr.health',
    summary:
      'A role-based electronic medical records platform that runs an entire hospital workflow.',
    problem:
      'Hospitals coordinate dozens of roles around a single patient, often across paper records and disconnected tools. Without a secure, shared source of truth, registrations, appointments, and clinical notes get fragmented — and access to sensitive data is hard to control.',
    solution:
      'We built an EMR system organized around clearly defined roles. Reception and medical staff register patients and book appointments; doctors and nurses record diagnostics, observations, and treatment plans against each patient’s chart. Every action is governed by role-based access control and captured in an audit trail, keeping sensitive medical data secure and compliant.',
    features: [
      'Role-based access for admins, reception, doctors & nurses',
      'Patient registration & longitudinal medical records',
      'Appointment scheduling & queue management',
      'Clinical documentation: diagnostics, notes, prescriptions',
      'Full audit logging for compliance & accountability',
    ],
    stack: ['React', 'Node.js', 'SQL Server', 'RBAC', 'Audit Logs'],
    highlights: [
      { k: 'RBAC', v: 'per-role permissions' },
      { k: 'Full', v: 'audit trail' },
      { k: 'Multi-role', v: 'hospital workflow' },
    ],
  },
  {
    icon: Car,
    name: 'Shift — Ride Hailing',
    tag: 'Mobile · Real-time Marketplace',
    status: 'Production',
    href: null,
    domain: 'shift.app',
    summary:
      'An Uber-style ride-hailing platform with real-time matching, tracking, and payments.',
    problem:
      'A ride-hailing marketplace lives or dies on real-time reliability. Matching riders to nearby drivers, streaming live locations, and settling payments — all at city scale and without dropped connections — is a hard distributed-systems problem.',
    solution:
      'We engineered a two-sided platform with dedicated rider and driver apps. A real-time matching engine pairs requests with the closest available drivers, live GPS streams keep both sides updated on the map, and integrated payments handle fares end to end. Trip history and two-way ratings build trust across the marketplace.',
    features: [
      'Separate rider & driver mobile apps',
      'Real-time driver matching & dispatch engine',
      'Live GPS tracking over WebSockets',
      'In-app payments & automated fare calculation',
      'Trip history, receipts & two-sided ratings',
    ],
    stack: ['React Native', 'Go', 'WebSockets', 'Redis', 'Maps API'],
    highlights: [
      { k: 'Real-time', v: 'live tracking' },
      { k: '2-sided', v: 'marketplace' },
      { k: 'Low-latency', v: 'matching' },
    ],
  },
];

/* Stylized "window" preview panel — abstract, on-theme, no screenshots */
const PreviewPanel = ({ project }) => {
  const Icon = project.icon;
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e13]/80 shadow-2xl shadow-black/40 glass">
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-xs text-slate-500">{project.domain}</span>
        {project.href && <ExternalLink className="ml-auto h-3.5 w-3.5 text-slate-600" />}
      </div>

      <div className="relative p-7">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-fine opacity-40" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-electric/20 to-cyan-soft/10 text-cyan-soft">
              <Icon className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <div>
              <div className="font-mono text-sm font-semibold text-white">{project.name}</div>
              <div className="font-mono text-[11px] text-slate-500">{project.tag}</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {project.highlights.map((h) => (
              <div
                key={h.v}
                className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-3 text-center"
              >
                <div className="font-mono text-base font-bold text-gradient-accent">{h.k}</div>
                <div className="mt-1 text-[10px] leading-tight text-slate-500">{h.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-400"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectShowcase = ({ project, index }) => {
  const reversed = index % 2 === 1;
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
      {/* Content */}
      <Reveal className={reversed ? 'lg:order-2' : ''}>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-soft">
            {project.tag}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">{project.name}</h3>
        <p className="mt-2 text-base text-slate-300 md:text-lg">{project.summary}</p>

        <div className="mt-6 space-y-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-rose-300/80">
              The problem
            </span>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{project.problem}</p>
          </div>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300/80">
              What we built
            </span>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{project.solution}</p>
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-soft" />
              {f}
            </li>
          ))}
        </ul>

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-soft/40 hover:bg-white/5"
          >
            Visit live site
            <ArrowUpRight className="h-4 w-4 text-cyan-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </Reveal>

      {/* Visual */}
      <Reveal delay={0.12} className={reversed ? 'lg:order-1' : ''}>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-electric/10 via-transparent to-cyan-soft/10 blur-xl" />
          <PreviewPanel project={project} />
        </div>
      </Reveal>
    </div>
  );
};

const ProjectsPage = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-blueprint mask-radial-fade opacity-60" />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <SectionHeading
              eyebrow="Selected work"
              title="Production systems we've designed, built, and shipped"
              description="Real products solving real problems — from automated training platforms and AI companions to mission-critical healthcare and real-time marketplaces."
            />
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-3">
            {projects.map((p) => (
              <span
                key={p.name}
                className="rounded-full border border-white/8 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-400"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Showcases */}
      <section className="relative">
        <div className="mx-auto max-w-7xl space-y-20 px-5 py-12 md:space-y-28 md:px-8 md:py-16">
          {projects.map((project, i) => (
            <ProjectShowcase key={project.name} project={project} index={i} />
          ))}
        </div>
      </section>

      <TechStack />
      <CTA />
    </div>
  );
};

export default ProjectsPage;
