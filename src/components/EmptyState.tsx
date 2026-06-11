'use client';

import React from 'react';

export default function EmptyState() {
  return (
    <div className="empty-state" id="empty-state">
      <div className="empty-state-icon" aria-hidden="true">🏢</div>
      <h3 className="empty-state-title">No searches yet</h3>
      <p className="empty-state-text">
        Describe your dream corporate event above and let AI find the perfect venue for you.
      </p>
    </div>
  );
}
