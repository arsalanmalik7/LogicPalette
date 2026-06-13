import React from 'react';
import { Layout, Server, Database, Cloud } from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';

const groups = [
  {
    icon: Layout,
    title: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Native'],
  },
  {
    icon: Server,
    title: 'Backend',
    items: ['Node.js', 'Python', 'Go', 'GraphQL', 'gRPC'],
  },
  {
    icon: Database,
    title: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'ClickHouse', 'pgvector'],
  },
  {
    icon: Cloud,
    title: 'Infrastructure',
    items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
];

const TechStack = () => {
  return (
    <section className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technology"
            title="A deliberate, modern toolset"
            description="We choose tools for fit and longevity — organized by where they live in the stack, never a cluttered logo wall."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, i) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/8 bg-surface/40 p-6 transition hover:border-cyan-soft/25">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-soft">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.14em] text-white">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-slate-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-electric/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
