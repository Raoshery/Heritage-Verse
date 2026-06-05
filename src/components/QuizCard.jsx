import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function QuizCard({ questionData, currentIdx, total, onNext, onPrev }) {
  const [selectedAns, setSelectedAns] = useState(null);

  return (
    <div className="bg-museumCard border border-goldFrame p-8 rounded-sm font-sans relative flex flex-col justify-between h-[400px]">
      <div>
        <div className="flex justify-between items-center mb-6">
          <span className="text-xs uppercase tracking-[0.2em] text-museumGold font-bold">Question {currentIdx + 1} of {total}</span>
          <div className="w-12 h-12 rounded-full border border-goldFrame flex items-center justify-center text-xs text-museumGold font-mono">18s</div>
        </div>
        <h3 className="font-serif text-xl text-museumText mb-6">{questionData.question}</h3>
        
        <div className="grid grid-cols-1 gap-3">
          {questionData.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelectedAns(i)}
              className={`w-full text-left p-3.5 text-xs tracking-wide border rounded-sm transition-all ${
                selectedAns === i 
                  ? 'bg-museumGold/10 border-museumGold text-museumGold' 
                  : 'bg-museumBg border-goldFrame text-museumMuted hover:border-museumText'
              }`}
            >
              <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-6 pt-4 border-t border-goldFrame/20">
        <button onClick={onPrev} disabled={currentIdx === 0} className="px-4 py-2 border border-goldFrame text-xs uppercase tracking-wider text-museumMuted disabled:opacity-20 hover:bg-museumBg">Previous</button>
        <button onClick={() => { setSelectedAns(null); onNext(); }} className="px-5 py-2 bg-museumGold text-museumBg text-xs font-semibold uppercase tracking-wider hover:bg-museumLightGold">Next Question</button>
      </div>
    </div>
  );
}