import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PaperBackground } from '../components/PaperBackground';
import { PolaroidCard } from '../components/PolaroidCard';
import { MEMORIES } from '../data/memories';
import { COLLAGE_CANDIDATES } from '../data/photos';
import { Tape, HeartDoodle, SparkleDoodle } from '../components/DoodleIcons';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export const ScrapbookPage = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [collageCandidateIndex, setCollageCandidateIndex] = useState(0);
  const [collageHasError, setCollageHasError] = useState(false);

  // 7 individual memories + 1 final collage page = 8 total pages
  const totalPages = MEMORIES.length + 1;
  const isCollagePage = currentPage === MEMORIES.length;
  const memory = !isCollagePage ? MEMORIES[currentPage] : null;

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    } else {
      navigate('/letter');
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleCollageError = () => {
    if (collageCandidateIndex < COLLAGE_CANDIDATES.length - 1) {
      setCollageCandidateIndex((prev) => prev + 1);
    } else {
      setCollageHasError(true);
    }
  };

  return (
    <PaperBackground className="py-8 px-4 flex flex-col justify-between min-h-screen">
      {/* Top Header */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between pb-4 border-b border-paper-300/70">
        <div className="flex items-center gap-2">
          <HeartDoodle className="w-6 h-6 text-rosewood-500" />
          <h2 className="font-serif text-2xl font-bold text-sepia-900">
            Our Scrapbook
          </h2>
        </div>
        <div className="font-serif italic text-sm text-sepia-500">
          {isCollagePage ? 'All Memories Together' : `Memory ${currentPage + 1} of ${MEMORIES.length}`}
        </div>
      </div>

      {/* Book Container with Paper Turn Animation */}
      <div className="max-w-4xl mx-auto w-full my-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, rotateY: -15, scale: 0.98 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 15, scale: 0.98 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="bg-paper-50 p-6 md:p-10 rounded-xl border border-paper-300 shadow-paper-edge relative min-h-[480px] flex flex-col md:flex-row items-center gap-8"
          >
            {/* Top Masking Tape */}
            <Tape className="w-36 absolute -top-3 left-12 rotate-1" />
            <SparkleDoodle className="absolute top-4 right-4 text-paper-400 w-6 h-6" />

            {!isCollagePage ? (
              /* Individual Memory Pages (1 to 7) */
              <>
                <div className="w-full md:w-1/2 flex justify-center">
                  <PolaroidCard
                    id={memory.id}
                    rotation={(memory.id % 2 === 0 ? 2 : -2)}
                    showTape={false}
                    className="w-full max-w-sm"
                  />
                </div>

                <div className="w-full md:w-1/2 space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 bg-paper-200/80 rounded-lg border border-paper-300">
                      {memory.icon}
                    </span>
                    <span className="font-sans text-xs uppercase tracking-widest text-sepia-500 font-bold">
                      Memory #{memory.id}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-sepia-900 leading-tight">
                    {memory.title}
                  </h3>

                  <div className="w-12 border-b-2 border-rosewood-500/40 my-2" />

                  <p className="font-handwriting text-xl md:text-2xl text-sepia-800 leading-relaxed whitespace-pre-line">
                    {memory.caption}
                  </p>
                </div>
              </>
            ) : (
              /* Final Page: Full Uncropped Combined Collage */
              <div className="w-full flex flex-col items-center text-center space-y-6">
                <div className="relative p-3 md:p-4 bg-paper-50 rounded-sm shadow-polaroid border border-paper-300/60 w-full max-w-2xl">
                  <Tape className="w-32 absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1 z-20" />
                  
                  <div className="relative w-full bg-paper-200/50 overflow-hidden rounded-xs border border-sepia-900/10 flex items-center justify-center p-2 min-h-[300px] max-h-[550px]">
                    {!collageHasError ? (
                      <img
                        src={COLLAGE_CANDIDATES[collageCandidateIndex]}
                        alt="Our Collage"
                        onError={handleCollageError}
                        className="w-full max-h-[520px] object-contain rounded-xs shadow-sm"
                      />
                    ) : (
                      <div className="w-full h-64 p-4 flex flex-col items-center justify-center bg-gradient-to-br from-paper-200 to-paper-300 text-sepia-800">
                        <span className="text-4xl mb-2">🖼️</span>
                        <p className="font-handwriting text-xl font-bold">Our Combined Memories</p>
                        <p className="text-xs text-sepia-500 mt-1">(sample photo)</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-3xl font-bold text-sepia-900">
                    All Our Favorite Moments ❤️
                  </h3>
                  <p className="font-handwriting text-2xl text-rosewood-600">
                    Every single ordinary day became extraordinary with you.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between pt-4 border-t border-paper-300/70">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className={`flex items-center gap-1 px-4 py-2 rounded-full border border-paper-300 font-serif text-sm transition-all ${
            currentPage === 0
              ? 'opacity-40 cursor-not-allowed bg-paper-200/50 text-sepia-500'
              : 'bg-paper-50 hover:bg-paper-200 text-sepia-900 shadow-sm cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Page Dots Indicator */}
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentPage
                  ? 'w-6 bg-rosewood-500'
                  : 'w-2.5 bg-paper-300 hover:bg-paper-400'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextPage}
          className="flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-rosewood-500 hover:bg-rosewood-600 text-white font-serif text-sm font-medium shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span>{currentPage === totalPages - 1 ? 'Read Letter' : isCollagePage ? 'Read Letter' : currentPage === totalPages - 2 ? 'View Collage' : 'Next'}</span>
          {currentPage === totalPages - 1 ? (
            <Heart className="w-4 h-4 fill-white" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      </div>
    </PaperBackground>
  );
};