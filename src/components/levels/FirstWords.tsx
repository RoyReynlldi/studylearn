import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, ArrowRight, Home, Star } from 'lucide-react';
import { speak } from '../../utils/audio';
import { useProgress } from '../../context/ProgressContext';
import { svgDataUrlForLabel } from '../../utils/image';
import { FIRST_WORDS } from '../../constants/strings';
const words = FIRST_WORDS;

interface FirstWordsProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function FirstWords({ onComplete, onBack }: FirstWordsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const { addStars } = useProgress();

  const currentWord = words[currentIndex];

  const handleWordClick = () => {
    speak(currentWord.word);
    addStars(2);
  };

  const handleLetterClick = (letter: string) => {
    speak(letter);
  };

  const handleNext = () => {
    setShowHint(false);
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      addStars(5);
    } else {
      addStars(20);
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bubblegum via-mint to-sky p-8">
      <div className="max-w-5xl mx-auto">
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
              {currentIndex + 1} / {words.length}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Star className="w-12 h-12 text-sunshine fill-sunshine" />
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">Kata Pertama!</h1>
            <Star className="w-12 h-12 text-sunshine fill-sunshine" />
          </div>
          <p className="text-2xl text-white/90">Ketuk huruf untuk mendengarnya, lalu kata!</p>
        </motion.div>

        <motion.div
          key={currentIndex}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-12"
        >
          <motion.div
            className="text-9xl mb-8 flex items-center justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <img src={svgDataUrlForLabel(currentWord.word)} alt={currentWord.word} className="w-36 h-24 rounded-md shadow" />
          </motion.div>

          <motion.button
            onClick={() => setShowHint(!showHint)}
            className="bg-white/80 backdrop-blur px-6 py-3 rounded-full text-xl text-gray-700 mb-8 hover:bg-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {showHint ? currentWord.hint : '💡 Tampilkan Petunjuk'}
          </motion.button>

          <div className="flex justify-center gap-4 mb-8">
            {currentWord.word.split('').map((letter, index) => (
              <motion.button
                key={index}
                onClick={() => handleLetterClick(letter)}
                className={`${currentWord.color} w-24 h-32 rounded-bubble shadow-2xl font-bold text-6xl text-white hover:shadow-3xl transition-all`}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -10 }}
                whileTap={{ scale: 0.95 }}
              >
                {letter}
              </motion.button>
            ))}
          </div>

          <motion.button
            onClick={handleWordClick}
            className="bg-white px-16 py-8 rounded-bubble shadow-2xl font-bold text-5xl text-transparent bg-clip-text bg-gradient-to-br from-purple-magic to-bubblegum hover:shadow-3xl transition-all inline-flex items-center gap-6"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Volume2 className="w-12 h-12 text-purple-magic" />
            {currentWord.word}
          </motion.button>
        </motion.div>

        <div className="flex justify-center">
          <motion.button
            onClick={handleNext}
            className="bg-bubblegum px-12 py-6 rounded-bubble shadow-2xl font-bold text-3xl text-white flex items-center gap-4 hover:shadow-3xl transition-all"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            {currentIndex === words.length - 1 ? 'Selesai!' : 'Lanjut'}
            <ArrowRight className="w-8 h-8" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
