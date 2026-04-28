import { useMemo } from 'react';
import { levelOneQuestions } from '../data/gameData';

export default function LevelOne({ currentIndex, onAnswer, onSpeakWord, feedback }) {
  const question = useMemo(() => levelOneQuestions[currentIndex], [currentIndex]);

  return (
    <section className="mx-auto w-full max-w-5xl rounded-3xl bg-white/90 p-6 shadow-xl">
      <h2 className="mb-4 text-center text-3xl font-extrabold text-purple-500">Level 1: Listen and Tap</h2>
      <div className="mb-4 flex justify-center">
        <button
          onClick={() => onSpeakWord(question.promptWord)}
          className="rounded-full bg-indigo-400 px-8 py-4 text-2xl font-bold text-white shadow-md transition hover:scale-105"
          aria-label={`Play ${question.promptWord}`}
        >
          🔊 Play Word
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {question.choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => onAnswer(choice.word === question.promptWord)}
            className="rounded-3xl border-4 border-pink-100 bg-pink-50 p-6 text-center text-4xl shadow transition hover:scale-105 active:scale-95"
          >
            <div className="mb-2 text-7xl">{choice.emoji}</div>
            <div className="text-2xl font-bold text-pink-500">{choice.word}</div>
          </button>
        ))}
      </div>

      {feedback && <p className="mt-4 text-center text-2xl font-bold text-green-500">{feedback}</p>}
    </section>
  );
}
