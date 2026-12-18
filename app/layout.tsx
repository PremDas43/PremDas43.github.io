import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://premdas43.github.io"),
  title: {
    default:
      "Prem Chandra Das — Full-Stack Developer (React, Next.js, Node.js)",
    template: "%s | Prem Chandra Das",
  },
  description:
    "Prem Chandra Das (PremShakti) is a full-stack developer from Bihar, India, building fast, scalable web apps and SaaS dashboards with React, Next.js and Node.js.",
  keywords: [
    "Prem Chandra Das",
    "Prem Chandra Das developer",
    "PremShakti",
    "Prem Shakti",
    "Full-stack developer",
    "React developer",
    "Next.js developer",
    "Bihar",
    "Agentic AI developer",
    "RAG developer",
    "AI agents",
    "Knowra AI",
  ],
  authors: [{ name: "Prem Chandra Das", url: "https://premdas43.github.io" }],
  creator: "Prem Chandra Das",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Prem Chandra Das — Full-Stack Developer",
    description:
      "Building fast, scalable web applications for startups and agencies.",
    url: "https://premdas43.github.io",
    siteName: "Prem Chandra Das",
    images: [
      { url: "/prem.jpeg", width: 800, height: 800, alt: "Prem Chandra Das" },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prem Chandra Das — Full-Stack Developer",
    images: ["/prem.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Prem Chandra Das",
              alternateName: ["PremShakti", "Prem Shakti"],
              jobTitle: "Full-Stack Developer",
              url: "https://premdas43.github.io",
              image: "https://premdas43.github.io/prem.jpeg",
              address: {
                "@type": "PostalAddress",
                addressRegion: "Bihar",
                addressCountry: "IN",
              },
              sameAs: [
                "https://github.com/premdas43",
                "https://www.linkedin.com/in/YOUR-ID",
              ],
            }),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
