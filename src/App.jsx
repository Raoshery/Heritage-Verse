import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { MuseumProvider } from './context/MuseumContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <MuseumProvider>
      <BrowserRouter>
        <div className="bg-museumBg min-h-screen text-museumText antialiased selection:bg-museumGold/30 selection:text-museumLightGold">
          <AppRoutes />
        </div>
      </BrowserRouter>
    </MuseumProvider>
  );
}

export default App;