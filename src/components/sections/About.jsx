import React from 'react';
import { Boxes, Layers, Repeat, Handshake } from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';
import ArchitectureDiagram from '../ArchitectureDiagram';

const principles = [
  {
    icon: Layers,
    title: 'Reliable by design',
    desc: 'Systems that behave predictably under load, fail gracefully, and recover automatically.',
  },
  {
    icon: Boxes,
    title: 'Built to scale',
    desc: 'Architecture that grows with your business instead of being rewritten every 18 months.',
  },
  {
    icon: Repeat,
    title: 'Maintainable',
    desc: 'Clean, documented code your future team — or ours — can extend with confidence.',
  },
  {
    icon: Handshake,
    title: 'Long-term partner',
    desc: 'We invest in understanding your domain, not just shipping a project and walking away.',
  },
];

const About = () => {
  return (
    <section id="about" className="relative scroll-mt-24 border-t border-white/5 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Left: philosophy */}
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Our philosophy"
                title="We build software like it has to last — because it does"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-slate-400 md:text-lg">
                Anyone can ship a demo. We engineer systems that hold up in production: reliable,
                scalable, and maintainable for years. We treat your codebase as an asset, making
                decisions that reduce risk and total cost of ownership over time.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
                Most of all, we act as a long-term technology partner — invested in your outcomes,
                not just the line items on a statement of work.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {principles.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.title} delay={0.15 + i * 0.06}>
                    <div className="flex h-full gap-3.5 rounded-xl border border-white/8 bg-surface/40 p-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-soft">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-white">{p.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{p.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right: architecture diagram */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <ArchitectureDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
