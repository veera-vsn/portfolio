import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veera-vsn.vercel.app"),
  title: "Veera Venkata Satyanarayana — AI Engineer | RAG, Agentic AI Security, ML",
  description:
    "MSc AI engineer in Dublin building evaluated RAG pipelines, prompt-injection defences for LLM agents, and production ML systems. View projects: RA-CapBAC, RAGSentry, EvidenceOS.",
  openGraph: {
    title: "Veera Venkata Satyanarayana — AI Engineer | RAG, Agentic AI Security, ML",
    description:
      "MSc AI engineer in Dublin building evaluated RAG pipelines, prompt-injection defences for LLM agents, and production ML systems.",
    url: "https://veera-vsn.vercel.app",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
