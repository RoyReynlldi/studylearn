import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, ArrowRight, Home, Check } from 'lucide-react';
import { speak } from '../../utils/audio';
import { svgDataUrlForLabel } from '../../utils/image';
import { useProgress } from '../../context/ProgressContext';

const syllables = [
  { parts: ['Ba', 'bi'], full: 'Babi', color: 'bg-sunshine' },
  { parts: ['Bu', 'ku'], full: 'Buku', color: 'bg-bubblegum' },
  { parts: ['Ma', 'ta'], full: 'Mata', color: 'bg-mint' },
  { parts: ['Ka', 'mi'], full: 'Kami', color: 'bg-purple-magic' },
  { parts: ['Cu', 'cu'], full: 'Cucu', color: 'bg-orange-pop' },
  { parts: ['Pa', 'pa'], full: 'Papa', color: 'bg-sky' },
];

interface SyllableBridgeProps {
  onComplete: () => void;
  onBack: () => void;
}

export default function SyllableBridge({ onComplete, onBack }: SyllableBridgeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState<boolean[]>([false, false]);
  const { addStars } = useProgress();

  const currentSyllable = syllables[currentIndex];

  const handlePartClick = (index: number) => {
    const newRevealed = [...revealed];
    newRevealed[index] = true;
    setRevealed(newRevealed);
    speak(currentSyllable.parts[index]);
    addStars(1);
  };

  const handleFullWordClick = () => {
    speak(currentSyllable.full);
  };

  const handleNext = () => {
    setRevealed([false, false]);
    if (currentIndex < syllables.length - 1) {
      setCurrentIndex(currentIndex + 1);
      addStars(3);
    } else {
      addStars(10);
      onComplete();
    }
  };

  const allRevealed = revealed.every((r) => r);

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint via-bubblegum to-sky p-8">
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
              {currentIndex + 1} / {syllables.length}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
            Jembatan Suku Kata!
          </h1>
          <p className="text-2xl text-white/90">Ketuk bagian untuk merangkai kata</p>
        </motion.div>

        <div className="flex justify-center items-center gap-8 mb-12">
          {currentSyllable.parts.map((part, index) => (
            <motion.div key={index}>
              <motion.button
                onClick={() => !revealed[index] && handlePartClick(index)}
                className={`${currentSyllable.color} ${
                  revealed[index] ? 'opacity-100' : 'opacity-60'
                } w-40 h-40 rounded-bubble shadow-2xl font-bold text-6xl text-white hover:shadow-3xl transition-all relative`}
                initial={{ x: index === 0 ? -100 : 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: revealed[index] ? 1 : 1.1 }}
                whileTap={{ scale: revealed[index] ? 1 : 0.95 }}
                disabled={revealed[index]}
              >
                {part}
                {revealed[index] && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg"
                  >
                    <Check className="w-8 h-8 text-green-500" />
                  </motion.div>
                )}
                {!revealed[index] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-bubble">
                    <Volume2 className="w-12 h-12 text-white" />
                  </div>
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {allRevealed && (
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="flex flex-col items-center gap-6 mb-12"
          >
            <div className="text-4xl text-white font-bold">Gabungkan jadi kata!</div>
            <motion.button
              onClick={handleFullWordClick}
              className="bg-white px-16 py-8 rounded-bubble shadow-2xl font-bold text-7xl text-transparent bg-clip-text bg-gradient-to-br from-purple-magic to-bubblegum hover:shadow-3xl transition-all flex items-center gap-6"
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Volume2 className="w-12 h-12 text-purple-magic" />
              <img src={svgDataUrlForLabel(currentSyllable.full)} alt={currentSyllable.full} className="w-28 h-16 rounded-md shadow" />
              {currentSyllable.full}
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.button
                onClick={handleNext}
                className="bg-sunshine px-12 py-6 rounded-bubble shadow-2xl font-bold text-3xl text-white flex items-center gap-4 hover:shadow-3xl transition-all"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentIndex === syllables.length - 1 ? 'Selesai!' : 'Lanjut'}
                <ArrowRight className="w-8 h-8" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {!allRevealed && (
          <div className="text-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-3xl text-white font-bold"
            >
              Ketuk kedua bagian untuk melanjutkan!
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
