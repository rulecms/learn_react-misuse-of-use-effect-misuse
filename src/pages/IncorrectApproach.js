import React, { useState } from 'react';
import { useDateContextSimple } from '../context/DateContextSimple';
import DateCardIncorrect from '../components/DateCardIncorrect';
import { DiscountCard, RestaurantCard, GymCard, MovieCard, MeetingCard } from '../components/TuesdayComponents';
import WeatherCard from '../components/WeatherCard';
import ComputationCard from '../components/ComputationCard';

const IncorrectApproach = () => {
  const { selectedDate, setSelectedDate, isTuesday } = useDateContextSimple();
  const [isInfoExpanded, setIsInfoExpanded] = useState(true);
  const [showComputationCard, setShowComputationCard] = useState(false);

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Setting derived state via useEffect()
        </h1>

        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-red-800">The Problematic Approach</h2>
            <button
              onClick={() => setIsInfoExpanded(!isInfoExpanded)}
              className="text-red-600 hover:text-red-800 transition-colors"
            >
              {isInfoExpanded ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </button>
          </div>
          {isInfoExpanded && (
            <div className="mt-2">
              <p className="text-gray-700">
                In this example, we calculate the derived state (isTuesday) using useEffect in the child component.
                This approach has several issues:
              </p>
              <ul className="mt-2 space-y-1 text-gray-700 list-disc list-inside">
                <li>Causes extra re-renders (once for date change, once for derived state)</li>
                <li>Creates a delay in state synchronization</li>
                <li>Makes the component harder to test and reason about</li>
                <li>Can lead to race conditions in complex scenarios</li>
              </ul>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Select a date:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
          />

          <div className="mt-4 pt-4 border-t border-gray-200">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showComputationCard}
                onChange={(e) => setShowComputationCard(e.target.checked)}
                className="rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span className="text-sm text-gray-700">
                Show Heavy Computation Card ⚡ (blocks UI thread)
              </span>
            </label>
          </div>
        </div>

        <DateCardIncorrect />

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Tuesday-Dependent Components</h2>
          <div className="flex flex-wrap gap-4">
            {showComputationCard && (
              <ComputationCard isTuesday={isTuesday} selectedDate={selectedDate} />
            )}
            <DiscountCard isTuesday={isTuesday} />
            <RestaurantCard isTuesday={isTuesday} />
            <GymCard isTuesday={isTuesday} />
            <MovieCard isTuesday={isTuesday} />
            <MeetingCard isTuesday={isTuesday} />
            <WeatherCard isTuesday={isTuesday} selectedDate={selectedDate} />
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Note:</strong> Open the browser console to see the render logs. Notice the extra renders
            caused by the useEffect updating the state. Each date change causes multiple renders.
          </p>
        </div>
      </div>
    </div>
  );
};

export default IncorrectApproach;