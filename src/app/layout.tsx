import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FITBEGIN — Unleash Your Potential | Modern Fitness Club",
  description:
    "Once you start exercising, never stop. Join FITBEGIN for 24/7 modern facilities, personal trainers, group classes, and personalized nutrition plans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-[#14151a] antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
