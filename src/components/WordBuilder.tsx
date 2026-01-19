import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { speak } from '../utils/audio';
import { useProgress } from '../context/ProgressContext';
import { svgDataUrlForLabel } from '../utils/image';

interface WordChallenge {
  word: string;
  emoji: string;
  letters: string[];
}

const challenges: WordChallenge[] = [
  { word: 'CAT', emoji: '🐱', letters: ['C', 'A', 'T'] },
  { word: 'DOG', emoji: '🐶', letters: ['D', 'O', 'G'] },
  { word: 'SUN', emoji: '☀️', letters: ['S', 'U', 'N'] },
];

interface WordBuilderProps {
  onComplete: () => void;
}

export default function WordBuilder({ onComplete }: WordBuilderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedLetters, setPlacedLetters] = useState<(string | null)[]>([null, null, null]);
  const [availableLetters, setAvailableLetters] = useState<string[]>([]);
  const { addStars } = useProgress();

  const currentChallenge = challenges[currentIndex];

  useState(() => {
    const shuffled = [...currentChallenge.letters].sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
  });

  const handleLetterDrop = (letter: string, targetIndex: number) => {
    const newPlaced = [...placedLetters];
    newPlaced[targetIndex] = letter;
    setPlacedLetters(newPlaced);
    setAvailableLetters(availableLetters.filter((l) => l !== letter));
    speak(letter);
  };

  const handleReset = () => {
    setPlacedLetters([null, null, null]);
    const shuffled = [...currentChallenge.letters].sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
  };

  const handleNext = () => {
    const isCorrect = placedLetters.join('') === currentChallenge.word;
    if (isCorrect) {
      addStars(10);
      if (currentIndex < challenges.length - 1) {
        setCurrentIndex(currentIndex + 1);
        handleReset();
      } else {
        onComplete();
      }
    }
  };

  const isComplete = placedLetters.every((l) => l !== null);
  const isCorrect = placedLetters.join('') === currentChallenge.word;

  return (
    <div className="min-h-screen bg-gradient-to-br from-bubblegum via-purple-magic to-mint p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
            Word Builder!
          </h1>
          <p className="text-2xl text-white/90">Drag letters to build the word</p>
        <motion.div
          className="text-9xl mb-4"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <img src={svgDataUrlForLabel(currentChallenge.word)} alt={currentChallenge.word} className="w-36 h-24 rounded-md shadow mx-auto mb-4" />
        </motion.div>
          <div className="text-9xl mb-4">{currentChallenge.emoji}</div>
        </motion.div>

        <div className="flex justify-center gap-6 mb-12">
          {placedLetters.map((letter, index) => (
            <motion.div
              key={index}
              className="w-32 h-32 bg-white/30 backdrop-blur rounded-bubble shadow-2xl flex items-center justify-center border-4 border-dashed border-white/50"
              whileHover={{ scale: 1.05 }}
            >
              {letter ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-6xl font-bold text-white"
                >
                  {letter}
                </motion.div>
              ) : (
                <div className="text-4xl text-white/50">?</div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-6 mb-12">
          {availableLetters.map((letter, index) => (
            <motion.div
              key={`${letter}-${index}`}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.7}
              onDragEnd={(_, info) => {
                const dropIndex = placedLetters.findIndex((l) => l === null);
                if (dropIndex !== -1 && Math.abs(info.offset.y) < -100) {
                  handleLetterDrop(letter, dropIndex);
                }
              }}
              className="w-28 h-28 bg-sunshine rounded-bubble shadow-2xl flex items-center justify-center cursor-grab active:cursor-grabbing"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-6xl font-bold text-white">{letter}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <motion.button
            onClick={handleReset}
            className="bg-white/90 backdrop-blur px-8 py-4 rounded-bubble shadow-lg font-bold text-xl text-gray-800 flex items-center gap-3 hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-6 h-6" />
            Reset
          </motion.button>

          {isComplete && (
            <motion.button
              onClick={handleNext}
              className={`${
                isCorrect ? 'bg-sky' : 'bg-gray-400'
              } px-12 py-4 rounded-bubble shadow-2xl font-bold text-xl text-white flex items-center gap-4 hover:shadow-3xl transition-all`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isCorrect ? (
                <>
                  <Sparkles className="w-6 h-6" />
                  {currentIndex === challenges.length - 1 ? 'Finish!' : 'Next Word'}
                  <ArrowRight className="w-6 h-6" />
                </>
              ) : (
                'Try Again!'
              )}
            </motion.button>
          )}
        </div>

        {isComplete && isCorrect && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mt-8"
          >
            <div className="text-5xl text-white font-bold">Perfect!</div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
