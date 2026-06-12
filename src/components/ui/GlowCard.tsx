'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  as?: 'article' | 'section' | 'div';
  colSpan?: string;
  rowSpan?: string;
}

export default function GlowCard({
  children,
  className = '',
  as = 'article',
  colSpan = '',
  rowSpan = '',
}: GlowCardProps) {
  const Tag = as === 'article' ? motion.article : as === 'section' ? motion.section : motion.div;

  return (
    <Tag
      className={`glow-card ${colSpan} ${rowSpan} ${className}`}
      whileHover={{
        scale: 1.02,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 20,
        },
      }}
    >
      <div className="glow-card-border" />
      <div className="glow-card-content">
        {children}
      </div>
    </Tag>
  );
}
