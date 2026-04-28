import { useEffect, useMemo, useState } from 'react';
import LevelOne from './components/LevelOne';
import LevelTwo from './components/LevelTwo';
import StarCounter from './components/StarCounter';
import { levelOneQuestions } from './data/gameData';

const cheerTexts = ['Great job! 🌟', 'Awesome! 🎉', 'You are amazing! ⭐'];

function App() {
  const [stars, setStars] = useState(0);
  const [level, setLevel] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [feedback, setFeedback] = useState('');

  const encouragement = useMemo(() => cheerTexts[Math.floor(Math.random() * cheerTexts.length)], [stars]);

  const speakWord = (word) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const playCheerSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(520, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(860, audioContext.currentTime + 0.25);

    gainNode.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.2, audioContext.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.4);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.4);
  };

  const reward = () => {
    setStars((s) => s + 1);
    setFeedback(encouragement);
    playCheerSound();
    setTimeout(() => setFeedback(''), 1300);
  };

  const handleLevelOneAnswer = (isCorrect) => {
    if (!isCorrect) {
      setFeedback('Try again 💪');
      setTimeout(() => setFeedback(''), 1000);
      return;
    }

    reward();

    if (currentQuestion < levelOneQuestions.length - 1) {
      setCurrentQuestion((q) => q + 1);
    } else {
      setLevel(2);
      setFeedback('Level 2 unlocked! 🚀');
      setTimeout(() => setFeedback(''), 1200);
    }
  };

  const handleLevelTwoCorrect = () => {
    reward();
  };

  useEffect(() => {
    if (level === 1) {
      speakWord(levelOneQuestions[currentQuestion].promptWord);
    }
  }, [level, currentQuestion]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 via-sky-100 to-emerald-100 px-4 py-6 text-slate-700">
      <header className="mb-6 flex flex-col items-center gap-4 text-center">
        <h1 className="text-4xl font-black text-fuchsia-500 md:text-5xl">Kids English Adventure</h1>
        <p className="max-w-2xl text-lg font-semibold text-slate-600">
          Tap, listen, and match! No ads. No login. No personal data collection.
        </p>
        <StarCounter stars={stars} />
      </header>

      {level === 1 ? (
        <LevelOne
          currentIndex={currentQuestion}
          onAnswer={handleLevelOneAnswer}
          onSpeakWord={speakWord}
          feedback={feedback}
        />
      ) : (
        <LevelTwo onWin={handleLevelTwoCorrect} onSpeakWord={speakWord} feedback={feedback} />
      )}

      <footer className="mt-6 text-center text-base font-semibold text-slate-500">
        Made for early learners (age 5+) with big buttons and calm colors.
      </footer>
    </main>
  );
}

export default App;
