import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingScreen from '../components/LoadingScreen';

const Home = lazy(() => import('../pages/Home'));
const Galleries = lazy(() => import('../pages/Galleries'));
const ArtifactsList = lazy(() => import('../pages/ArtifactsList'));
const ArtifactDetails = lazy(() => import('../pages/ArtifactDetails'));
const HistoryTimeline = lazy(() => import('../pages/HistoryTimeline'));
const VirtualTour = lazy(() => import('../pages/VirtualTour'));
const Quiz = lazy(() => import('../pages/Quiz'));
const UserDashboard = lazy(() => import('../pages/UserDashboard'));
const AdminDashboard = lazy(() => import('../pages/AdminDashboard'));

export default function AppRoutes() {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin');

  return (
    <>
      {!hideLayout && <Navbar />}
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/galleries" element={<Galleries />} />
          <Route path="/artifacts" element={<ArtifactsList />} />
          <Route path="/artifact/:id" element={<ArtifactDetails />} />
          <Route path="/timeline" element={<HistoryTimeline />} />
          <Route path="/tour" element={<VirtualTour />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/dashboard/*" element={<UserDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </Suspense>
      {!hideLayout && <Footer />}
    </>
  );
}