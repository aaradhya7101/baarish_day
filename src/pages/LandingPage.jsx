import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperBackground } from '../components/PaperBackground';
import { FloatingHearts } from '../components/FloatingHearts';
import { Tape, HeartDoodle, SparkleDoodle } from '../components/DoodleIcons';
import { Heart } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [isUnfolding, setIsUnfolding] = useState(false);

  const handleEnter = () => {
    setIsUnfolding(true);
    setTimeout(() => {
      navigate('/game');
    }, 1200);
  };

  return (
    <PaperBackground className="flex items-center justify-center p-4">
      <FloatingHearts />

      {/* Main Folding Letter Frame */}
      <AnimatePresence>
        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotate: -1 }}
          animate={
            isUnfolding
              ? { scale: 1.1, opacity: 0, rotateY: 90, filter: 'blur(8px)' }
              : { scale: 1, opacity: 1, rotate: -1 }
          }
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="relative max-w-lg w-full bg-paper-50 p-8 md:p-12 rounded-lg border border-paper-300 shadow-paper-edge text-center"
        >
          {/* Top Decorative Tape */}
          <Tape className="w-32 absolute -top-4 left-1/2 -translate-x-1/2 rotate-1" />
          
          {/* Subtle Corner Doodles */}
          <SparkleDoodle className="absolute top-4 right-4 w-6 h-6 text-paper-400" />
          <HeartDoodle className="absolute bottom-4 left-4 w-6 h-6 text-rosewood-400 opacity-60" />

          {/* Subtitle Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-paper-200/70 rounded-full border border-paper-300 text-xs font-medium text-sepia-800 mb-6"
          >
            <span>❤️</span>
            <span className="font-serif italic">For Baarish</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-4xl md:text-5xl font-bold text-sepia-900 tracking-tight"
          >
            ❤️ Baarish.day
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-handwriting text-2xl text-rosewood-600 font-semibold mt-2"
          >
            A little place where our memories live.
          </motion.p>

          <div className="my-6 border-b border-paper-300/80 w-24 mx-auto" />

          {/* Body Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-3 text-sepia-800 font-sans text-base leading-relaxed"
          >
            <p className="font-serif text-lg italic text-sepia-900 font-medium">
              Before today begins...
            </p>
            <p>
              I have hidden seven memories inside this little place.
            </p>
            <p className="text-sm text-sepia-800/80">
              Let's see if you remember our story as well as I do.
            </p>
          </motion.div>

          {/* Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8"
          >
            <button
              onClick={handleEnter}
              disabled={isUnfolding}
              className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-rosewood-500 hover:bg-rosewood-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="font-serif text-lg tracking-wide">Enter</span>
              <Heart className="w-5 h-5 text-white fill-white group-hover:scale-125 transition-transform duration-300" />
            </button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </PaperBackground>
  );
};