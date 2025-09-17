import React, { createContext, useState, useContext } from 'react';

const DateContext = createContext();

export const useDateContext = () => {
  const context = useContext(DateContext);
  if (!context) {
    throw new Error('useDateContext must be used within a DateProvider');
  }
  return context;
};

export const DateProvider = ({ children }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [isTuesday, setIsTuesday] = useState(false);

  const updateDate = (dateString) => {
    setSelectedDate(dateString);

    if (dateString) {
      // Parse the date string properly to avoid timezone issues
      // Split YYYY-MM-DD format and create date with local timezone
      const [year, month, day] = dateString.split('-').map(Number);
      const date = new Date(year, month - 1, day); // month is 0-indexed in Date constructor
      const dayOfWeek = date.getDay();
      setIsTuesday(dayOfWeek === 2);
    } else {
      setIsTuesday(false);
    }
  };

  const value = {
    selectedDate,
    isTuesday,
    updateDate
  };

  return (
    <DateContext.Provider value={value}>
      {children}
    </DateContext.Provider>
  );
};