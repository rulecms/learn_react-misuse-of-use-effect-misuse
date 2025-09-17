import React, { useRef } from 'react';
import RenderCounter from './RenderCounter';

export const DiscountCard = ({ isTuesday }) => {
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">🏷️ Tuesday Discount</h3>
      <p className="text-sm mb-3">
        {isTuesday ? '20% OFF Today!' : 'No discount'}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="Discount" />
      </div>
    </div>
  );
};

export const RestaurantCard = ({ isTuesday }) => {
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">🌮 Taco Special</h3>
      <p className="text-sm mb-3">
        {isTuesday ? 'Taco Tuesday Active!' : 'Regular Menu'}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="Taco" />
      </div>
    </div>
  );
};

export const GymCard = ({ isTuesday }) => {
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">💪 Gym Schedule</h3>
      <p className="text-sm mb-3">
        {isTuesday ? 'Yoga Class at 6PM' : 'Check Schedule'}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="Gym" />
      </div>
    </div>
  );
};

export const MovieCard = ({ isTuesday }) => {
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">🎬 Cinema Deal</h3>
      <p className="text-sm mb-3">
        {isTuesday ? '$5 Tickets!' : 'Regular Price'}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="Cinema" />
      </div>
    </div>
  );
};

export const MeetingCard = ({ isTuesday }) => {
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  return (
    <div className={`p-4 rounded-lg shadow-md ${isTuesday ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400'} border-2 min-w-48`}>
      <h3 className="font-bold text-lg mb-2">📅 Team Meeting</h3>
      <p className="text-sm mb-3">
        {isTuesday ? 'Standup at 10AM' : 'No meetings'}
      </p>
      <div className="flex justify-center">
        <RenderCounter count={renderCountRef.current} label="Meeting" />
      </div>
    </div>
  );
};