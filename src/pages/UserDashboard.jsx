import React from 'react';
import Sidebar from '../components/Sidebar';
import DashboardStats from '../components/DashboardStats';
import { useMuseum } from '../context/MuseumContext';

export default function UserDashboard() {
  const { userScore } = useMuseum();

  const userStats = [
    { label: "Favorites Saved", value: userScore.favoritesSaved || 24 },
    { label: "Quizzes Completed", value: userScore.quizzesCompleted },
    { label: "Badges Earned", value: userScore.badges },
    { label: "Total Points", value: userScore.points }
  ];

  return (
    <div className="flex bg-museumBg min-h-screen text-museumText">
      <Sidebar mode="user" />
      <main className="flex-grow pt-24 px-8 pb-12 space-y-8 font-sans">
        <div className="bg-gradient-to-r from-museumCard to-museumBg border border-goldFrame p-8 rounded-sm">
          <h1 className="font-serif text-3xl text-museumText">Welcome Back</h1>
          <p className="text-xs text-museumMuted mt-1.5">Here is your historical curation interface tracking status overview metrics.</p>
        </div>

        <DashboardStats items={userStats} />

        <div>
          <h3 className="font-serif text-xl text-museumText mb-4">Continue Exploring</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['Mughal Empire', 'Ancient Egypt', 'Islamic Art', 'Greek Civilization'].map((civ, idx) => (
              <div key={idx} className="p-4 bg-museumCard border border-goldFrame rounded-sm text-center">
                <span className="text-xs font-serif text-museumGold font-bold block">{civ}</span>
                <p className="text-[10px] text-museumMuted mt-1 uppercase tracking-wider">Gallery View Open</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}