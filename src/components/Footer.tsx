'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-text">
          © {new Date().getFullYear()} AI Event Concierge — Intelligent corporate event planning
        </span>
        <div className="footer-tech">
          <span className="footer-tech-badge">⚡ Next.js</span>
          <span className="footer-tech-badge">🧠 Gemini AI</span>
          <span className="footer-tech-badge">🗃️ Supabase</span>
        </div>
      </div>
    </footer>
  );
}
