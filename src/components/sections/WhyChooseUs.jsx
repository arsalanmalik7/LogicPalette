import React from 'react';
import { Boxes, Gauge, Lock, MessageSquare, LifeBuoy, Code2 } from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';

const reasons = [
  {
    icon: Boxes,
    title: 'Clean architecture',
    desc: 'Clear boundaries and modular design that keep complexity in check as you grow.',
  },
  {
    icon: Gauge,
    title: 'Performance first',
    desc: 'Profiled, optimized, and load-tested so your product stays fast at scale.',
  },
  {
    icon: Lock,
    title: 'Security built in',
    desc: 'Threat modeling, least-privilege access, and secure defaults from day one.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent communication',
    desc: 'Weekly demos, honest timelines, and no jargon — you always know where things stand.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing support',
    desc: 'Monitoring, maintenance, and iterative improvement long after launch.',
  },
  {
    icon: Code2,
    title: 'Senior engineers',
    desc: 'You work directly with experienced engineers — no hand-offs to junior teams.',
  },
];

const metrics = [
  { k: '40+', v: 'Systems in production' },
  { k: '99.9%', v: 'Average uptime' },
  { k: '60%', v: 'Avg. manual work removed' },
  { k: '12+', v: 'Industries served' },
];

const testimonials = [
  {
    quote:
      'They didn’t just build what we asked for — they understood the business and proposed a better architecture. Two years later it still scales effortlessly.',
    name: 'Operations Director',
    role: 'Insurance Group',
  },
  {
    quote:
      'The most communicative engineering team we’ve worked with. Weekly demos meant zero surprises, and the handover docs were impeccable.',
    name: 'Founder',
    role: 'B2B Marketplace',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why choose us"
            title="The difference is in the engineering"
            description="The qualities our clients keep coming back for — the things that separate software that survives from software that gets rewritten."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <Reveal key={r.title} delay={i * 0.05}>
                <div className="group flex h-full gap-4 rounded-2xl border border-white/8 bg-surface/40 p-6 transition hover:border-cyan-soft/25 hover:bg-surface-2/50">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-soft transition group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{r.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{r.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Metrics strip */}
        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/5 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.v} className="bg-ink/80 px-6 py-8 text-center">
                <div className="font-mono text-3xl font-bold text-gradient-accent md:text-4xl">
                  {m.k}
                </div>
                <div className="mt-2 text-xs text-slate-500 md:text-sm">{m.v}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Testimonials */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.role} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/8 bg-surface/40 p-7">
                <span className="font-mono text-4xl leading-none text-electric/50">&ldquo;</span>
                <blockquote className="mt-2 flex-grow text-base leading-relaxed text-slate-300">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-white/5 pt-4">
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="font-mono text-xs text-slate-500">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
