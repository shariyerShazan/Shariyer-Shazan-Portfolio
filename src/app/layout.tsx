import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import FrameBorder from "@/components/FrameBorder";
import Navbar from "@/components/Navbar";
import { AOSInit } from "@/components/AOSInit";
import CustomCursor from "@/components/CustomCursor";
import { GameModeProvider } from "@/context/GameModeContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shariyer-shazan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shariyer Shazan | Lead Software & DevOps Engineer — YouFresh (Grovr)",
    template: "%s | Shariyer Shazan",
  },
  applicationName: "Shariyer Shazan Portfolio",
  category: "technology",
  verification: {
    google: "google1d6343d8e9a74899",
  },
  description:
    "Shariyer Shazan — Lead Software & DevOps Engineer at YouFresh LLC, building Grovr: Health 360 (Google Play & App Store). NestJS Core Contributor, AWS EKS & Kubernetes.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Shariyer Shazan",
    "Md Shariyer Shazan",
    "Shariyer Shazan YouFresh",
    "Shariyer Shazan Grovr",
    "Shariyer Shazan DevOps Engineer",
    "Shariyer Shazan Software Engineer",
    "Shariyer Shazan Lead Software Engineer",
    "YouFresh LLC",
    "YouFresh Lead Software & DevOps Engineer",
    "Grovr Health 360",
    "Grovr Developer",
    "Grovr App Engineer",
    "Lead Software & DevOps Engineer",
    "DevOps Software Engineer",
    "NestJS Core Contributor",
    "AWS EKS Kubernetes Engineer",
    "Terraform Ansible DevOps",
    "React Native Expo Published App",
    "LiveKit WebRTC Engineer",
    "RevenueCat Stripe Connect Developer",
    "TypeScript NestJS Node.js Architect",
    "Dhaka DevOps & Software Engineer",
    "Bangladesh Lead Software Engineer",
  ],
  authors: [{ name: "Md Shariyer Shazan", url: siteUrl }],
  creator: "Md Shariyer Shazan",
  publisher: "Md Shariyer Shazan",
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
  icons: {
    icon: [{ url: "/profile.jpg", sizes: "any" }],
    apple: [{ url: "/profile.jpg", sizes: "180x180", type: "image/jpeg" }],
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: siteUrl,
    firstName: "Md Shariyer",
    lastName: "Shazan",
    username: "shariyerShazan",
    title: "Shariyer Shazan | Lead Software & DevOps Engineer — YouFresh (Grovr)",
    description:
      "Lead Software & DevOps Engineer at YouFresh LLC leading Grovr: Health 360 (published on Google Play & App Store). NestJS Core Contributor, AWS EKS, Kubernetes & Terraform.",
    siteName: "Shariyer Shazan — Lead Software & DevOps Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shariyer Shazan | Lead Software & DevOps Engineer — YouFresh (Grovr)",
    description:
      "Lead Software & DevOps Engineer at YouFresh LLC leading Grovr: Health 360 (published on Google Play & App Store). NestJS Core Contributor, AWS EKS & Kubernetes.",
    creator: "@SJan_1293",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      "name": "Shariyer Shazan",
      "alternateName": ["Md Shariyer Shazan", "Shazan", "shariyerShazan"],
      "givenName": "Md Shariyer",
      "familyName": "Shazan",
      "jobTitle": "Lead Software & DevOps Engineer",
      "description":
        "Shariyer Shazan (Md Shariyer Shazan) is a Lead Software & DevOps Engineer at YouFresh LLC leading Grovr: Health 360 (published on Google Play Store & Apple App Store) and a verified NestJS core framework contributor (3 merged PRs). Specializes in backend systems, full-stack ecosystems, cloud architecture, and AWS/Kubernetes DevOps.",
      "url": siteUrl,
      "mainEntityOfPage": {
        "@id": `${siteUrl}/#profilepage`,
      },
      "image": {
        "@type": "ImageObject",
        "url": `${siteUrl}/profile.jpg`,
        "caption": "Shariyer Shazan — Lead Software & DevOps Engineer at YouFresh LLC (Grovr: Health 360)",
      },
      "email": "mailto:shariyershazan1@gmail.com",
      "nationality": "Bangladeshi",
      "knowsLanguage": ["English", "Bengali", "Hindi", "Urdu"],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Tejgaon",
        "addressRegion": "Dhaka",
        "addressCountry": "Bangladesh",
      },
      "alumniOf": [
        {
          "@type": "EducationalOrganization",
          "name": "Southeast University",
          "url": "https://www.seu.edu.bd",
        },
        {
          "@type": "EducationalOrganization",
          "name": "BAF Shaheen College",
        },
      ],
      "worksFor": {
        "@id": `${siteUrl}/#youfresh`,
      },
      "affiliation": [
        {
          "@id": `${siteUrl}/#youfresh`,
        },
        {
          "@type": "Organization",
          "name": "Softvence",
          "description": "Software engineering company behind the Canine Registry SaaS platform.",
        },
        {
          "@type": "Organization",
          "name": "NestJS",
          "url": "https://github.com/nestjs/nest",
        },
      ],
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Lead Software & DevOps Engineer",
        "alternateName": ["DevOps Engineer", "Software Engineer", "Lead Software Engineer", "Backend Architect"],
        "occupationLocation": {
          "@type": "Country",
          "name": "United States (Remote from Bangladesh)",
        },
        "description":
          "Leads end-to-end software engineering, cloud architecture, and AWS/Kubernetes DevOps for Grovr: Health 360 at YouFresh LLC, taking complex products to published apps on Google Play Store, Apple App Store, and production AWS cloud.",
        "skills":
          "TypeScript, JavaScript, Bash, Node.js, NestJS, Express.js, AWS EKS, EC2, k3s, Kubernetes, Terraform, Ansible, Docker, Helm, Jenkins, GitHub Actions, Prometheus, Grafana, Nginx, Caddy, Kafka, gRPC, GraphQL, PostgreSQL, Prisma, MongoDB, Mongoose, Redis, React, Next.js, Vite, Three.js, React Native, Expo, Socket.IO, LiveKit WebRTC, OpenAI, Google Gemini, Claude, LangChain, MCP, Stripe Connect, RevenueCat, Jest",
      },
      "knowsAbout": [
        "DevOps Engineering",
        "Software Engineering",
        "Cloud Architecture",
        "Grovr: Health 360",
        "YouFresh LLC",
        "Kubernetes, AWS EKS & k3s",
        "Terraform Infrastructure as Code",
        "Ansible Configuration Management",
        "Helm Charts",
        "Prometheus & Grafana Observability",
        "NestJS Core Framework",
        "Node.js & TypeScript",
        "React Native & Expo (Google Play Store & Apple App Store)",
        "Next.js & Three.js",
        "Distributed Microservices (Apache Kafka, gRPC, GraphQL, Redis)",
        "Real-Time Systems (Socket.IO, LiveKit WebRTC)",
        "AI Systems (OpenAI, Google Gemini, Claude, LangChain, MCP)",
        "Stripe Connect & RevenueCat (Apple IAP & Google Play Billing)",
      ],
      "sameAs": [
        "https://www.linkedin.com/in/md-shariyerShazan",
        "https://github.com/shariyerShazan",
        "https://x.com/SJan_1293",
        "https://www.facebook.com/darling.shazan",
        "https://instagram.com/shariyer.shazan",
      ],
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#youfresh`,
      "name": "YouFresh LLC",
      "alternateName": ["YouFresh", "GvrTech"],
      "description":
        "Healthcare, AI nutrition, and telehealth technology company behind Grovr: Health 360 across iOS, Android, Web, and AWS Cloud.",
      "brand": {
        "@id": `${siteUrl}/#grovr`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "Shariyer Shazan — Lead Software & DevOps Engineer",
      "alternateName": "Shariyer Shazan Portfolio",
      "description":
        "Official portfolio of Shariyer Shazan (Md Shariyer Shazan), Lead Software & DevOps Engineer at YouFresh LLC (Grovr: Health 360) and NestJS Core Contributor.",
      "publisher": {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      "url": siteUrl,
      "name": "Shariyer Shazan | Lead Software & DevOps Engineer — YouFresh (Grovr)",
      "isPartOf": {
        "@id": `${siteUrl}/#website`,
      },
      "mainEntity": {
        "@id": `${siteUrl}/#person`,
      },
      "about": {
        "@id": `${siteUrl}/#person`,
      },
      "dateCreated": "2025-08-01",
      "dateModified": "2027-01-01",
      "description":
        "Official portfolio of Shariyer Shazan — Lead Software & DevOps Engineer at YouFresh LLC, building Grovr: Health 360 (published on Google Play Store & Apple App Store) and contributing to NestJS Core.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#grovr`,
      "name": "Grovr: Health 360",
      "alternateName": ["Grovr", "Grovr Health 360", "grovr360"],
      "applicationCategory": "HealthApplication",
      "operatingSystem": "iOS, Android, Web, AWS Cloud",
      "description":
        "Multi-platform healthcare, AI nutrition tracking, interactive 3D wellness (grovr360), and telehealth ecosystem by YouFresh LLC — built, passed store compliance review, and published on the Google Play Store & Apple App Store (React Native Expo), paired with Next.js & Three.js web/admin dashboards, NestJS + Prisma + Redis + LiveKit WebRTC + RevenueCat + Stripe Connect backend, and two-tier AWS Kubernetes cloud infrastructure (EKS + EC2 k3s).",
      "author": {
        "@id": `${siteUrl}/#person`,
      },
      "creator": {
        "@id": `${siteUrl}/#person`,
      },
      "publisher": {
        "@id": `${siteUrl}/#youfresh`,
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#waave`,
      "name": "Waave",
      "applicationCategory": "SocialNetworkingApplication",
      "operatingSystem": "All",
      "description":
        "Enterprise-grade NestJS microservices platform featuring 10 services, gRPC/Kafka messaging, Redis caching, Double Ratchet E2EE Chat, and Model Context Protocol (MCP) AI Agents.",
      "creator": {
        "@id": `${siteUrl}/#person`,
      },
      "downloadUrl": "https://github.com/shariyerShazan/my-product",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#finn`,
      "name": "Finn",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "All",
      "description":
        "Real-time auction and classified ads marketplace featuring fixed price checkouts, live bidding systems, Socket.io chat, and Stripe Connect pay splitting.",
      "creator": {
        "@id": `${siteUrl}/#person`,
      },
      "downloadUrl": "https://github.com/shariyerShazan/Finn-Nestjs-Marketplace-Backend",
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who is Shariyer Shazan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Shariyer Shazan (Md Shariyer Shazan) is a Lead Software & DevOps Engineer at YouFresh LLC and a verified core contributor to the NestJS framework (3 merged pull requests in nestjs/nest). He specializes in backend systems, full-stack mobile/web apps, and AWS/Kubernetes DevOps.",
          },
        },
        {
          "@type": "Question",
          "name": "What does Shariyer Shazan build at YouFresh LLC and Grovr?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "At YouFresh LLC, Shariyer Shazan leads end-to-end engineering, cloud architecture, and DevOps for Grovr: Health 360 — a multi-platform wellness and telehealth ecosystem published on the Google Play Store and Apple App Store, built with React Native (Expo), Next.js, Three.js, NestJS, PostgreSQL, Redis, LiveKit WebRTC, RevenueCat, Stripe Connect, OpenAI Vision/Voice, Terraform (AWS EKS), Ansible (EC2 k3s), Prometheus, and Grafana.",
          },
        },
        {
          "@type": "Question",
          "name": "What DevOps and Software Engineering technologies does Shariyer Shazan specialize in?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "His core stack spans TypeScript, Node.js, NestJS, Next.js, React Native (Expo), Three.js, PostgreSQL, MongoDB, Redis, Prisma, Apache Kafka, gRPC, GraphQL, Socket.IO, LiveKit WebRTC, AWS (EKS, EC2, VPC, ECR, Multi-AZ RDS, ElastiCache, S3, ALB), Kubernetes, k3s, Helm, Terraform, Ansible, Docker, GitHub Actions, Jenkins, Prometheus, Grafana, OpenAI, Google Gemini, LangChain, and MCP.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased text-slate-200 bg-[#08090d] min-h-screen relative selection:bg-[#00f0ff]/20 selection:text-white`}>
        {/* Subtle top ambient spotlight for linear/vercel depth */}
        <div className="bg-spotlight" />

        {/* Inject JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <GameModeProvider>
          <AOSInit />
          <CustomCursor />
          <Navbar />
          <FrameBorder />
          <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </main>
        </GameModeProvider>
      </body>
    </html>
  );
}
