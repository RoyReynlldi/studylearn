import { motion } from 'framer-motion';
import { Star, Lock, BookOpen, Volume2, Sparkles, Home } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { LEVELS, APP } from '../constants/strings';

interface Level {
  id: number;
  name: string;
  description: string;
  icon: any;
  color: string;
  position: { top: string; left: string };
}

const levels: Level[] = LEVELS.map((l) => {
  let icon = BookOpen;
  if (l.id === 2) icon = Sparkles;
  if (l.id === 3) icon = Volume2;
  if (l.id === 4) icon = Star;
  return { ...l, icon } as Level;
});

interface DashboardProps {
  onSelectLevel: (levelId: number) => void;
}

export default function Dashboard({ onSelectLevel }: DashboardProps) {
  const { progress } = useProgress();

  const isLevelUnlocked = (levelId: number) => {
    if (levelId === 1) return true;
    return progress.completedLevels.includes(levelId - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky via-purple-magic to-bubblegum relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-bubblegum rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-sunshine rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 w-36 h-36 bg-mint rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 p-8">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {APP.title}
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="bg-white/90 backdrop-blur px-8 py-4 rounded-bubble shadow-2xl">
              <div className="flex items-center gap-3">
                <Star className="w-8 h-8 text-sunshine fill-sunshine" />
                <span className="text-3xl font-bold text-gray-800">{progress.totalStars}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative max-w-6xl mx-auto h-[600px]">
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#4A90E2', stopOpacity: 0.6 }} />
                <stop offset="100%" style={{ stopColor: '#FF1493', stopOpacity: 0.6 }} />
              </linearGradient>
            </defs>
            <motion.path
              d="M 20% 60% Q 30% 50%, 40% 45% T 60% 30% T 75% 15%"
              stroke="url(#pathGradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="20,10"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          </svg>

          {levels.map((level, index) => {
            const isUnlocked = isLevelUnlocked(level.id);
            const isCompleted = progress.completedLevels.includes(level.id);
            const Icon = level.icon;

            return (
              <motion.div
                key={level.id}
                className="absolute"
                style={{
                  top: level.position.top,
                  left: level.position.left,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 10,
                }}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.2, type: 'spring', stiffness: 200 }}
              >
                <motion.button
                  onClick={() => isUnlocked && onSelectLevel(level.id)}
                  disabled={!isUnlocked}
                  className={`relative ${level.color} ${
                    isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                  } p-8 rounded-bubble shadow-2xl hover:shadow-3xl transition-all duration-300`}
                  whileHover={isUnlocked ? { scale: 1.1, rotate: 5 } : {}}
                  whileTap={isUnlocked ? { scale: 0.95 } : {}}
                >
                  {isCompleted && (
                    <motion.div
                      className="absolute -top-4 -right-4 bg-sunshine rounded-full p-3 shadow-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      transition={{ delay: 0.5, type: 'spring' }}
                    >
                      <Star className="w-8 h-8 text-white fill-white" />
                    </motion.div>
                  )}

                  <div className="flex flex-col items-center gap-3">
                    {isUnlocked ? (
                      <Icon className="w-16 h-16 text-white" />
                    ) : (
                      <Lock className="w-16 h-16 text-white" />
                    )}
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-white drop-shadow-md">
                        {level.name}
                      </h3>
                      <p className="text-sm text-white/90">{level.description}</p>
                    </div>
                  </div>
                </motion.button>

                {!isUnlocked && (
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-gray-700 whitespace-nowrap shadow-lg">
                    Selesaikan level sebelumnya!
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
