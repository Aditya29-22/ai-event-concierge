# 🏢 AI Event Concierge

**Intelligent corporate event planning powered by AI.** Describe your event in natural language and get instant, personalized venue recommendations.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![OpenRouter AI](https://img.shields.io/badge/OpenRouter_AI-LLMs-purple?logo=openai)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green?logo=supabase)

**Live Demo:** [https://ai-event-concierge-rust.vercel.app/](https://ai-event-concierge-rust.vercel.app/)

---

## ✨ Features

- **Natural Language Input** — Describe your event like you'd tell a colleague
- **AI-Powered Proposals** — OpenRouter routes to the best AI models to generate structured venue recommendations
- **Persistent History** — All searches saved to Supabase and visible on refresh
- **Premium UI** — Dark glassmorphism design with smooth animations
- **Responsive** — Works beautifully on desktop, tablet, and mobile

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router), React, TypeScript |
| Styling | Vanilla CSS, CSS Custom Properties |
| AI | OpenRouter API (Auto-routing LLM) |
| Database | Supabase (PostgreSQL) |
| Deployment | Vercel |

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **OpenRouter API key** — [Get one here](https://openrouter.ai/keys)
- **Supabase project** — [Create one free](https://supabase.com)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-event-concierge.git
cd ai-event-concierge
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase Database

1. Go to your Supabase project → **SQL Editor**
2. Click **New Query**
3. Copy and paste the contents of [`supabase-schema.sql`](./supabase-schema.sql)
4. Click **Run**

### 4. Configure Environment Variables

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 5. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
ai-event-concierge/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── concierge/route.ts   # POST — AI venue generation
│   │   │   └── history/route.ts     # GET  — Fetch search history
│   │   ├── globals.css              # Design system & styles
│   │   ├── layout.tsx               # Root layout with SEO
│   │   └── page.tsx                 # Main page
│   ├── components/
│   │   ├── Header.tsx               # App header
│   │   ├── SearchInput.tsx          # Event description input
│   │   ├── LoadingState.tsx         # Multi-step loading animation
│   │   ├── ProposalCard.tsx         # AI venue recommendation card
│   │   ├── HistoryList.tsx          # Search history grid
│   │   ├── EmptyState.tsx           # No searches placeholder
│   │   └── Footer.tsx               # App footer
│   └── lib/
│       ├── supabase.ts              # Supabase client
│       └── types.ts                 # TypeScript interfaces
├── supabase-schema.sql              # Database schema
├── .env.example                     # Environment template
└── README.md
```

## 🔌 API Endpoints

### `POST /api/concierge`

Takes a natural language event description and returns an AI-generated venue proposal.

**Request:**
```json
{
  "query": "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_query": "A 10-person leadership retreat...",
    "venue_name": "The Lodge at Blue Sky",
    "location": "Wanship, Utah, USA",
    "estimated_cost": "$3,500 - $4,000",
    "why_it_fits": "This luxury mountain resort offers...",
    "attendees": 10,
    "duration": "3 days",
    "budget": "$4,000",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### `GET /api/history`

Returns all previous searches ordered by most recent first.

## 🚢 Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import your repo
3. Add environment variables in Vercel dashboard:
   - `OPENROUTER_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**

## 📄 License

MIT License — feel free to use this project as you wish.
