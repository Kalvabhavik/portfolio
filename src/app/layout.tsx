import type { Metadata } from "next";
import { Caveat, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PROFILE_CONFIG } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kalva Bhavik — AI Engineer & Distributed Systems",
    template: "%s | Kalva Bhavik",
  },
  description:
    "Official portfolio of Kalva Bhavik — AI Engineer focused on Distributed Systems at IIIT Dharwad. Explore TeamVault (OpenFGA + Qdrant + Neo4j RAG), Mini-GPT from scratch, LangGraph agents, Attendrix CV, and Flutter apps.",
  keywords: [
    "Kalva Bhavik",
    "Kalvabhavik",
    "AI Engineer",
    "Distributed Systems",
    "LLM Engineering",
    "Agentic AI",
    "RAG Architecture",
    "Flutter Developer",
    "IIIT Dharwad",
    "IIT Guwahati",
    "Portfolio",
  ],
  authors: [{ name: PROFILE_CONFIG.fullName, url: PROFILE_CONFIG.githubUrl }],
  creator: PROFILE_CONFIG.fullName,
  publisher: PROFILE_CONFIG.fullName,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: googleVerification ? { google: googleVerification } : undefined,
  openGraph: {
    title: "Kalva Bhavik — AI Engineer & Distributed Systems",
    description:
      "Official portfolio of Kalva Bhavik. Building LLM architectures, permission-aware RAG, distributed systems, and Flutter apps.",
    url: "/",
    siteName: PROFILE_CONFIG.fullName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalva Bhavik — AI Engineer & Distributed Systems",
    description:
      "Official portfolio of Kalva Bhavik — AI Engineer focused on Distributed Systems at IIIT Dharwad.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: PROFILE_CONFIG.fullName,
        alternateName: [PROFILE_CONFIG.githubHandle],
        url: siteUrl,
        email: `mailto:${PROFILE_CONFIG.email}`,
        jobTitle: "AI Engineer & Distributed Systems",
        description: PROFILE_CONFIG.subheadline,
        affiliation: [
          {
            "@type": "CollegeOrUniversity",
            name: "IIIT Dharwad",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "IIT Guwahati (Daksh Gurukul)",
          },
        ],
        sameAs: [PROFILE_CONFIG.githubUrl, PROFILE_CONFIG.linkedinUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: `${PROFILE_CONFIG.fullName} — Portfolio`,
        url: siteUrl,
        author: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html
      lang="en"
      data-theme="day"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-violet selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
