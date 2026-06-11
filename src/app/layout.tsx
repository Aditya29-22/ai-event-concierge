import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Event Concierge — Smart Corporate Event Planning",
  description:
    "Plan your perfect corporate offsite with AI. Describe your event in natural language and get instant, personalized venue recommendations powered by Gemini AI.",
  keywords: [
    "corporate event planning",
    "AI venue finder",
    "offsite planning",
    "event concierge",
    "venue recommendation",
  ],
  openGraph: {
    title: "AI Event Concierge",
    description: "Intelligent corporate event planning powered by AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
