import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, ArrowRight, Home, Sparkles } from 'lucide-react';
import { speak } from '../../utils/audio';
import { useProgress } from '../../context/ProgressContext';
import { svgDataUrlForLabel } from '../../utils/image';

const vowels = [
  { letter: 'A', sound: 'a', color: 'bg-sunshine', example: '🍎 Apel', word: 'apel' },
  { letter: 'I', sound: 'i', color: 'bg-purple-magic', example: '🐟 Ikan', word: 'ikan' },
  { letter: 'U', sound: 'u', color: 'bg-bubblegum', example: '🐍 Ular', word: 'ular' },
  { letter: 'E', sound: 'e', color: 'bg-mint', example: '🥚 Telur', word: 'telur' },
  { letter: 'O', sound: 'o', color: 'bg-orange-pop', example: '🧑 Orang', word: 'orang' },
];

interface VowelPowerProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function VowelPower({ onComplete, onBack }: VowelPowerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedVowels, setSelectedVowels] = useState<string[]>([]);
  const { addStars } = useProgress();

  const currentVowel = vowels[currentIndex];

  const handleVowelClick = (letter: string) => {
    speak(`${letter}. ${vowels.find((v) => v.letter === letter)?.sound}`);
    if (!selectedVowels.includes(letter)) {
      setSelectedVowels([...selectedVowels, letter]);
      addStars(2);
    }
  };

  const handleNext = () => {
    if (currentIndex < vowels.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      addStars(10);
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky via-purple-magic to-bubblegum p-8">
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
              {currentIndex + 1} / {vowels.length}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-sunshine" />
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">Kekuatan Vokal!</h1>
            <Sparkles className="w-12 h-12 text-sunshine" />
          </div>
          <p className="text-2xl text-white/90">Ketuk vokal untuk mendengar bunyinya</p>
        </motion.div>

        <motion.div
          key={currentIndex}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`${currentVowel.color} rounded-bubble shadow-2xl p-12 mb-8`}
        >
          <div className="text-center">
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className="text-9xl font-bold text-white mb-6 drop-shadow-lg"
            >
              {currentVowel.letter}
            </motion.div>

            <motion.button
              onClick={() => speak(`${currentVowel.letter}. ${currentVowel.sound}`)}
              className="bg-white px-8 py-4 rounded-bubble shadow-lg mb-6 inline-flex items-center gap-3 hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Volume2 className="w-8 h-8 text-purple-magic" />
              <span className="text-3xl font-bold text-gray-800">{currentVowel.sound}</span>
            </motion.button>

            <div className="text-5xl text-white mb-4 flex items-center justify-center gap-4">
              <img src={svgDataUrlForLabel(currentVowel.example)} alt={currentVowel.example} className="w-20 h-14 rounded-md shadow" />
              <motion.button
                onClick={() => speak(currentVowel.word)}
                className="bg-white/30 backdrop-blur text-white px-6 py-3 rounded-full text-2xl font-bold hover:bg-white/40 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentVowel.word}
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="mb-8">
          <h3 className="text-3xl font-bold text-white text-center mb-6">
            Semua Vokal
          </h3>
          <div className="flex justify-center gap-4 flex-wrap">
            {vowels.map((vowel, index) => (
              <motion.button
                key={vowel.letter}
                onClick={() => handleVowelClick(vowel.letter)}
                className={`${vowel.color} w-24 h-24 rounded-bubble shadow-lg font-bold text-5xl text-white hover:shadow-xl transition-all relative`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                {vowel.letter}
                {selectedVowels.includes(vowel.letter) && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-sunshine rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
                  >
                    <Sparkles className="w-5 h-5 text-white" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <motion.button
            onClick={handleNext}
            className="bg-white px-12 py-6 rounded-bubble shadow-2xl font-bold text-3xl text-gray-800 flex items-center gap-4 hover:shadow-3xl transition-all"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            {currentIndex === vowels.length - 1 ? 'Selesai!' : 'Lanjut'}
            <ArrowRight className="w-8 h-8" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
