import { useState } from 'react';
import Dashboard from './components/Dashboard';
import AlphabetFun from './components/levels/AlphabetFun';
import VowelPower from './components/levels/VowelPower';
import SyllableBridge from './components/levels/SyllableBridge';
import FirstWords from './components/levels/FirstWords';
import RewardModal from './components/RewardModal';
import TalkingMascot from './components/TalkingMascot';
import { MASCOT_MESSAGES, LOCALIZED } from './constants/strings';
import { useProgress } from './context/ProgressContext';

type Screen = 'dashboard' | 'level1' | 'level2' | 'level3' | 'level4';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [showReward, setShowReward] = useState(false);
  const [rewardData, setRewardData] = useState({ stars: 0, message: '' });
  const { completeLevel } = useProgress();

  const handleLevelComplete = (levelId: number, stars: number, message: string) => {
    completeLevel(levelId);
    setRewardData({ stars, message });
    setShowReward(true);
  };

  const handleRewardClose = () => {
    setShowReward(false);
    setCurrentScreen('dashboard');
  };

  const mascotMessages: Record<Screen, string> = {
    dashboard: MASCOT_MESSAGES.dashboard,
    level1: MASCOT_MESSAGES.level1,
    level2: MASCOT_MESSAGES.level2,
    level3: MASCOT_MESSAGES.level3,
    level4: MASCOT_MESSAGES.level4,
  };

  return (
    <>
      {currentScreen === 'dashboard' && (
        <Dashboard onSelectLevel={(levelId) => setCurrentScreen(`level${levelId}` as Screen)} />
      )}

      {currentScreen === 'level1' && (
        <AlphabetFun
          onComplete={() => handleLevelComplete(1, 15, 'Hebat! Kamu belajar alfabet!')}
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'level2' && (
        <VowelPower
          onComplete={() => handleLevelComplete(2, 20, 'Fantastis! Kamu menguasai vokal!')}
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'level3' && (
        <SyllableBridge
          onComplete={() => handleLevelComplete(3, 25, 'Luar biasa! Kamu menyusun suku kata!')}
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'level4' && (
        <FirstWords
          onComplete={() => handleLevelComplete(4, 30, 'Hebat! Kamu bisa membaca kata!')}
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      <TalkingMascot message={mascotMessages[currentScreen]} />

      <RewardModal
        show={showReward}
        onClose={handleRewardClose}
        stars={rewardData.stars}
        message={rewardData.message}
      />
    </>
  );
}

export default App;
