import React, { useState } from 'react';
import { DEFAULT_PHOTOS } from '../data/photos';
import { Tape } from './DoodleIcons';

export const PolaroidCard = ({ 
  id, 
  title, 
  caption, 
  rotation = 0, 
  isMatched = false, 
  isSelected = false, 
  onClick, 
  className = '',
  showTape = true
}) => {
  const photoConfig = DEFAULT_PHOTOS.find((p) => p.id === id);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const handleImageError = () => {
    if (photoConfig && candidateIndex < photoConfig.candidates.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setHasError(true);
    }
  };

  const currentSrc = photoConfig ? photoConfig.candidates[candidateIndex] : `/photos/${id}.jpg`;

  return (
    <div
      onClick={onClick}
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`relative group cursor-pointer transition-all duration-300 select-none ${
        isSelected ? 'scale-105 z-30 ring-4 ring-rosewood-500/50 rounded-lg' : ''
      } ${isMatched ? 'ring-2 ring-emerald-500/60 rounded-lg' : ''} ${className}`}
    >
      {/* Top Masking Tape */}
      {showTape && (
        <Tape className="w-24 absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-20 pointer-events-none" />
      )}

      {/* Polaroid Container */}
      <div className="bg-paper-50 p-3 pb-5 rounded-sm shadow-polaroid hover:shadow-polaroid-hover transition-shadow border border-paper-300/60">
        {/* Photo Container - Using object-contain so full photo shows */}
        <div className="relative min-h-[220px] max-h-[340px] w-full bg-paper-200/60 overflow-hidden rounded-xs border border-sepia-900/10 flex items-center justify-center p-1">
          {!hasError ? (
            <img
              src={currentSrc}
              alt={title || `Memory ${id}`}
              onError={handleImageError}
              className="w-full h-full max-h-[320px] object-contain rounded-xs transition-transform duration-500 group-hover:scale-102"
            />
          ) : (
            <div className="w-full h-full min-h-[200px] p-4 flex flex-col items-center justify-center bg-gradient-to-br from-paper-200 to-paper-300 text-sepia-800 text-center">
              <span className="text-3xl mb-2">{photoConfig?.fallbackIcon || '📸'}</span>
              <p className="font-handwriting text-lg leading-tight font-bold">
                {photoConfig?.fallbackText || `Memory #${id}`}
              </p>
              <p className="text-[10px] text-sepia-500 mt-1 uppercase tracking-widest font-sans">
                Photo {id}
              </p>
            </div>
          )}

          {/* Soft Vintage Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-sepia-900/5 via-transparent to-rosewood-500/5 pointer-events-none" />
        </div>

        {/* Polaroid Footer Text */}
        {(title || caption) && (
          <div className="mt-3 text-center px-1">
            {title && (
              <h4 className="font-handwriting text-xl font-bold text-sepia-900 leading-tight">
                {title}
              </h4>
            )}
            {caption && (
              <p className="font-handwriting text-sm text-sepia-800/80 mt-1 whitespace-pre-line leading-snug">
                {caption}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};