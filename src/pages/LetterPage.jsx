import React from 'react';
import { motion } from 'framer-motion';
import { PaperBackground } from '../components/PaperBackground';
import { FloatingHearts } from '../components/FloatingHearts';
import { Tape, HeartDoodle, SparkleDoodle } from '../components/DoodleIcons';
import { Heart } from 'lucide-react';

export const LetterPage = () => {
  return (
    <PaperBackground className="py-12 px-4 flex justify-center items-center min-h-screen">
      <FloatingHearts />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full bg-paper-50 p-8 md:p-14 rounded-lg border border-paper-300 shadow-paper-edge relative my-8"
      >
        {/* Top Tape */}
        <Tape className="w-40 absolute -top-4 left-1/2 -translate-x-1/2 -rotate-1" />
        <SparkleDoodle className="absolute top-6 right-6 w-6 h-6 text-paper-400" />

        {/* Letter Header */}
        <div className="text-left mb-8">
          <h2 className="font-handwriting text-4xl md:text-5xl font-bold text-rosewood-600">
            Dear Baarish,
          </h2>
        </div>

        {/* Letter Content */}
        <div className="space-y-6 font-handwriting text-2xl md:text-3xl text-sepia-900 leading-relaxed">
          <p>
            These aren't the biggest moments of our story.
          </p>

          <p>
            They're just seven ordinary days.
          </p>

          <ul className="space-y-2 pl-4 list-disc list-inside text-sepia-800 text-xl md:text-2xl font-serif italic">
            <li>A goodbye with sunflowers.</li>
            <li>A concert.</li>
            <li>A birthday.</li>
            <li>A shopping trip that failed.</li>
            <li>A rooftop that somehow became our favourite place.</li>
            <li>A drive in a borrowed car.</li>
            <li>And an old Diwali picture.</li>
          </ul>

          <p className="pt-2">
            Funny how none of these were meant to be extraordinary...
          </p>

          <p className="text-rosewood-600 font-bold">
            Yet every single one became unforgettable simply because they had you in them.
          </p>

          <p>
            Thank you for making even the most ordinary days feel like memories worth keeping forever.
          </p>

          <div className="pt-6 border-t border-paper-300/80">
            <p className="font-serif text-2xl md:text-3xl text-rosewood-600 font-bold">
              Happy Girlfriend's Day ❤️
            </p>
            <p className="text-xl md:text-2xl mt-1">
              I love you.
            </p>
          </div>

          <div className="pt-4 text-right">
            <span className="font-handwriting text-3xl md:text-4xl text-sepia-900 font-bold block">
              — Aaradhya
            </span>
          </div>
        </div>

        {/* Footer Doodle */}
        <div className="mt-10 flex justify-center">
          <HeartDoodle className="w-10 h-10 text-rosewood-500 animate-pulse" />
        </div>
      </motion.div>
    </PaperBackground>
  );
};