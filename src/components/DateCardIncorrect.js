import React, { useRef, useEffect } from 'react';
import { useDateContextSimple } from '../context/DateContextSimple';
import RenderCounter from './RenderCounter';

const DateCardIncorrect = () => {
  const { selectedDate, isTuesday, setIsTuesday } = useDateContextSimple();
  const renderCountRef = useRef(0);

  renderCountRef.current++;

  useEffect(() => {
    console.log(`[DateCardIncorrect] useEffect triggered for date: ${selectedDate}`);

    if (selectedDate) {
      // Parse the date string properly to avoid timezone issues
      // Split YYYY-MM-DD format and create date with local timezone
      const [year, month, day] = selectedDate.split('-').map(Number);
      const date = new Date(year, month - 1, day); // month is 0-indexed in Date constructor
      const dayOfWeek = date.getDay();
      setIsTuesday(dayOfWeek === 2);
    } else {
      setIsTuesday(false);
    }
  }, [selectedDate, setIsTuesday]);

  console.log(`[DateCardIncorrect] Render #${renderCountRef.current} - Date: ${selectedDate}, Is Tuesday: ${isTuesday}`);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-6">
      <div className="space-y-4">
        <div className="text-gray-700">
          <span className="font-semibold">Selected Date:</span>
          <span className="ml-2 text-lg">{selectedDate || 'No date selected'}</span>
        </div>

        <div className="text-gray-700">
          <span className="font-semibold">Is it Tuesday?</span>
          <span className={`ml-2 text-lg font-bold ${isTuesday ? 'text-green-600' : 'text-red-600'}`}>
            {selectedDate ? (isTuesday ? 'Yes, it is Tuesday!' : 'No, it is not Tuesday') : 'Select a date to check'}
          </span>
        </div>

        <div className="pt-4 border-t border-gray-200 flex justify-center">
          <RenderCounter count={renderCountRef.current} label="DateCard" />
        </div>
      </div>
    </div>
  );
};

export default DateCardIncorrect;