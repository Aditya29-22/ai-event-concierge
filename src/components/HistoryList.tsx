'use client';

import React, { useState } from 'react';
import { EventSearch } from '@/lib/types';

interface HistoryListProps {
  history: EventSearch[];
  latestId?: string;
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function HistoryList({ history, latestId }: HistoryListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Filter out the latest proposal since it's shown separately
  const filteredHistory = latestId
    ? history.filter((item) => item.id !== latestId)
    : history;

  if (filteredHistory.length === 0) return null;

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="history-section" id="search-history">
      <div className="history-header">
        <h2 className="history-title">
          🕒 Search History
          <span className="history-count">{filteredHistory.length}</span>
        </h2>
        <div className="history-divider" aria-hidden="true"></div>
      </div>

      <div className="history-grid">
        {filteredHistory.map((item, index) => (
          <article
            key={item.id}
            className={`history-card ${expandedId === item.id ? 'expanded' : ''}`}
            onClick={() => toggleExpand(item.id)}
            style={{ animationDelay: `${index * 0.08}s` }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleExpand(item.id); }}
            aria-expanded={expandedId === item.id}
            id={`history-card-${item.id}`}
          >
            <div className="history-card-venue">{item.venue_name}</div>
            <div className="history-card-location">
              <span aria-hidden="true">📍</span>
              {item.location}
            </div>
            <div className="history-card-cost">
              <span aria-hidden="true">💰</span>
              {item.estimated_cost}
            </div>
            <div className="history-card-query">&ldquo;{item.user_query}&rdquo;</div>
            <div className="history-card-time">{formatTimeAgo(item.created_at)}</div>

            {expandedId === item.id && (
              <div className="history-card-expanded-content">
                <p className="history-card-justification">
                  <strong style={{ color: 'var(--text-accent)' }}>Why it fits: </strong>
                  {item.why_it_fits}
                </p>
                <div className="history-card-tags">
                  {item.attendees && (
                    <span className="proposal-tag">
                      <span aria-hidden="true">👥</span> {item.attendees} attendees
                    </span>
                  )}
                  {item.duration && (
                    <span className="proposal-tag">
                      <span aria-hidden="true">⏱️</span> {item.duration}
                    </span>
                  )}
                  {item.budget && (
                    <span className="proposal-tag">
                      <span aria-hidden="true">💵</span> {item.budget}
                    </span>
                  )}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
