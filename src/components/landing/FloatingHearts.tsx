'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Generate fewer, more subtle hearts
    const newHearts: Heart[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 12 + 8,
      delay: Math.random() * 5,
      duration: Math.random() * 15 + 15,
      opacity: Math.random() * 0.15 + 0.05,
    }));
    setHearts(newHearts);
  }, []);

  if (!mounted) {
    return <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" />;
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-400"
          initial={{
            x: `${heart.x}vw`,
            y: '110vh',
            opacity: heart.opacity,
          }}
          animate={{
            y: '-10vh',
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            fontSize: heart.size,
          }}
        >
          💕
        </motion.div>
      ))}
    </div>
  );
}
