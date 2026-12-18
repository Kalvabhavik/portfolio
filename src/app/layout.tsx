import type { Metadata } from "next";
import { Caveat, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Kalva Bhavik — AI Engineer, Software Developer & ICPC Regionalist 2026",
  description:
    "Interactive 3D engineering portfolio of Kalva Bhavik — AI Engineer, Full-Stack & Flutter Developer, and ICPC Regionalist 2026 building agentic AI systems, LLM architectures, and resilient software.",
  keywords: [
    "Kalva Bhavik",
    "AI Engineer",
    "Software Developer",
    "ICPC Regionalist 2026",
    "LLM Engineering",
    "Agentic AI",
    "Flutter Developer",
    "IIIT Dharwad",
    "Portfolio",
  ],
  authors: [{ name: "Kalva Bhavik", url: "https://github.com/Kalvabhavik" }],
  openGraph: {
    title: "Kalva Bhavik — AI Engineer, Software Developer & ICPC Regionalist 2026",
    description:
      "Building LLM architectures, agentic workflows, full-stack systems, and Flutter apps from first principles.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalva Bhavik — AI Engineer & Software Developer",
    description:
      "AI Engineer, Software Developer, and ICPC Regionalist 2026. Explore interactive 3D architecture showcases and shipped systems.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="day"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-violet selection:text-white">
        {children}
      </body>
    </html>
  );
}
