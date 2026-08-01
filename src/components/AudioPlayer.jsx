import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Gentle royalty-free romantic background ambient track
  const AUDIO_SRC = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=soft-rain-ambient-piano-111154.mp3";

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />
      <button
        onClick={togglePlay}
        className="flex items-center gap-2 px-3.5 py-2 bg-paper-50/90 backdrop-blur-md border border-paper-300 text-sepia-900 rounded-full shadow-lg hover:bg-paper-200 transition-all font-sans text-xs font-medium"
        title={isPlaying ? "Mute Background Music" : "Play Background Music"}
      >
        <Music className={`w-3.5 h-3.5 ${isPlaying ? 'text-rosewood-500 animate-spin' : 'text-sepia-500'}`} style={{ animationDuration: '6s' }} />
        <span>{isPlaying ? "Playing Music" : "Music"}</span>
        {isPlaying ? (
          <Volume2 className="w-4 h-4 text-rosewood-500" />
        ) : (
          <VolumeX className="w-4 h-4 text-sepia-500" />
        )}
      </button>
    </div>
  );
};