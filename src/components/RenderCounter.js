import React, { useEffect, useState } from 'react';

const RenderCounter = ({ count, label = "Component" }) => {
  const [isNew, setIsNew] = useState(false);
  const [prevCount, setPrevCount] = useState(count);

  useEffect(() => {
    if (count !== prevCount) {
      setIsNew(true);
      setPrevCount(count);
      const timer = setTimeout(() => setIsNew(false), 600);
      return () => clearTimeout(timer);
    }
  }, [count, prevCount]);

  const getCounterStyle = () => {
    if (count > 10) return 'bg-red-600 animate-pulse';
    if (count > 5) return 'bg-orange-500';
    if (count > 2) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs text-gray-600 font-medium">{label} Renders:</span>
      <div className="relative">
        <div className={`
          ${getCounterStyle()}
          text-white font-bold text-lg px-3 py-1 rounded-full
          transition-all duration-300 transform
          ${isNew ? 'scale-125 ring-4 ring-yellow-300 ring-opacity-75' : 'scale-100'}
          shadow-lg
        `}>
          {count}
        </div>
        {isNew && (
          <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-75 animate-ping"></div>
        )}
      </div>
    </div>
  );
};

export default RenderCounter;