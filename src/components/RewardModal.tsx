import { motion } from 'framer-motion';
import { Star, Sparkles, Trophy } from 'lucide-react';
import { useEffect } from 'react';
import { speak, playSuccessSound } from '../utils/audio';

interface RewardModalProps {
  show: boolean;
  onClose: () => void;
  stars: number;
  message: string;
}

const confettiColors = ['#FFD93D', '#FF6B9D', '#95E1D3', '#6BCF7F', '#9B72F2'];

export default function RewardModal({ show, onClose, stars, message }: RewardModalProps) {
  useEffect(() => {
    if (show) {
      playSuccessSound();
      speak(`Hebat! Kamu mendapatkan ${stars} bintang!`);
    }
  }, [show, stars]);

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-8"
      onClick={onClose}
    >
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 rounded-full"
          style={{
            backgroundColor: confettiColors[i % confettiColors.length],
            left: '50%',
            top: '50%',
          }}
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0.5],
            x: (Math.random() - 0.5) * 800,
            y: Math.random() * 600 - 300,
            rotate: Math.random() * 360,
          }}
          transition={{
            duration: 2,
            ease: 'easeOut',
            delay: Math.random() * 0.3,
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="bg-white rounded-bubble p-12 shadow-2xl text-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mb-6"
        >
          <Trophy className="w-32 h-32 text-sunshine fill-sunshine mx-auto" />
        </motion.div>

        <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-magic to-bubblegum mb-4">
          {message}
        </h2>

        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          <Sparkles className="w-12 h-12 text-sunshine" />
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.min(stars, 5) }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
              >
                <Star className="w-16 h-16 text-sunshine fill-sunshine" />
              </motion.div>
            ))}
          </div>
          <Sparkles className="w-12 h-12 text-sunshine" />
        </motion.div>

        <motion.div
          className="text-4xl font-bold text-gray-800 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          +{stars} Bintang!
        </motion.div>

        <motion.button
          onClick={onClose}
          className="bg-gradient-to-br from-purple-magic to-bubblegum px-12 py-6 rounded-bubble shadow-lg text-3xl font-bold text-white hover:shadow-xl transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
>\n          Lanjutkan!\n        </motion.button>
      </motion.div>
    </motion.div>
  );
}
