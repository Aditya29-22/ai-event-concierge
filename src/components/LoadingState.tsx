'use client';

import React, { useState, useEffect } from 'react';

const LOADING_STEPS = [
  { message: 'Analyzing your event requirements...', sub: 'Extracting attendees, budget & preferences' },
  { message: 'Searching for perfect venues...', sub: 'Matching against thousands of locations' },
  { message: 'Evaluating venue fit & pricing...', sub: 'Comparing amenities and cost estimates' },
  { message: 'Generating your proposal...', sub: 'Crafting a personalized recommendation' },
];

export default function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < LOADING_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-container">
      <div className="loading-card">
        <div className="loading-spinner-wrap">
          <div className="loading-spinner" aria-hidden="true"></div>
        </div>
        <div className="loading-step">{LOADING_STEPS[currentStep].message}</div>
        <div className="loading-substep">{LOADING_STEPS[currentStep].sub}</div>
        <div className="loading-dots" aria-hidden="true">
          <div className="loading-dot"></div>
          <div className="loading-dot"></div>
          <div className="loading-dot"></div>
        </div>
        <div className="skeleton-cards" aria-hidden="true">
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
        </div>
      </div>
    </div>
  );
}
