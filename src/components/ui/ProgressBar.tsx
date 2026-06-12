'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
  className?: string;
}

export default function ProgressBar({ progress, className = '' }: ProgressBarProps) {
  return (
    <div className={`progress-bar-track ${className}`}>
      <motion.div
        className="progress-bar-fill"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 15,
          delay: 0.5,
        }}
        style={{ transformOrigin: 'left' }}
      />
      <span className="progress-bar-label">{progress}%</span>
    </div>
  );
}
