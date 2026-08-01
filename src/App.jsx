import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LandingPage } from './pages/LandingPage';
import { GamePage } from './pages/GamePage';
import { ScrapbookPage } from './pages/ScrapbookPage';
import { LetterPage } from './pages/LetterPage';
import { AudioPlayer } from './components/AudioPlayer';

export const App = () => {
  const location = useLocation();

  return (
    <>
      <AudioPlayer />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/scrapbook" element={<ScrapbookPage />} />
          <Route path="/letter" element={<LetterPage />} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

export default App;