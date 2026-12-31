"use client";

import React from "react";
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/TechStack";
import Experience from "@/components/sections/Experience";
import OpenSource from "@/components/sections/OpenSource";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import { AOSInit } from "@/components/AOSInit";
import { GameMode } from "@/components/GameMode";
import { useGameMode } from "@/context/GameModeContext";
import { portfolioData } from "@/config/portfolioData";

export default function Home() {
  const { isGameActive } = useGameMode();

  return (
    <div className="flex flex-col gap-2 relative">
      <AOSInit />
      
      {/* Semantic Knowledge Graph Profile for Search Engines & AI Crawlers */}
      <section aria-label="Professional Profile & Biography" className="sr-only">
        <h2>About Shariyer Shazan — Lead Software &amp; DevOps Engineer</h2>
        <p>
          Md Shariyer Shazan is a Lead Software &amp; DevOps Engineer based in Tejgaon, Dhaka, Bangladesh, specializing in
          backend systems, full-stack ecosystems, cloud architecture, and AWS/Kubernetes DevOps — taking complex products
          from system design and code all the way to published apps on the Google Play Store &amp; Apple App Store and production AWS cloud.
        </p>
        <p>
          At YouFresh LLC (Jun 2026 – Present, Remote, USA), he progressed from Lead Software Engineer (Jun 2026 – Dec 2026)
          to Lead Software &amp; DevOps Engineer (Jan 2027 – Present), leading end-to-end product engineering, cloud architecture,
          and DevOps operations for Grovr: Health 360 — passing store compliance review and publishing the React Native (Expo) app
          on the Google Play Store &amp; Apple App Store alongside Next.js &amp; Three.js web/admin dashboards,
          NestJS/PostgreSQL/Redis backend APIs, LiveKit WebRTC consultations, RevenueCat IAP, Stripe Connect, OpenAI Vision/Voice,
          and two-tier AWS EKS (Terraform) &amp; EC2 k3s (Ansible) infrastructure monitored with Prometheus and Grafana.
        </p>
        <p>
          Previously at Softvence (Aug 2025 – Oct 2026), he progressed from Backend Developer (Aug 2025 – Mar 2026)
          to Full-Stack Developer (Apr 2026 – Oct 2026), architecting a Canine Registry SaaS Platform with NestJS, PostgreSQL,
          Prisma, Stripe, Cloudinary, React, TypeScript, Vite, and Redux Toolkit.
        </p>
        <p>
          Open Source: Shariyer Shazan is an official core framework contributor to NestJS (nestjs/nest) with three merged pull requests in the master branch:
          PR #17430 (Singleton Provider Reuse in Lazily Loaded Modules),
          PR #17618 (Provider Discovery for Custom Decorators &amp; Value Providers), and
          PR #17631 (Lazy Module Logger Lifecycle Restoration).
        </p>
        <p>
          Core Technologies: TypeScript, JavaScript, Bash, Node.js, NestJS, Express.js, Apache Kafka, gRPC, GraphQL, Socket.IO,
          WebRTC, LiveKit, PostgreSQL, MongoDB, Redis, Prisma, Mongoose, AWS (EKS, EC2, VPC, ECR, Multi-AZ RDS, ElastiCache, S3, ALB, IAM),
          Kubernetes, k3s, Helm, Terraform, Ansible, Docker, Jenkins, GitHub Actions, Prometheus, Grafana, Nginx, Caddy, Linux,
          React, Next.js, React Native, Expo, Vite, Redux Toolkit, Tailwind CSS, Three.js, OpenAI, Google Gemini, Claude,
          LangChain, Model Context Protocol (MCP), Stripe Connect, RevenueCat, Firebase, Cloudinary, Jest, Cursor, and pnpm.
        </p>
        <p>
          Contact: Email shariyershazan1@gmail.com, LinkedIn https://www.linkedin.com/in/md-shariyerShazan, GitHub https://github.com/shariyerShazan.
        </p>
      </section>

      <Hero />
      <Skills />
      <Experience />
      <OpenSource />
      <Projects />
      <Education />
      <Contact />
      
      {isGameActive && <GameMode />}
      
      <footer className="py-16 text-center font-sans text-xs flex flex-col items-center gap-3 w-full border-t border-white/[0.08] mt-16">
        <p className="text-slate-300 tracking-wide text-xs sm:text-sm font-medium">
          &copy; {new Date().getFullYear()} {portfolioData.name} &mdash; {portfolioData.role}
        </p>
        <p className="text-slate-500 text-xs tracking-normal max-w-lg">
          Architecting resilient cloud-native ecosystems, distributed microservices &amp; real-time platforms.
        </p>
      </footer>
    </div>
  );
}
