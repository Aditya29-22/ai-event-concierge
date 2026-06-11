'use client';

import React from 'react';
import { EventSearch } from '@/lib/types';

interface ProposalCardProps {
  proposal: EventSearch;
}

export default function ProposalCard({ proposal }: ProposalCardProps) {
  return (
    <div className="proposal-section">
      <div className="proposal-header">
        <div className="proposal-badge">
          <span className="proposal-badge-dot" aria-hidden="true"></span>
          AI Recommendation
        </div>
        <span className="proposal-label">Just generated</span>
      </div>

      <div className="proposal-card" id="latest-proposal">
        <div className="proposal-card-accent" aria-hidden="true"></div>
        <div className="proposal-card-body">
          <h2 className="proposal-venue-name">{proposal.venue_name}</h2>

          <div className="proposal-meta-grid">
            <div className="proposal-meta-item">
              <span className="proposal-meta-icon" aria-hidden="true">📍</span>
              <div>
                <div className="proposal-meta-label">Location</div>
                <div className="proposal-meta-value">{proposal.location}</div>
              </div>
            </div>
            <div className="proposal-meta-item">
              <span className="proposal-meta-icon" aria-hidden="true">💰</span>
              <div>
                <div className="proposal-meta-label">Estimated Cost</div>
                <div className="proposal-meta-value">{proposal.estimated_cost}</div>
              </div>
            </div>
            {proposal.attendees && (
              <div className="proposal-meta-item">
                <span className="proposal-meta-icon" aria-hidden="true">👥</span>
                <div>
                  <div className="proposal-meta-label">Attendees</div>
                  <div className="proposal-meta-value">{proposal.attendees} people</div>
                </div>
              </div>
            )}
            {proposal.duration && (
              <div className="proposal-meta-item">
                <span className="proposal-meta-icon" aria-hidden="true">📅</span>
                <div>
                  <div className="proposal-meta-label">Duration</div>
                  <div className="proposal-meta-value">{proposal.duration}</div>
                </div>
              </div>
            )}
            {proposal.budget && (
              <div className="proposal-meta-item">
                <span className="proposal-meta-icon" aria-hidden="true">🏷️</span>
                <div>
                  <div className="proposal-meta-label">Budget</div>
                  <div className="proposal-meta-value">{proposal.budget}</div>
                </div>
              </div>
            )}
          </div>

          <div className="proposal-justification">
            <div className="proposal-justification-label">
              <span aria-hidden="true">✨</span>
              Why it fits
            </div>
            <p className="proposal-justification-text">{proposal.why_it_fits}</p>
          </div>

          <div className="proposal-tags">
            {proposal.attendees && (
              <span className="proposal-tag">
                <span aria-hidden="true">👥</span> {proposal.attendees} attendees
              </span>
            )}
            {proposal.duration && (
              <span className="proposal-tag">
                <span aria-hidden="true">⏱️</span> {proposal.duration}
              </span>
            )}
            {proposal.budget && (
              <span className="proposal-tag">
                <span aria-hidden="true">💵</span> {proposal.budget}
              </span>
            )}
          </div>
        </div>

        <div className="proposal-query">
          <span className="proposal-query-label">Your request:</span>
          <span className="proposal-query-text">&ldquo;{proposal.user_query}&rdquo;</span>
        </div>
      </div>
    </div>
  );
}
