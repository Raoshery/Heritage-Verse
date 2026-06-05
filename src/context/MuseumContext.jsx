import React, { createContext, useContext, useState } from 'react';

const MuseumContext = createContext();

export const MuseumProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [userScore, setUserScore] = useState({ points: 1200, quizzesCompleted: 12, badges: 5 });
  const [currentRoom, setCurrentRoom] = useState('Egyptian Hall');

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  return (
    <MuseumContext.Provider value={{ favorites, toggleFavorite, userScore, setUserScore, currentRoom, setCurrentRoom }}>
      {children}
    </MuseumContext.Provider>
  );
};

export const useMuseum = () => useContext(MuseumContext);