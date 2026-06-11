'use client';

import React, { useState, useRef, useEffect } from 'react';

interface SearchInputProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
}

const EXAMPLE_PROMPTS = [
  "10-person leadership retreat in the mountains, 3 days, $4k budget",
  "50-person annual company offsite near the beach, 2 days",
  "200-person product launch event in NYC, premium venue",
  "Team building workshop for 25 people, outdoor activities",
  "Board meeting for 15 executives, luxury hotel, $8k budget",
];

export default function SearchInput({ onSubmit, isLoading }: SearchInputProps) {
  const [query, setQuery] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % EXAMPLE_PROMPTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSubmit(query.trim());
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit}>
        <div className="search-box">
          <textarea
            ref={textareaRef}
            id="event-search-input"
            className="search-textarea"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`e.g., "${EXAMPLE_PROMPTS[placeholderIndex]}"`}
            disabled={isLoading}
            rows={3}
            maxLength={500}
            aria-label="Describe your corporate event"
          />
          <div className="search-footer">
            <span className="search-char-count">
              {query.length}/500
            </span>
            <button
              type="submit"
              className="search-btn"
              disabled={isLoading || query.trim().length < 10}
              id="plan-event-btn"
            >
              {isLoading ? (
                <>Planning...</>
              ) : (
                <>
                  Plan My Event
                  <span className="search-btn-icon" aria-hidden="true">→</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <div className="examples">
        {EXAMPLE_PROMPTS.slice(0, 4).map((example, i) => (
          <button
            key={i}
            className="example-chip"
            onClick={() => handleExampleClick(example)}
            disabled={isLoading}
            type="button"
          >
            {example.length > 45 ? example.substring(0, 45) + '...' : example}
          </button>
        ))}
      </div>
    </div>
  );
}
