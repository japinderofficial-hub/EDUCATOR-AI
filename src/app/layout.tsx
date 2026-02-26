import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMD AI — Next-Gen Education & Skilling Platform",
  description: "AI-powered adaptive learning platform with personalized tutoring, rubric-aware evaluation, smart study planning, and gamified progress tracking. Built for India's next generation of learners.",
  keywords: ["AI Education", "Adaptive Learning", "Smart Tutor", "EdTech", "India"],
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Montserrat:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
