import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PaperBackground } from '../components/PaperBackground';
import { PolaroidCard } from '../components/PolaroidCard';
import { MEMORIES } from '../data/memories';
import { HeartDoodle, SparkleDoodle } from '../components/DoodleIcons';
import { Check, RefreshCw } from 'lucide-react';

export const GamePage = () => {
  const navigate = useNavigate();

  // Cards and Photos arrays (shuffled independently)
  const [shuffledPhotos, setShuffledPhotos] = useState([]);
  const [shuffledCards, setShuffledCards] = useState([]);

  // Selection states
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const [selectedCardId, setSelectedCardId] = useState(null);

  // Correctly matched pairs: array of IDs
  const [matchedIds, setMatchedIds] = useState([]);

  // Wrong match alert state
  const [wrongMatch, setWrongMatch] = useState(false);
  const [shakingCardId, setShakingCardId] = useState(null);
  const [shakingPhotoId, setShakingPhotoId] = useState(null);

  // Completion overlay state
  const [isCompleted, setIsCompleted] = useState(false);

  // References for drawing threads between matched pairs
  const photoRefs = useRef({});
  const cardRefs = useRef({});
  const containerRef = useRef(null);
  const [lines, setLines] = useState([]);

  // Initialize and shuffle on component mount
  useEffect(() => {
    const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);
    setShuffledPhotos(shuffleArray(MEMORIES));
    setShuffledCards(shuffleArray(MEMORIES));
  }, []);

  // Check matching logic when user selects both a photo and a hint card
  useEffect(() => {
    if (selectedPhotoId && selectedCardId) {
      if (selectedPhotoId === selectedCardId) {
        // Correct match!
        setMatchedIds((prev) => [...prev, selectedPhotoId]);
        setSelectedPhotoId(null);
        setSelectedCardId(null);
      } else {
        // Incorrect match!
        setWrongMatch(true);
        setShakingCardId(selectedCardId);
        setShakingPhotoId(selectedPhotoId);

        setTimeout(() => {
          setSelectedPhotoId(null);
          setSelectedCardId(null);
          setWrongMatch(false);
          setShakingCardId(null);
          setShakingPhotoId(null);
        }, 1800);
      }
    }
  }, [selectedPhotoId, selectedCardId]);

  // Handle line connections recalculation
  const updateLines = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const newLines = [];

    matchedIds.forEach((id) => {
      const photoEl = photoRefs.current[id];
      const cardEl = cardRefs.current[id];

      if (photoEl && cardEl) {
        const pRect = photoEl.getBoundingClientRect();
        const cRect = cardEl.getBoundingClientRect();

        newLines.push({
          id,
          x1: pRect.left + pRect.width / 2 - containerRect.left,
          y1: pRect.top + pRect.height / 2 - containerRect.top,
          x2: cRect.left + cRect.width / 2 - containerRect.left,
          y2: cRect.top + cRect.height / 2 - containerRect.top,
        });
      }
    });

    setLines(newLines);
  };

  useEffect(() => {
    updateLines();
    window.addEventListener('resize', updateLines);
    window.addEventListener('scroll', updateLines);
    return () => {
      window.removeEventListener('resize', updateLines);
      window.removeEventListener('scroll', updateLines);
    };
  }, [matchedIds, shuffledPhotos, shuffledCards]);

  // Completion trigger when all 7 are matched
  useEffect(() => {
    if (matchedIds.length === 7) {
      setIsCompleted(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D1495B', '#E07A5F', '#F5EFE0', '#705843']
      });

      // Transition to Scrapbook page after animation
      const timer = setTimeout(() => {
        navigate('/scrapbook');
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [matchedIds, navigate]);

  return (
    <PaperBackground className="py-8 px-4 min-h-screen">
      <div ref={containerRef} className="max-w-6xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-paper-50 rounded-full border border-paper-300 shadow-sm text-xs font-semibold text-rosewood-600 mb-2">
            <SparkleDoodle className="w-4 h-4" />
            <span>Match the Memory Hints with the Polaroids</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-sepia-900">
            Memory Match
          </h2>
          <p className="font-handwriting text-xl text-sepia-800 mt-1">
            Matched: {matchedIds.length} / 7
          </p>
        </div>

        {/* SVG Thread Overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
          {lines.map((line) => (
            <g key={line.id}>
              <line
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#D1495B"
                strokeWidth="2.5"
                strokeDasharray="6,6"
                className="animate-pulse"
              />
              <circle cx={line.x1} cy={line.y1} r="4" fill="#D1495B" />
              <circle cx={line.x2} cy={line.y2} r="4" fill="#D1495B" />
            </g>
          ))}
        </svg>

        {/* Incorrect Match Banner */}
        <AnimatePresence>
          {wrongMatch && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-paper-50 border-2 border-rosewood-500/80 px-6 py-3 rounded-2xl shadow-xl text-center max-w-md w-[90%]"
            >
              <p className="font-serif font-bold text-rosewood-600 text-lg">Almost...</p>
              <p className="font-handwriting text-sepia-900 text-base">
                That's not quite where this memory belongs.
              </p>
              <p className="font-handwriting text-xs text-rosewood-500 mt-0.5 font-bold">
                Some memories deserve another look. ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Two Column Interactive Board */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start z-10 relative">
          {/* Column 1: Polaroid Photos */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-semibold text-sepia-900 border-b border-paper-300 pb-2 flex items-center gap-2">
              <span>🖼️</span> Polaroids
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
              {shuffledPhotos.map((photo, index) => {
                const isMatched = matchedIds.includes(photo.id);
                const isSelected = selectedPhotoId === photo.id;
                const isShaking = shakingPhotoId === photo.id;
                const rotation = (index % 3 - 1) * 3;

                return (
                  <motion.div
                    key={`photo-${photo.id}`}
                    ref={(el) => (photoRefs.current[photo.id] = el)}
                    animate={isShaking ? { x: [-8, 8, -8, 8, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    className={`relative ${isMatched ? 'opacity-90' : ''}`}
                  >
                    <PolaroidCard
                      id={photo.id}
                      rotation={rotation}
                      isMatched={isMatched}
                      isSelected={isSelected}
                      onClick={() => {
                        if (isMatched) return;
                        setSelectedPhotoId(photo.id);
                      }}
                    />
                    {isMatched && (
                      <div className="absolute top-2 right-2 z-30 bg-emerald-500 text-white rounded-full p-1 shadow-md">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Memory Hints Cards */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-semibold text-sepia-900 border-b border-paper-300 pb-2 flex items-center gap-2">
              <span>📜</span> Memory Hints
            </h3>
            <div className="space-y-3">
              {shuffledCards.map((card) => {
                const isMatched = matchedIds.includes(card.id);
                const isSelected = selectedCardId === card.id;
                const isShaking = shakingCardId === card.id;

                return (
                  <motion.div
                    key={`card-${card.id}`}
                    ref={(el) => (cardRefs.current[card.id] = el)}
                    animate={isShaking ? { x: [-8, 8, -8, 8, 0] } : {}}
                    transition={{ duration: 0.4 }}
                    onClick={() => {
                      if (isMatched) return;
                      setSelectedCardId(card.id);
                    }}
                    className={`p-4 rounded-lg border transition-all cursor-pointer select-none relative ${
                      isMatched
                        ? 'bg-paper-200/60 border-emerald-500/40 opacity-80'
                        : isSelected
                        ? 'bg-paper-50 border-rosewood-500 ring-2 ring-rosewood-500/30 shadow-md'
                        : 'bg-paper-50 hover:bg-paper-50/90 border-paper-300 shadow-sm hover:shadow'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{card.icon}</span>
                        <p className="font-handwriting text-lg text-sepia-900 font-semibold leading-snug">
                          {card.hint}
                        </p>
                      </div>
                      {isMatched && (
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-medium px-2 py-0.5 rounded-full">
                          Matched
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Completion Modal Overlay */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-paper-100/90 backdrop-blur-md flex items-center justify-center p-4 text-center"
            >
              <div className="max-w-md w-full bg-paper-50 border border-paper-300 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
                <HeartDoodle className="w-12 h-12 text-rosewood-500 mx-auto mb-3 animate-bounce" />
                <h3 className="font-serif text-3xl font-bold text-sepia-900">
                  You Remembered! ❤️
                </h3>
                <p className="font-handwriting text-xl text-rosewood-600 mt-2">
                  Collecting our favourite memories...
                </p>

                {/* Animated Memory Icons */}
                <div className="flex justify-center gap-2 text-2xl my-6">
                  {['🌻', '🎵', '🪔', '🎂', '🛍', '🌙', '🚗'].map((emoji, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ scale: 0, y: 10 }}
                      animate={{ scale: [0, 1.2, 1], y: 0 }}
                      transition={{ delay: idx * 0.15 }}
                    >
                      {emoji}
                    </motion.span>
                  ))}
                </div>

                <div className="w-full bg-paper-200 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    className="bg-rosewood-500 h-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 4.5, ease: 'linear' }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PaperBackground>
  );
};