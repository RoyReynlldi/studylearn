import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, ArrowRight, Home } from 'lucide-react';
import { speak } from '../../utils/audio';
import { useProgress } from '../../context/ProgressContext';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const letterPhonics: Record<string, string> = {
  A: 'a', B: 'be', C: 'cio', D: 'de', E: 'e', F: 'ef', G: 'ge', H: 'ha',
  I: 'i', J: 'je', K: 'ka', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pe',
  Q: 'ku', R: 'er', S: 'es', T: 'te', U: 'u', V: 've', W: 'we', X: 'eks', Y: 'ye', Z: 'zet',
};

interface AlphabetFunProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function AlphabetFun({ onComplete, onBack }: AlphabetFunProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const { addStars } = useProgress();

  const currentLetter = alphabet[currentIndex];

  const handleLetterClick = () => {
    setFlipped(!flipped);
    if (!flipped) {
      speak(`${currentLetter}. ${letterPhonics[currentLetter]}`);
    }
  };

  const handleNext = () => {
    setFlipped(false);
    if (currentIndex < alphabet.length - 1) {
      setCurrentIndex(currentIndex + 1);
      addStars(1);
    } else {
      addStars(5);
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sunshine via-mint to-bubblegum p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <motion.button
            onClick={onBack}
            className="bg-white/90 backdrop-blur p-4 rounded-bubble shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Home className="w-8 h-8 text-gray-700" />
          </motion.button>

          <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-bubble shadow-lg">
            <p className="text-2xl font-bold text-gray-800">
              {currentIndex + 1} / {alphabet.length}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-2">
            Alfabet Seru!
          </h1>
          <p className="text-2xl text-white/90">Ketuk kartu untuk mendengar bunyi huruf</p>
        </motion.div>

        <div className="flex justify-center mb-8">
          <motion.div
            className="relative w-80 h-96 cursor-pointer"
            onClick={handleLetterClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={flipped ? 'back' : 'front'}
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-white rounded-bubble shadow-2xl flex flex-col items-center justify-center p-8"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {!flipped ? (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-magic to-bubblegum"
                    >
                      {currentLetter}
                    </motion.div>
                    <div className="mt-4 flex items-center gap-2 bg-mint/20 px-6 py-3 rounded-full">
                      <Volume2 className="w-6 h-6 text-purple-magic" />
                      <span className="text-xl font-bold text-gray-700">Ketuk untuk mendengar!</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-7xl font-bold text-gray-800 mb-4">{currentLetter}</div>
                    <div className="text-4xl text-purple-magic font-bold mb-4">
                      {letterPhonics[currentLetter]}
                    </div>
                    <div className="text-2xl text-gray-600">
                      {currentLetter === 'A' && '🍎 Apel'}
                      {currentLetter === 'B' && '🎈 Bola'}
                      {currentLetter === 'C' && '👶 Cio'}
                      {currentLetter === 'D' && '🐑 Domba'}
                      {currentLetter === 'E' && '🦅 Elang'}
                      {currentLetter === 'F' && '📷 Foto'}
                      {currentLetter === 'G' && '🐘 Gajah'}
                      {currentLetter === 'H' && '🏠 Rumah'}
                      {currentLetter === 'I' && '🐟 Ikan'}
                      {currentLetter === 'J' && '🧥 Jaket'}
                      {currentLetter === 'K' && '🚂 Kereta'}
                      {currentLetter === 'L' && '🦁 Singa'}
                      {currentLetter === 'M' && '🚗 Mobil'}
                      {currentLetter === 'N' && '🍚 Nasi'}
                      {currentLetter === 'O' && '🧑 Orang'}
                      {currentLetter === 'P' && '🍌 Pisang'}
                      {currentLetter === 'Q' && '📖 Quran'}
                      {currentLetter === 'R' && '🌈 Pelangi'}
                      {currentLetter === 'S' && '🏫 Sekolah'}
                      {currentLetter === 'T' && '🎩 Topi'}
                      {currentLetter === 'U' && '🐍 Ular'}
                      {currentLetter === 'V' && '🏺 Vas'}
                      {currentLetter === 'W' && '⏰ Waktu'}
                      {currentLetter === 'X' && '🎼 Xilofon'}
                      {currentLetter === 'Y' && '🪀 Yoyo'}
                      {currentLetter === 'Z' && '🦓 Zebra'}
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="flex justify-center">
          <motion.button
            onClick={handleNext}
            className="bg-white px-12 py-6 rounded-bubble shadow-2xl font-bold text-3xl text-gray-800 flex items-center gap-4 hover:shadow-3xl transition-all"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            {currentIndex === alphabet.length - 1 ? 'Selesai!' : 'Lanjut'}
            <ArrowRight className="w-8 h-8" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
