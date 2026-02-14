'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -4, boxShadow: '0 12px 40px rgba(255, 107, 157, 0.15)' } : undefined}
      className={`
        bg-white rounded-3xl 
        border border-pink-100 shadow-lg
        p-6 transition-all duration-300
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
