import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ProgressData {
  completedLevels: number[];
  totalStars: number;
  currentLevel: number;
}

interface ProgressContextType {
  progress: ProgressData;
  completeLevel: (levelId: number) => void;
  addStars: (count: number) => void;
  setCurrentLevel: (levelId: number) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressData>({
    completedLevels: [],
    totalStars: 0,
    currentLevel: 0,
  });

  const completeLevel = (levelId: number) => {
    setProgress((prev) => ({
      ...prev,
      completedLevels: [...new Set([...prev.completedLevels, levelId])],
    }));
  };

  const addStars = (count: number) => {
    setProgress((prev) => ({
      ...prev,
      totalStars: prev.totalStars + count,
    }));
  };

  const setCurrentLevel = (levelId: number) => {
    setProgress((prev) => ({
      ...prev,
      currentLevel: levelId,
    }));
  };

  return (
    <ProgressContext.Provider value={{ progress, completeLevel, addStars, setCurrentLevel }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
