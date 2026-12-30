import React, { createContext, useContext, useState, useEffect } from 'react';
import { CATALOG_STATES } from '../utils/catalog';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [stateLocation, setStateLocation] = useState(() => {
    try {
      const stored = localStorage.getItem('yojana_state');
      return CATALOG_STATES.includes(stored) ? stored : 'All States';
    } catch {
      return 'All States';
    }
  });

  useEffect(() => {
    try { localStorage.setItem('yojana_state', stateLocation); } catch { /* optional preference */ }
  }, [stateLocation]);

  return (
    <LocationContext.Provider value={{ stateLocation, setStateLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocationContext = () => useContext(LocationContext);
