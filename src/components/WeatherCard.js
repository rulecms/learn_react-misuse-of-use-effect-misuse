import React, { useRef, useEffect, useState } from 'react';
import RenderCounter from './RenderCounter';

const WeatherCard = ({ isTuesday, selectedDate }) => {
  const renderCountRef = useRef(0);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const apiCallCountRef = useRef(0);

  renderCountRef.current++;

  useEffect(() => {
    // Only make API call if we have a selected date
    if (!selectedDate) return;

    apiCallCountRef.current++;
    console.log(`[WeatherCard] API Call #${apiCallCountRef.current} - Date: ${selectedDate}, isTuesday: ${isTuesday}`);

    setLoading(true);

    // Call different APIs based on Tuesday status
    const apiUrl = isTuesday
      ? 'https://api.github.com/zen' // Tuesday: GitHub Zen API
      : 'https://httpbin.org/uuid';   // Not Tuesday: UUID API

    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        setWeatherData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('API Error:', error);
        setWeatherData({ error: 'Failed to fetch' });
        setLoading(false);
      });
  }, [selectedDate, isTuesday]);

  const renderContent = () => {
    if (loading) return 'Loading...';
    if (!weatherData) return 'No data';
    if (weatherData.error) return 'Error loading data';

    if (isTuesday) {
      return `Zen: "${weatherData}"`;
    } else {
      return `ID: ${weatherData.uuid?.slice(0, 8)}...`;
    }
  };

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">🌐 API Data</h3>
      <p className="text-sm mb-2">
        {isTuesday ? 'GitHub Zen API' : 'UUID Generator'}
      </p>
      <p className="text-xs mb-3 font-mono bg-white p-2 rounded">
        {renderContent()}
      </p>
      <p className="text-xs text-blue-600 font-semibold mb-2">
        API Calls: {apiCallCountRef.current}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="API" />
      </div>
    </div>
  );
};

export default WeatherCard;