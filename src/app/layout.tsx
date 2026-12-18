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
  title: "Kalva Bhavik — AI Engineer & Distributed Systems",
  description:
    "Interactive 3D engineering portfolio of Kalva Bhavik — AI Engineer focused on Distributed Systems, agentic AI workflows, LLM architectures, and Flutter engineering.",
  keywords: [
    "Kalva Bhavik",
    "AI Engineer",
    "Distributed Systems",
    "LLM Engineering",
    "Agentic AI",
    "Flutter Developer",
    "IIIT Dharwad",
    "Portfolio",
  ],
  authors: [{ name: "Kalva Bhavik", url: "https://github.com/Kalvabhavik" }],
  openGraph: {
    title: "Kalva Bhavik — AI Engineer & Distributed Systems",
    description:
      "Building LLM architectures, agentic workflows, distributed systems, and Flutter apps from first principles.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalva Bhavik — AI Engineer & Distributed Systems",
    description:
      "AI Engineer focused on Distributed Systems. Explore interactive 3D architecture showcases and shipped systems.",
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
