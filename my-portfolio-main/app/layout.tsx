import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./theme-provider";
import { Loader } from "@/components/loader";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Narottham K",
    description: "Explore the portfolio of Narottham K",
    images: [
      {
        url: "/og-image.webp",
        alt: "Narottham K Portfolio",
      },
    ],
  },
  title: "Narottham K | Security Analyst | XsignON |  USA",
  description: "Explore the portfolio of Narottham K",
  keywords:
    "Narottham K, Cybersecurity Specialist, Security Analyst, Defensive Security, SOC Monitoring, Incident Response, Threat Hunting, SIEM Tuning, Splunk, ELK, Detection Engineering, Log Analysis, Zeek, Suricata, AWS Security, Cloud Security, MITRE ATT&CK, NIST CSF, USA",
  robots:
    "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  icons: {
    icon: "/favicon.webp",
    apple: "/apple-touch-icon.png",
  },
};

export const revalidate = 600;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-black-100 text-white`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <main className="relative flex flex-col min-h-screen w-full overflow-x-hidden">
            <Suspense fallback={<Loader />}>{children}</Suspense>
          </main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
