import React, { useRef, useEffect, useState } from 'react';
import RenderCounter from './RenderCounter';

const ComputationCard = ({ isTuesday, selectedDate }) => {
  const renderCountRef = useRef(0);
  const [computationResult, setComputationResult] = useState(null);
  const [isComputing, setIsComputing] = useState(false);
  const computationCountRef = useRef(0);
  const startTimeRef = useRef(null);

  renderCountRef.current++;

  // Heavy computation function that takes time
  const performHeavyComputation = (date, isTuesday) => {
    const startTime = Date.now();
    startTimeRef.current = startTime;

    // Simulate expensive computation based on date and Tuesday status
    let result = 0;
    const iterations = isTuesday ? 1000000000 : 800000000; // More work on Tuesdays

    for (let i = 0; i < iterations; i++) {
      result += Math.sqrt(i) * (isTuesday ? 1.5 : 1.0);
      // Add some date-based complexity
      if (date && i % 1000000 === 0) {
        const dateHash = date.split('-').reduce((acc, val) => acc + parseInt(val), 0);
        result += Math.sin(dateHash) * 1000;
      }
    }

    const endTime = Date.now();
    const duration = endTime - startTime;

    return {
      value: Math.floor(result),
      duration,
      type: isTuesday ? 'Premium' : 'Standard',
      date: date || 'No date'
    };
  };

  useEffect(() => {
    // Only compute if we have a selected date
    if (!selectedDate) return;

    computationCountRef.current++;
    console.log(`[ComputationCard] Computation #${computationCountRef.current} STARTED - Date: ${selectedDate}, isTuesday: ${isTuesday}`);

    setIsComputing(true);
    setComputationResult(null);

    // Use setTimeout to allow UI to update before blocking computation
    setTimeout(() => {
      const result = performHeavyComputation(selectedDate, isTuesday);
      console.log(`[ComputationCard] Computation #${computationCountRef.current} COMPLETED - Duration: ${result.duration}ms`);

      setComputationResult(result);
      setIsComputing(false);
    }, 10);

  }, [selectedDate, isTuesday]);

  const renderContent = () => {
    if (isComputing) {
      return (
        <div className="text-center">
          <div className="animate-spin inline-block w-6 h-6 border-4 border-current border-t-transparent rounded-full mb-2"></div>
          <div>Computing...</div>
        </div>
      );
    }

    if (!computationResult) return 'No computation yet';

    return (
      <div>
        <div className="text-xs">
          <strong>Type:</strong> {computationResult.type}
        </div>
        <div className="text-xs">
          <strong>Result:</strong> {computationResult.value.toLocaleString()}
        </div>
        <div className="text-xs">
          <strong>Time:</strong> {computationResult.duration}ms
        </div>
      </div>
    );
  };

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">⚡ Heavy Computation</h3>
      <p className="text-sm mb-2">
        {isTuesday ? 'Premium Processing' : 'Standard Processing'}
      </p>
      <div className="text-xs mb-3 bg-white p-2 rounded">
        {renderContent()}
      </div>
      <p className="text-xs text-purple-600 font-semibold mb-2">
        Computations: {computationCountRef.current}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="Compute" />
      </div>
    </div>
  );
};

export default ComputationCard;