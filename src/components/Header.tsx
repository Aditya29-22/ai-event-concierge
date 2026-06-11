'use client';

import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-logo" aria-hidden="true">✦</div>
          <div>
            <div className="header-title">AI Event Concierge</div>
            <div className="header-subtitle">Corporate Event Planning</div>
          </div>
        </div>
        <div className="header-badge">
          <span className="header-badge-dot" aria-hidden="true"></span>
          Powered by Gemini AI
        </div>
      </div>
    </header>
  );
}
