import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { speak } from '../utils/audio';

interface TalkingMascotProps {
  message: string;
  position?: 'left' | 'right';
}

export default function TalkingMascot({ message, position = 'left' }: TalkingMascotProps) {
  const handleSpeak = () => {
    speak(message, 0.9, 1.3);
  };

  return (
    <div
      className={`fixed ${
        position === 'left' ? 'bottom-8 left-8' : 'bottom-8 right-8'
      } z-40 flex items-end gap-4 ${position === 'right' ? 'flex-row-reverse' : ''}`}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="relative"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-32 h-32 bg-gradient-to-br from-sunshine to-orange-pop rounded-full shadow-2xl flex items-center justify-center cursor-pointer"
          onClick={handleSpeak}
        >
          <motion.div
            className="text-6xl"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            🦊
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute -top-2 -right-2 bg-bubblegum rounded-full p-2 shadow-lg"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Volume2 className="w-6 h-6 text-white" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ scale: 0, x: position === 'left' ? -50 : 50 }}
        animate={{ scale: 1, x: 0 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="relative max-w-md"
      >
        <div className="bg-white rounded-bubble shadow-2xl p-6 relative">
          <div
            className={`absolute ${
              position === 'left' ? '-left-4' : '-right-4'
            } bottom-8 w-8 h-8 bg-white transform ${
              position === 'left' ? 'rotate-45' : '-rotate-45'
            }`}
          />
          <p className="text-2xl text-gray-800 font-bold relative z-10">{message}</p>
        </div>
      </motion.div>
    </div>
  );
}
