import React, { useState } from 'react';
import QuizCard from '../components/QuizCard';

const quizData = [
  { question: "Which civilization is known for the architectural execution of the Pyramids of Giza?", options: ["Indus Valley Civilization", "Ancient Egypt", "Greek Civilization", "Roman Empire"] },
  { question: "The Taj Mahal building complex was organized under which prominent imperial crown dynasty?", options: ["Ottoman Empire", "Mughal Empire", "Safavid Empire", "Sassanid Empire"] }
];

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [category, setCategory] = useState('Ancient Egypt');

  const categories = ['Ancient Egypt', 'Mughal Empire', 'Indus Valley', 'Greek Civilization', 'Islamic Art', 'General Knowledge'];

  return (
    <div className="bg-museumBg min-h-screen pt-24 px-12 pb-16 max-w-7xl mx-auto font-sans flex gap-8">
      <div className="w-64 flex-shrink-0">
        <h3 className="text-xs uppercase tracking-[0.2em] text-museumGold font-bold mb-4">Quiz Categories</h3>
        <div className="space-y-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`w-full text-left px-4 py-3 text-xs rounded-sm border transition-all ${
                category === cat 
                  ? 'border-museumGold bg-museumGold/10 text-museumGold font-bold' 
                  : 'border-goldFrame text-museumMuted hover:border-museumText bg-museumCard'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow max-w-2xl">
        <QuizCard 
          questionData={quizData[currentIdx] || quizData[0]} 
          currentIdx={currentIdx} 
          total={quizData.length} 
          onNext={() => setCurrentIdx(prev => Math.min(quizData.length - 1, prev + 1))}
          onPrev={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
        />
      </div>
    </div>
  );
}