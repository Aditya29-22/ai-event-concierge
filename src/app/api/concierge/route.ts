import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { VenueProposal } from '@/lib/types';

export const maxDuration = 60; // Allow up to 60 seconds for Vercel Hobby tier

const SYSTEM_PROMPT = `You are an expert corporate event planner and venue consultant with deep knowledge of venues worldwide. 

Given a natural language description of a corporate event, you must:
1. Extract key details: number of attendees, duration, budget, location preferences, and event type
2. Suggest ONE ideal venue that perfectly matches the requirements
3. Provide a realistic cost estimate
4. Explain why this venue is the perfect fit

IMPORTANT: You must respond with ONLY valid JSON in this exact format, no markdown, no code blocks, no extra text:
{
  "venue_name": "The exact name of a real or realistic venue",
  "location": "City, State/Region, Country",
  "estimated_cost": "A specific dollar amount range like '$3,000 - $4,500' or '$12,000'",
  "why_it_fits": "A compelling 2-3 sentence explanation of why this venue is perfect for their specific needs. Reference their requirements directly.",
  "attendees": <number or null if not specified>,
  "duration": "<duration string like '3 days' or '1 week' or null if not specified>",
  "budget": "<budget string like '$4,000' or '$10k-15k' or null if not specified>"
}

Guidelines:
- Suggest real, well-known venues when possible
- Keep estimated_cost realistic and within the stated budget if one is given
- Make the "why_it_fits" justification specific and persuasive — reference exact details from the query
- If details are vague, make reasonable assumptions and note them in the justification
- Always return valid JSON — no trailing commas, proper quoting`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Please describe your event to get a venue suggestion.' },
        { status: 400 }
      );
    }

    if (query.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please provide more details about your event (at least 10 characters).' },
        { status: 400 }
      );
    }

    // Check for OpenRouter API key
    const rawApiKey = process.env.OPENROUTER_API_KEY || '';
    const apiKey = rawApiKey.replace(/['"]/g, '').trim();
    
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'OpenRouter API key is not configured. Please add OPENROUTER_API_KEY to .env.local' },
        { status: 500 }
      );
    }

    // Call OpenRouter API
    const openRouterRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "AI Event Concierge",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openrouter/free", // Using OpenRouter's auto-routing free endpoint
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `User's event description: "${query.trim()}"` }
        ]
      })
    });

    if (!openRouterRes.ok) {
      const errorText = await openRouterRes.text();
      console.error('OpenRouter error:', errorText);
      return NextResponse.json(
        { success: false, error: `AI provider error: ${errorText}` },
        { status: 500 }
      );
    }

    const completionData = await openRouterRes.json();
    const responseText = completionData.choices[0]?.message?.content || "{}";
    
    let proposal: VenueProposal;
    try {
      proposal = JSON.parse(responseText);
    } catch {
      // Try to extract JSON from the response if it has extra text
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        proposal = JSON.parse(jsonMatch[0]);
      } else {
        console.error('Failed to parse AI response:', responseText);
        return NextResponse.json(
          { success: false, error: 'AI returned an invalid response. Please try again.' },
          { status: 500 }
        );
      }
    }

    // Validate required fields
    if (!proposal.venue_name || !proposal.location || !proposal.estimated_cost || !proposal.why_it_fits) {
      return NextResponse.json(
        { success: false, error: 'AI response is missing required fields. Please try again.' },
        { status: 500 }
      );
    }

    // Save to Supabase
    const { data, error: dbError } = await supabase
      .from('event_searches')
      .insert({
        user_query: query.trim(),
        venue_name: proposal.venue_name,
        location: proposal.location,
        estimated_cost: proposal.estimated_cost,
        why_it_fits: proposal.why_it_fits,
        attendees: proposal.attendees || null,
        duration: proposal.duration || null,
        budget: proposal.budget || null,
        raw_ai_response: proposal,
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      // Still return the AI result even if DB save fails
      return NextResponse.json({
        success: true,
        data: {
          id: 'temp-' + Date.now(),
          user_query: query.trim(),
          ...proposal,
          raw_ai_response: proposal,
          created_at: new Date().toISOString(),
        },
        warning: 'Result generated but could not be saved to database.',
      });
    }

    return NextResponse.json({ success: true, data });

  } catch (error: unknown) {
    console.error('Concierge API error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
