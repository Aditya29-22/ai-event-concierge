-- ============================================
-- AI Event Concierge — Database Schema
-- Run this in Supabase SQL Editor (supabase.com → SQL Editor → New Query)
-- ============================================

-- Table to store all event searches and AI venue proposals
CREATE TABLE event_searches (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- The user's original natural language query
  user_query TEXT NOT NULL,
  
  -- AI-generated venue proposal fields
  venue_name TEXT NOT NULL,
  location TEXT NOT NULL,
  estimated_cost TEXT NOT NULL,
  why_it_fits TEXT NOT NULL,
  
  -- Extracted metadata from the query
  attendees INTEGER,
  duration TEXT,
  budget TEXT,
  
  -- Full AI response for debugging/reference
  raw_ai_response JSONB,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster history queries (most recent first)
CREATE INDEX idx_event_searches_created_at ON event_searches(created_at DESC);

-- ============================================
-- Row Level Security
-- Public access (no auth required for this demo)
-- ============================================
ALTER TABLE event_searches ENABLE ROW LEVEL SECURITY;

-- Anyone can read search history
CREATE POLICY "Allow public read" 
  ON event_searches FOR SELECT 
  USING (true);

-- Anyone can create new searches
CREATE POLICY "Allow public insert" 
  ON event_searches FOR INSERT 
  WITH CHECK (true);
