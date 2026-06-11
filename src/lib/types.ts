export interface VenueProposal {
  venue_name: string;
  location: string;
  estimated_cost: string;
  why_it_fits: string;
  attendees: number | null;
  duration: string | null;
  budget: string | null;
}

export interface EventSearch {
  id: string;
  user_query: string;
  venue_name: string;
  location: string;
  estimated_cost: string;
  why_it_fits: string;
  attendees: number | null;
  duration: string | null;
  budget: string | null;
  raw_ai_response: VenueProposal | null;
  created_at: string;
}

export interface APIResponse {
  success: boolean;
  data?: EventSearch;
  error?: string;
}

export interface HistoryResponse {
  success: boolean;
  data?: EventSearch[];
  error?: string;
}
