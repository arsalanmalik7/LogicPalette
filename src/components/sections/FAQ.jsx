import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { SectionHeading } from '../Reveal';

const faqs = [
  {
    q: 'How do engagements typically start?',
    a: 'We begin with a discovery conversation to understand your goals, constraints, and timeline. From there we propose an architecture and a phased plan with clear milestones and pricing — no obligation to continue.',
  },
  {
    q: 'Do you work with existing codebases or only new builds?',
    a: 'Both. We regularly take over, audit, and modernize existing systems — improving reliability and performance — as well as building greenfield products from scratch.',
  },
  {
    q: 'How do you handle pricing and timelines?',
    a: 'We scope work into fixed-price phases or a monthly retainer, depending on what fits. You get transparent estimates up front and weekly progress so timelines never become a surprise.',
  },
  {
    q: 'Who owns the code and intellectual property?',
    a: 'You do. All code, infrastructure, and documentation are yours, delivered in your repositories with full handover so you’re never locked in.',
  },
  {
    q: 'What happens after launch?',
    a: 'We offer ongoing support and maintenance — monitoring, fixes, and iterative improvements — and remain available as a long-term technology partner as your product evolves.',
  },
  {
    q: 'Can you integrate with our internal team?',
    a: 'Absolutely. We can lead delivery end-to-end or embed alongside your engineers, following your workflows, code standards, and review processes.',
  },
];

const FaqItem = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-white/8 bg-surface/40 transition hover:border-white/15">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
      >
        <span className="text-base font-semibold text-white">{faq.q}</span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-cyan-soft transition-transform duration-300 ${
            isOpen ? 'rotate-45 bg-cyan-soft/10' : ''
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-white/5 py-24 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="FAQ"
            title="Questions, answered"
            description="The things clients ask most before working with us."
          />
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.04}>
              <FaqItem
                faq={faq}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
