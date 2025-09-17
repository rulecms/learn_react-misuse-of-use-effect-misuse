import React, { useRef } from 'react';
import { useDateContext } from '../context/DateContext';
import RenderCounter from './RenderCounter';

const DateCardCorrect = () => {
  const { selectedDate, isTuesday } = useDateContext();
  const renderCountRef = useRef(0);

  renderCountRef.current++;

  console.log(`[DateCardCorrect] Render #${renderCountRef.current} - Date: ${selectedDate}, Is Tuesday: ${isTuesday}`);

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

export default DateCardCorrect;