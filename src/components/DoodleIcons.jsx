import React from 'react';

export const Tape = ({ className = '', style = {} }) => (
  <div 
    className={`h-7 bg-tape-yellow/80 backdrop-blur-[1px] border-y border-white/40 shadow-sm ${className}`}
    style={{
      clipPath: 'polygon(0% 0%, 100% 2%, 98% 100%, 2% 98%)',
      ...style
    }}
  />
);

export const HeartDoodle = ({ className = 'w-6 h-6 text-rosewood-500' }) => (
  <svg viewBox="0 0 50 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M25,42 C25,42 7,30 7,18 C7,11 12,7 18,7 C22,7 25,11 25,11 C25,11 28,7 32,7 C38,7 43,11 43,18 C43,30 25,42 25,42 Z" />
    <path d="M12,14 Q16,10 20,13" strokeWidth="2" opacity="0.6" />
  </svg>
);

export const SparkleDoodle = ({ className = 'w-5 h-5 text-paper-500' }) => (
  <svg viewBox="0 0 40 40" fill="currentColor" className={className}>
    <path d="M20 0 L23 15 L38 18 L23 21 L20 36 L17 21 L2 18 L17 15 Z" />
  </svg>
);

export const ArrowDoodle = ({ className = 'w-12 h-6 text-sepia-500' }) => (
  <svg viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M10,20 Q50,5 85,20" />
    <path d="M75,12 L87,20 L77,28" />
  </svg>
);