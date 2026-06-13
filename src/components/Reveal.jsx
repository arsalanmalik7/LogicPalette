import React from 'react';
import { motion } from 'framer-motion';

/**
 * Lightweight scroll-reveal wrapper. Fades + lifts content into view once.
 */
const Reveal = ({ children, delay = 0, y = 24, className = '', as = 'div' }) => {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </MotionTag>
  );
};

export const SectionHeading = ({ eyebrow, title, description, align = 'left', className = '' }) => {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-2.5 ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-soft/60" />
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-soft">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.7rem] md:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">{description}</p>
      )}
    </div>
  );
};

export default Reveal;
