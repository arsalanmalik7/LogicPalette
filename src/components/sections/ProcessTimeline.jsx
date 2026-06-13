import React from 'react';
import { Search, PencilRuler, Code2, FlaskConical, Rocket, LifeBuoy } from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';

const steps = [
  {
    n: '01',
    icon: Search,
    title: 'Discovery',
    desc: 'We map goals, constraints, and success metrics — aligning on the real problem before any code.',
  },
  {
    n: '02',
    icon: PencilRuler,
    title: 'Architecture',
    desc: 'System design, data models, and tech decisions documented for scale, security, and clarity.',
  },
  {
    n: '03',
    icon: Code2,
    title: 'Development',
    desc: 'Iterative delivery in short cycles with clean code, reviews, and visible weekly progress.',
  },
  {
    n: '04',
    icon: FlaskConical,
    title: 'Testing',
    desc: 'Automated tests, load testing, and security checks ensure correctness before release.',
  },
  {
    n: '05',
    icon: Rocket,
    title: 'Deployment',
    desc: 'Zero-downtime releases via CI/CD, infrastructure as code, and monitored rollouts.',
  },
  {
    n: '06',
    icon: LifeBuoy,
    title: 'Support',
    desc: 'Ongoing monitoring, improvements, and a long-term partnership that evolves with you.',
  },
];

const ProcessTimeline = () => {
  return (
    <section id="process" className="relative scroll-mt-24 border-y border-white/5 bg-navy/30 py-24 md:py-28">
      <div className="absolute inset-0 -z-10 bg-dots opacity-30" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="A development process built for predictability"
            description="Six disciplined phases that keep delivery transparent and outcomes reliable — from first conversation to long-term support."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block" />

          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 0.07} className="relative">
                  <div className="flex flex-col">
                    <div className="relative z-10 flex items-center gap-3 lg:block">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-ink text-cyan-soft shadow-lg shadow-black/40">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-xs text-electric lg:mt-3 lg:block">
                        {step.n}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white lg:mt-1">{step.title}</h3>
                    <p className="mt-2 pr-4 text-sm leading-relaxed text-slate-400">{step.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
