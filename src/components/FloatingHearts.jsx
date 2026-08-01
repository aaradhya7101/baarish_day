import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 16 + 12,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.4 + 0.2,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-rosewood-500 select-none"
          style={{
            left: `${h.x}%`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            bottom: '-50px',
          }}
          animate={{
            y: ['0vh', '-110vh'],
            x: ['0px', `${Math.sin(h.id) * 30}px`, '0px'],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'linear',
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};