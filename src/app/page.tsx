'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import SearchInput from '@/components/SearchInput';
import LoadingState from '@/components/LoadingState';
import ProposalCard from '@/components/ProposalCard';
import HistoryList from '@/components/HistoryList';
import EmptyState from '@/components/EmptyState';
import Footer from '@/components/Footer';
import { EventSearch } from '@/lib/types';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latestProposal, setLatestProposal] = useState<EventSearch | null>(null);
  const [history, setHistory] = useState<EventSearch[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // Fetch search history on mount
  const fetchHistory = useCallback(async () => {
    try {
      const response = await fetch('/api/history');
      const result = await response.json();
      if (result.success && result.data) {
        setHistory(result.data);
        // Set the most recent one as the latest proposal if we have history
        if (result.data.length > 0 && !latestProposal) {
          setLatestProposal(result.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    } finally {
      setHistoryLoaded(true);
    }
  }, [latestProposal]);

  useEffect(() => {
    fetchHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle search submission
  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const result = await response.json();

      if (!result.success) {
        setError(result.error || 'Something went wrong. Please try again.');
        return;
      }

      // Set the new proposal and prepend to history
      setLatestProposal(result.data);
      setHistory((prev) => [result.data, ...prev]);

    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to connect to the server. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main className="app-container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-icon" aria-hidden="true">✨</span>
            AI-Powered Event Planning
          </div>
          <h1 className="hero-title">
            Plan Your Perfect <br />
            <span className="hero-title-gradient">Corporate Event</span>
          </h1>
          <p className="hero-description">
            Describe your event in plain English — our AI concierge will instantly find the ideal
            venue, estimate costs, and explain why it&apos;s the perfect fit.
          </p>

          {/* Search Input */}
          <SearchInput onSubmit={handleSearch} isLoading={isLoading} />
        </section>

        {/* Error State */}
        {error && (
          <div className="error-container">
            <div className="error-card">
              <span className="error-icon" aria-hidden="true">⚠️</span>
              <p className="error-message">{error}</p>
              <button
                className="error-dismiss"
                onClick={() => setError(null)}
                aria-label="Dismiss error"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && <LoadingState />}

        {/* Latest Proposal */}
        {!isLoading && latestProposal && (
          <ProposalCard proposal={latestProposal} />
        )}

        {/* History List */}
        {!isLoading && historyLoaded && history.length > 0 && (
          <HistoryList history={history} latestId={latestProposal?.id} />
        )}

        {/* Empty State */}
        {!isLoading && historyLoaded && history.length === 0 && !latestProposal && (
          <EmptyState />
        )}
      </main>

      <Footer />
    </>
  );
}
