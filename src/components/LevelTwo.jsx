import { useMemo, useState } from 'react';
import { pairItems } from '../data/gameData';

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

export default function LevelTwo({ onWin, onSpeakWord, feedback }) {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const words = useMemo(() => shuffle(pairItems), []);

  const checkPair = (item) => {
    if (!selectedLetter) return;

    if (selectedLetter === item.letter) {
      onWin();
      onSpeakWord(item.word);
    }

    setSelectedLetter(null);
  };

  return (
    <section className="mx-auto w-full max-w-5xl rounded-3xl bg-white/90 p-6 shadow-xl">
      <h2 className="mb-4 text-center text-3xl font-extrabold text-sky-500">Level 2: Match Letters</h2>

      <div className="mb-8 grid grid-cols-4 gap-3">
        {pairItems.map((item) => (
          <button
            key={item.letter}
            onClick={() => setSelectedLetter(item.letter)}
            className={`rounded-2xl p-6 text-4xl font-bold shadow transition hover:scale-105 ${
              selectedLetter === item.letter ? 'bg-yellow-200 text-yellow-800' : 'bg-blue-100 text-blue-600'
            }`}
          >
            {item.letter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {words.map((item) => (
          <button
            key={item.word}
            onClick={() => checkPair(item)}
            className="rounded-3xl border-4 border-teal-100 bg-teal-50 p-4 text-center shadow transition hover:scale-105 active:scale-95"
          >
            <div className="text-6xl">{item.emoji}</div>
            <p className="mt-2 text-2xl font-bold text-teal-600">{item.word}</p>
          </button>
        ))}
      </div>

      {feedback && <p className="mt-4 text-center text-2xl font-bold text-green-500">{feedback}</p>}
    </section>
  );
}
