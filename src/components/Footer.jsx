import React from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';

const columns = [
  {
    title: 'Services',
    links: [
      'Custom Web Applications',
      'Backend Engineering',
      'AI & Automation',
      'Cloud & DevOps',
      'Third-Party Integrations',
    ],
  },
  {
    title: 'Company',
    links: ['About', 'Process', 'Featured Work', 'FAQ', 'Contact'],
  },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 bg-ink/60">
      <div className="absolute inset-0 -z-10 bg-blueprint-fine opacity-40" />
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-ink">
                <img src={logo} alt="LogicPalette logo" className="h-full w-full object-cover" />
              </span>
              <span className="font-mono text-base font-semibold text-white">LogicPalette</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              We engineer reliable, scalable, and maintainable software — full-stack
              applications, backend systems, AI integrations, and automation. A long-term
              technology partner, not a one-off vendor.
            </p>
            <div className="mt-6 flex gap-3">
              {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan-soft/40 hover:text-cyan-soft"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/5 pt-8 md:flex-row md:items-center">
          <div className="max-w-md">
            <p className="font-mono text-sm text-slate-300">Have a project in mind?</p>
            <a
              href="/#contact"
              className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-soft"
            >
              Let&apos;s talk about what you&apos;re building
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="flex flex-col gap-2 text-xs text-slate-500 md:items-end">
            <p>© {new Date().getFullYear()} LogicPalette. All rights reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="transition hover:text-slate-300">Privacy</a>
              <a href="#" className="transition hover:text-slate-300">Terms</a>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
                Available for new work
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
