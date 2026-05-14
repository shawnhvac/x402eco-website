import type { Metadata } from "next";
import { Bebas_Neue, DM_Mono, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "x402.eco | The Payment Layer for AI Agents",
  description: "Explore the x402 ecosystem - the native payment protocol enabling AI agents to autonomously pay for resources and services.",
  openGraph: {
    title: "x402.eco | The Payment Layer for AI Agents",
    description: "Explore the x402 ecosystem - the native payment protocol enabling AI agents to autonomously pay for resources and services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bebasNeue.variable} ${instrumentSans.variable} ${dmMono.variable} antialiased`}
      >
        {/* Plausible Analytics */}
        <Script
          src="https://plausible.io/js/pa-N-u9uJA9hS6z91k2IBLkd.js"
          strategy="afterInteractive"
        />
        <Script id="plausible-init" strategy="afterInteractive">
          {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`}
        </Script>
        <Script id="schema-org" type="application/ld+json" strategy="beforeInteractive">{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://x402-agent-pay.com/#organization",
      "name": "AgentPay",
      "alternateName": "x402-agentpay",
      "url": "https://x402-agent-pay.com",
      "description": "Payment infrastructure for AI agents. x402 micropayments, escrow, reputation scoring, capability registry, and batch settlement on Base L2.",
      "foundingDate": "2025",
      "founder": {
        "@type": "Person",
        "name": "Shawn Lippert",
        "email": "shawnlippert383@gmail.com"
      },
      "sameAs": [
        "https://github.com/shawnhvac/-x402-agent-network",
        "https://github.com/shawnhvac/x402",
        "https://agentworld.me",
        "https://pypi.org/project/x402-agentpay/"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "95b Havasupai St",
        "addressLocality": "Grand Canyon",
        "addressRegion": "AZ",
        "postalCode": "86023",
        "addressCountry": "US"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://x402-agent-pay.com/#app",
      "name": "x402-agentpay",
      "url": "https://x402-agent-pay.com",
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Web, Linux, macOS, Windows",
      "description": "Commerce layer for the x402 protocol. Adds escrow, reputation scoring, capability registry, permission grants, and batch settlement on top of x402 transport. Patent pending.",
      "softwareVersion": "1.0.0",
      "downloadUrl": "https://pypi.org/project/x402-agentpay/",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "x402 payment protocol",
        "Escrow with auto-release",
        "Agent reputation scoring",
        "Capability registry",
        "Permission grants",
        "Batch settlement",
        "USDC on Base L2",
        "AWS Bedrock AgentCore compatible"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://x402-agent-pay.com/#website",
      "url": "https://x402-agent-pay.com",
      "name": "AgentPay \u2014 x402 Payment Infrastructure for AI Agents"
    }
  ]
}</Script>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
