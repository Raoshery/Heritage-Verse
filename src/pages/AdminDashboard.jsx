import React from 'react';
import Sidebar from '../components/Sidebar';
import DashboardStats from '../components/DashboardStats';

export default function AdminDashboard() {
  const adminStats = [
    { label: "Total Galleries", value: "20" },
    { label: "Total Artifacts", value: "1000+" },
    { label: "Active Users", value: "5200+" },
    { label: "Quizzes Hosted", value: "50" }
  ];

  const recentArtifacts = [
    { name: "Tutankhamun Mask", gallery: "Ancient Egypt", date: "12 May, 2026" },
    { name: "Mughal Miniature Painting", gallery: "Mughal Empire", date: "11 May, 2026" },
    { name: "Indus Valley Seal", gallery: "Indus Valley", date: "10 May, 2026" },
    { name: "Greek Helmet", gallery: "Greek Civilization", date: "09 May, 2026" }
  ];

  return (
    <div className="flex bg-museumBg min-h-screen text-museumText">
      <Sidebar mode="admin" />
      <main className="flex-grow pt-24 px-8 pb-12 space-y-8 font-sans">
        <div>
          <h1 className="font-serif text-3xl text-museumText">Dashboard Overview</h1>
          <p className="text-xs text-museumMuted mt-1">Global infrastructure node metrics control grid panels.</p>
        </div>

        <DashboardStats items={adminStats} />

        <div className="bg-museumCard border border-goldFrame p-6 rounded-sm">
          <h3 className="font-serif text-lg text-museumText mb-4">Recent Artifact Log</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-goldFrame/30 text-museumGold tracking-wider uppercase font-semibold">
                  <th className="pb-3">Artifact Name</th>
                  <th className="pb-3">Gallery Unit</th>
                  <th className="pb-3">Added On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-goldFrame/10 text-museumMuted">
                {recentArtifacts.map((row, idx) => (
                  <tr key={idx} className="hover:bg-museumBg/30">
                    <td className="py-3 text-museumText font-medium">{row.name}</td>
                    <td className="py-3">{row.gallery}</td>
                    <td className="py-3">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}