import type { Metadata } from "next"
import { Montserrat, Fira_Code, Cormorant_Garamond } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { BookingProvider } from "@/components/ui/booking-context"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
})

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-fira-code",
  display: "swap",
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
})

export const metadata: Metadata = {
  title: "ORD Studio — Web Design & Digital Operations for Founders | Chișinău",
  description:
    "ORD Studio builds websites, automations, and operating systems for founders and small businesses. Based in Chișinău, Moldova. Free 30-minute audit call. No commitment.",
  keywords: [
    "web design Chișinău",
    "web development Moldova",
    "business automation",
    "digital operations",
    "founder web studio",
    "small business website",
    "workflow automation",
    "ORD Studio",
    "Andrei Costașco",
  ],
  authors: [{ name: "Andrei Costașco", url: "https://ord.studio" }],
  creator: "Andrei Costașco",
  publisher: "ORD Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ord.studio",
    siteName: "ORD Studio",
    title: "ORD Studio — Web Design & Digital Operations for Founders",
    description:
      "ORD Studio builds websites, automations, and operating systems for founders and small businesses. Based in Chișinău, Moldova. Free audit call, no commitment.",
    images: [
      {
        url: "https://ord.studio/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ORD Studio — Web Design & Digital Operations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ORD Studio — Web Design & Digital Operations for Founders",
    description:
      "ORD Studio builds websites, automations, and operating systems for founders and small businesses. Based in Chișinău, Moldova.",
    images: ["https://ord.studio/og-image.jpg"],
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
  alternates: {
    canonical: "https://ord.studio",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    // ── Business identity ──────────────────────────────────────────────────
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://ord.studio/#business",
      name: "ORD Studio",
      url: "https://ord.studio",
      email: "hello@ord.studio",
      description:
        "ORD Studio is a web design and digital operations studio based in Chișinău, Moldova. We build websites, automations, and operating systems for founders and small businesses that need structure, clarity, and systems that actually work.",
      foundingDate: "2024",
      areaServed: [
        { "@type": "Country", name: "Moldova" },
        { "@type": "Place", name: "Europe" },
        { "@type": "Place", name: "Worldwide (remote)" },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chișinău",
        addressRegion: "Chișinău",
        addressCountry: "MD",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "hello@ord.studio",
        url: "https://cal.com/ordstudio",
        availableLanguage: ["English", "Romanian", "Russian"],
      },
      founder: { "@id": "https://ord.studio/#andrei" },
      employee: { "@id": "https://ord.studio/#andrei" },
      sameAs: [
        "https://github.com/andreicostascodev",
        "https://www.linkedin.com/in/andrei-costasco",
        "https://cal.com/ordstudio",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "ORD Studio Services",
        itemListElement: [
          {
            "@type": "Offer",
            "@id": "https://ord.studio/#service-setup",
            itemOffered: {
              "@type": "Service",
              name: "Setup — Web & Systems Foundation",
              serviceType: "Web Design and Development",
              description:
                "ORD Studio builds the complete digital foundation for a business: custom website structure, core pages, client intake workflows, CRM integrations, and automation. Every setup starts with a strategy session and includes 30 days of post-launch support.",
              provider: { "@id": "https://ord.studio/#business" },
            },
          },
          {
            "@type": "Offer",
            "@id": "https://ord.studio/#service-support",
            itemOffered: {
              "@type": "Service",
              name: "Monthly Support — Ongoing Website and Systems Maintenance",
              serviceType: "Digital Operations",
              description:
                "Ongoing improvements, updates, and maintenance for websites and digital systems. Includes content updates, automation monitoring, performance reviews, and system optimizations on a structured monthly basis.",
              provider: { "@id": "https://ord.studio/#business" },
            },
          },
          {
            "@type": "Offer",
            "@id": "https://ord.studio/#service-retainer",
            itemOffered: {
              "@type": "Service",
              name: "Ops Retainer — Long-Term Digital Operations Partnership",
              serviceType: "Business Operations Consulting",
              description:
                "A long-term operations partnership for founders who need more than a website. Covers strategic digital operations, automation management, system architecture, and dedicated execution on an ongoing retainer basis.",
              provider: { "@id": "https://ord.studio/#business" },
            },
          },
        ],
      },
    },

    // ── Founder ────────────────────────────────────────────────────────────
    {
      "@type": "Person",
      "@id": "https://ord.studio/#andrei",
      name: "Andrei Costașco",
      givenName: "Andrei",
      familyName: "Costașco",
      jobTitle: "Founder & Web Developer",
      description:
        "Andrei Costașco is the founder and lead developer of ORD Studio, a web design and digital operations studio based in Chișinău, Moldova. He works directly with clients on every project from audit through build and ongoing support.",
      worksFor: { "@id": "https://ord.studio/#business" },
      url: "https://ord.studio",
      sameAs: [
        "https://github.com/andreicostascodev",
        "https://www.linkedin.com/in/andrei-costasco",
      ],
    },

    // ── Website ────────────────────────────────────────────────────────────
    {
      "@type": "WebSite",
      "@id": "https://ord.studio/#website",
      url: "https://ord.studio",
      name: "ORD Studio",
      description:
        "Web design, automation, and digital operations for founders and small businesses. Based in Chișinău, Moldova.",
      publisher: { "@id": "https://ord.studio/#business" },
      inLanguage: "en",
    },

    // ── FAQ ────────────────────────────────────────────────────────────────
    {
      "@type": "FAQPage",
      "@id": "https://ord.studio/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does ORD Studio do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ORD Studio designs and builds websites, automations, and operating systems for founders and small businesses. We help reduce manual work, fix broken workflows, and build digital foundations that support business growth.",
          },
        },
        {
          "@type": "Question",
          name: "Where is ORD Studio based?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ORD Studio is based in Chișinău, Moldova. We work remotely with clients across Europe and worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "Who founded ORD Studio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ORD Studio was founded by Andrei Costașco, a web developer based in Chișinău, Moldova. He is the direct point of contact on every project.",
          },
        },
        {
          "@type": "Question",
          name: "Who does ORD Studio work with?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ORD Studio works with founders and small businesses — typically early-stage or scaling — who have outgrown manual processes but are not ready for a full in-house team.",
          },
        },
        {
          "@type": "Question",
          name: "What is the free audit call?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The audit call is a free 30-minute conversation where ORD Studio reviews your current tools, website, workflows, and bottlenecks. At the end you get a clear read on what's working, what's not, and what's recommended — with no commitment required.",
          },
        },
        {
          "@type": "Question",
          name: "How does ORD Studio price its services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "There are no fixed public rates because every business has different needs and scope. Pricing is determined after the free audit call based on what's actually required.",
          },
        },
        {
          "@type": "Question",
          name: "Does ORD Studio offer ongoing support after a project is launched?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. ORD Studio offers monthly support and an ops retainer for businesses that need ongoing updates, maintenance, and system improvements after launch. We do not hand off and disappear.",
          },
        },
        {
          "@type": "Question",
          name: "Can ORD Studio work with an existing website or tech stack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. ORD Studio can work within an existing setup or rebuild where it makes sense. We do not push rewrites unless there is a clear reason. The audit call usually makes that obvious.",
          },
        },
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${firaCode.variable} ${cormorantGaramond.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <BookingProvider>
            {children}
          </BookingProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
