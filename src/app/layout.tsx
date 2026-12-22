import type { Metadata, Viewport } from "next";
import { Archivo_Black, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/smooth-scroll";
import PageTransition from "@/components/motion/page-transition";
import AnalyticsListener from "@/components/analytics/analytics-listener";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/content/portfolio";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

const title = "Khorn Molika — Full-Stack Developer";
const ogImage = "/og-image.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: title,
    template: "%s — Khorn Molika",
  },
  description: siteConfig.description,
  keywords: [
    "Khorn Molika",
    "full-stack developer",
    "FinTech Center",
    "General Secretariat of FSA",
    "cybersecurity",
    "NestJS",
    "Spring Boot",
    "Java",
    "Next.js",
    "React",
    "Phnom Penh",
    "Cambodia",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: "Khorn Molika — Portfolio",
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Khorn Molika",
    title,
    description: siteConfig.description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Khorn Molika — full-stack developer at the FinTech Center of FSA in Phnom Penh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2f0ea",
  colorScheme: "light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Khorn Molika",
  url: siteConfig.siteUrl,
  image: `${siteConfig.siteUrl}/og-image.png`,
  email: `mailto:${siteConfig.email}`,
  jobTitle: "Full-Stack Developer",
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "ACLEDA University of Business" },
    { "@type": "EducationalOrganization", name: "TUX Global Institute" },
    { "@type": "Organization", name: "LetsDefend" },
    {
      "@type": "EducationalOrganization",
      name: "Institute of Science and Technology Advanced Development (ISTAD)",
    },
  ],
  worksFor: {
    "@type": "Organization",
    name: "FinTech Center of the General Secretariat of FSA",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  knowsAbout: [
    "Software Engineering",
    "Backend Development",
    "NestJS",
    "Java",
    "Spring Boot",
    "Django",
    "React",
    "Next.js",
    "Flutter",
    "PostgreSQL",
    "Kubernetes",
    "Application Security",
    "FinTech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${archivoBlack.variable}`}
    >
      <body className="paper-grid min-h-screen font-sans text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <AnalyticsListener />
        <PageTransition />
        <SiteHeader />
        <TooltipProvider delayDuration={120}>{children}</TooltipProvider>
        <SiteFooter />
        <Toaster position="bottom-right" />
        <Analytics />
        <SpeedInsights />
        <noscript>
          <style>{`.split-parent{visibility:visible!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
