import React from 'react';
import {
  AppWindow,
  Server,
  BrainCircuit,
  Cloud,
  Plug,
  ArrowUpRight,
} from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';

const services = [
  {
    icon: AppWindow,
    title: 'Custom Web Applications',
    desc: 'Fast, accessible, and maintainable interfaces — from internal tools and dashboards to customer-facing platforms.',
    points: ['React / Next.js', 'Design systems', 'Real-time UX'],
    span: 'lg:col-span-2',
  },
  {
    icon: Server,
    title: 'Backend Engineering',
    desc: 'Scalable APIs and services with clean domain boundaries, robust data models, and predictable performance under load.',
    points: ['REST & GraphQL', 'Event-driven', 'Observability'],
    span: '',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Automation',
    desc: 'LLM features, RAG pipelines, and workflow automation that remove manual work and unlock new product capabilities.',
    points: ['LLM integration', 'RAG & agents', 'Workflow bots'],
    span: '',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Infrastructure as code, CI/CD, and containerized deployments engineered for reliability, security, and cost efficiency.',
    points: ['IaC', 'CI/CD', 'Kubernetes'],
    span: '',
  },
  {
    icon: Plug,
    title: 'Third-Party Integrations',
    desc: 'Payments, CRMs, ERPs, and external APIs connected cleanly with resilient sync, webhooks, and graceful failure handling.',
    points: ['Payments', 'CRM / ERP', 'Webhooks'],
    span: '',
  },
];

const ServiceCard = ({ service }) => {
  const Icon = service.icon;
  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-surface/50 p-7 transition duration-300 hover:border-cyan-soft/30 hover:bg-surface-2/60 ${service.span}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-electric/10 blur-2xl" />
      </div>

      <div className="relative flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent text-cyan-soft transition group-hover:scale-105">
          <Icon className="h-5.5 w-5.5" strokeWidth={1.8} />
        </span>
        <ArrowUpRight className="h-5 w-5 text-slate-600 transition group-hover:text-cyan-soft" />
      </div>

      <h3 className="relative mt-6 text-lg font-bold text-white">{service.title}</h3>
      <p className="relative mt-3 flex-grow text-sm leading-relaxed text-slate-400">
        {service.desc}
      </p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {service.points.map((p) => (
          <span
            key={p}
            className="rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-400"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
};

const WhatWeBuild = () => {
  return (
    <section id="what-we-build" className="relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What we build"
            title="Engineering across the full product surface"
            description="Five core capabilities that combine into complete, production-ready systems — not isolated deliverables."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.06} className={service.span}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;
