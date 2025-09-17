import React, { createContext, useState, useContext } from 'react';

const DateContextSimple = createContext();

export const useDateContextSimple = () => {
  const context = useContext(DateContextSimple);
  if (!context) {
    throw new Error('useDateContextSimple must be used within a DateProviderSimple');
  }
  return context;
};

export const DateProviderSimple = ({ children }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [isTuesday, setIsTuesday] = useState(false);

  const value = {
    selectedDate,
    setSelectedDate,
    isTuesday,
    setIsTuesday
  };

  return (
    <DateContextSimple.Provider value={value}>
      {children}
    </DateContextSimple.Provider>
  );
};