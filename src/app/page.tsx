import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  ArrowRight, Shield, Cpu, Code, Database, Cloud, 
  Layers, Users, CheckCircle, Zap, Activity, MessageSquare, ExternalLink, MapPin, ShoppingBag, GraduationCap 
} from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { getFeaturedProjects } from "../data/projects";
import { siteConfig } from "../data/seo/site";

export const metadata: Metadata = {
  title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
  description:
    "Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    description:
      "Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    description:
      "Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.",
  }
};

// Real tech expertise categories
const techExpertise = [
  {
    category: "Frontend",
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
  },
  {
    category: "Backend",
    techs: ["Node.js", "Express", "Java", "Spring Boot"]
  },
  {
    category: "Mobile",
    techs: ["Flutter", "Dart", "iOS (Swift)", "Android (Kotlin)"]
  },
  {
    category: "Database & Cache",
    techs: ["PostgreSQL", "MySQL", "MongoDB", "Redis"]
  },
  {
    category: "Cloud & Ops",
    techs: ["AWS", "Docker", "Kubernetes", "GitHub Actions"]
  },
  {
    category: "AI & Data Science",
    techs: ["Python", "PyTorch", "TensorFlow", "Computer Vision"]
  },
  {
    category: "Cybersecurity",
    techs: ["OWASP Testing", "Vulnerability Assessment", "Secure SDLC", "Threat Modeling"]
  },
  {
    category: "Testing & QA",
    techs: ["Selenium", "Playwright", "Postman API", "JMeter Performance"]
  }
];

const processes = [
  { step: "01", name: "Discover", desc: "We study project goals, requirements, constraints, and business outcomes." },
  { step: "02", name: "Architect", desc: "Design secure, modular systems, cloud configurations, and database schemas." },
  { step: "03", name: "Build", desc: "Implement clean, reusable code using Git workflows and secure codings standards." },
  { step: "04", name: "Test", desc: "Continuous functional, performance, integration, and user-acceptance testing." },
  { step: "05", name: "Secure", desc: "OWASP vulnerability scanning, authorization reviews, and source code auditing." },
  { step: "06", name: "Deploy & Optimize", desc: "Release via CI/CD, monitor logs, analyze analytics, and scale infrastructures." }
];

const industries = [
  { name: "Fintech", desc: "Secure transaction processing, wallet systems, and regulatory alignment.", href: "/industries/fintech" },
  { name: "Healthcare", desc: "HIPAA-compliant platforms, medical apps, and diagnostics software.", href: "/industries/healthcare" },
  { name: "Education", desc: "LMS systems, digital class modules, and AI education helpers.", href: "/industries/education" },
  { name: "E-Commerce", desc: "Highly-scalable checkouts, recommendations, and inventory systems.", href: "/industries/ecommerce" },
  { name: "Startups", desc: "Fast-to-market MVPs, cloud setups, and rapid feature scaling.", href: "/industries/startups" },
  { name: "Enterprises", desc: "Legacy migration, secure microservices, and internal admin workflows.", href: "/industries/enterprises" }
];

const recentInsights = [
  {
    title: "Why Secure Software Development Matters for Modern Businesses",
    category: "Cybersecurity",
    slug: "secure-software-development",
    date: "Aug 12, 2026",
    readingTime: "5 min read"
  },
  {
    title: "How AI Is Transforming Business Automation",
    category: "AI & Innovation",
    slug: "ai-business-automation",
    date: "Aug 08, 2026",
    readingTime: "6 min read"
  },
  {
    title: "Web Application Security Best Practices",
    category: "Security Testing",
    slug: "web-app-security-best-practices",
    date: "Jul 29, 2026",
    readingTime: "8 min read"
  }
];

export default function Home() {
  return (
    <div className="relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-white bg-grid-pattern">
        {/* Abstract Glow circles */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-orange-400/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-amber-300/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="max-w-3xl space-y-8 animate-fade-in-up">
            
            {/* Tagline pill */}
            <div className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 text-xs text-brand-cyan font-semibold">
              <Shield className="w-3.5 h-3.5" />
              <span>Secure. Intelligent. Scalable.</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-jakarta">
              Software &amp; AI Solutions <br />
              <span className="text-gradient">Built for Modern Businesses</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.
            </p>
            

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-brand-blue to-brand-cyan hover:opacity-95 hover:shadow-lg hover:shadow-amber-600/20 transition-all duration-300"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-300"
              >
                Explore Our Services
              </Link>
              <a
                href="https://wa.me/918281184608?text=Hello%20Lucid8%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-bold text-brand-cyan bg-amber-50 border border-amber-200 hover:bg-amber-100/70 transition-colors duration-300"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Talk to an Expert
              </a>
            </div>

            {/* Local SEO Region Presence Quick Links */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <div className="flex items-center text-slate-500 font-semibold mr-1">
                <MapPin className="w-3.5 h-3.5 text-brand-cyan mr-1" />
                <span>Serving Businesses In:</span>
              </div>
              <Link href="/locations/kerala" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Kerala</Link>
              <Link href="/locations/kochi" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Kochi</Link>
              <Link href="/locations/kannur" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Kannur</Link>
              <Link href="/locations/kozhikode" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Kozhikode</Link>
              <Link href="/locations/thiruvananthapuram" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Thiruvananthapuram</Link>
              <Link href="/locations/thrissur" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Thrissur</Link>
              <Link href="/locations/bangalore" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Bangalore</Link>
              <Link href="/locations/bangalore/indiranagar" className="hover:text-brand-cyan transition-colors bg-slate-100 border border-slate-200 hover:border-brand-cyan/40 px-2.5 py-1 rounded-md">Indiranagar</Link>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST / CAPABILITIES STRIP */}
      <section className="bg-slate-50 border-y border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Core Architecture Pillars</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              { name: "Software Development", icon: <Code className="w-5 h-5 text-brand-blue" /> },
              { name: "AI Development", icon: <Cpu className="w-5 h-5 text-brand-cyan" /> },
              { name: "Web & Mobile Apps", icon: <Layers className="w-5 h-5 text-brand-purple" /> },
              { name: "SaaS Platforms", icon: <Zap className="w-5 h-5 text-brand-blue" /> },
              { name: "Cloud & DevOps", icon: <Cloud className="w-5 h-5 text-brand-cyan" /> },
              { name: "Cybersecurity & QA", icon: <Shield className="w-5 h-5 text-brand-purple" /> }
            ].map((pillar, idx) => (
              <div key={idx} className="flex flex-col items-center p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                <div className="mb-2">{pillar.icon}</div>
                <span className="text-xs font-semibold text-slate-700">{pillar.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT LUCID8 SECTION */}
      <section className="py-24 bg-white bg-dot-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Engineering-First Philosophy</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-jakarta">
                Delivering Secure, Quality Software Ecosystems
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Lucid8 is built upon a foundation of security by design, scalable codebase structures, and transparent workflows. Serving forward-thinking enterprises, mid-market businesses, and technology startups across Kerala, Bangalore (Bengaluru), and international markets, we engineer software that supports high concurrency, protects user data, and delivers measurable business outcomes.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                Whether deploying custom Generative AI agents, developing Next.js web applications, engineering cross-platform Flutter mobile apps, building multi-tenant SaaS platforms, or launching e-commerce and e-learning portals, our focus remains on high-end engineering discipline.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center text-sm font-bold text-brand-cyan hover:text-brand-blue"
                >
                  <span>Learn More About Lucid8</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
                <Link
                  href="/locations"
                  className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-slate-900"
                >
                  <span>Explore Service Locations</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>
            
            <div className="lg:col-span-5 bg-white border border-slate-200 shadow-sm rounded-2xl p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900 font-jakarta">Our Standard Metrics</h3>
              <div className="space-y-4">
                {[
                  { label: "Regional Focus", val: "Kerala & Bangalore (Bengaluru)" },
                  { label: "Core Competencies", val: "Software, AI, SaaS, Web & Mobile" },
                  { label: "Security-First Integration", val: "Continuous OWASP Code Reviews" },
                  { label: "Direct Communication", val: "Fast WhatsApp & Slack Engineering Access" }
                ].map((metric, idx) => (
                  <div key={idx} className="border-b border-slate-200 pb-3 last:border-0 last:pb-0">
                    <p className="text-xs text-slate-500 font-medium">{metric.label}</p>
                    <p className="text-sm font-bold text-slate-900 mt-1">{metric.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW GRID */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">Capability Ecosystem</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-jakarta">
              Explore Our Core Engineering Divisions
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Custom software, artificial intelligence, SaaS architectures, mobile applications, and cloud systems engineered for scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              title="Custom Software Development"
              description="Enterprise system development, custom business software, scalable architectures, and database structures."
              href="/services/software-development"
              icon={<Code className="w-5 h-5" />}
            />
            <ServiceCard 
              title="AI Development & Automation"
              description="Generative AI, autonomous agents, predictive modeling, data pipelines, and intelligent workflow automation."
              href="/services/ai-development"
              icon={<Cpu className="w-5 h-5" />}
            />
            <ServiceCard 
              title="Web Application Development"
              description="High-performance client dashboards, corporate portals, and modern Next.js web applications."
              href="/services/web-development"
              icon={<Layers className="w-5 h-5" />}
            />
            <ServiceCard 
              title="Mobile App Development"
              description="iOS, Android, and cross-platform mobile apps with secure APIs built using Flutter."
              href="/services/mobile-app-development"
              icon={<Activity className="w-5 h-5" />}
            />
            <ServiceCard 
              title="SaaS Application Development"
              description="Multi-tenant cloud architectures, subscription billing, automated onboarding, and scalable APIs."
              href="/services/saas-development"
              icon={<Zap className="w-5 h-5" />}
            />
            <ServiceCard 
              title="E-Commerce Development"
              description="Multi-vendor marketplaces, custom online storefronts, and conversion-optimized checkout experiences."
              href="/services/ecommerce-development"
              icon={<ShoppingBag className="w-5 h-5" />}
            />
            <ServiceCard 
              title="E-Learning Platform Development"
              description="Custom Learning Management Systems (LMS), video course streaming, quizzes, and digital certificates."
              href="/services/e-learning-development"
              icon={<GraduationCap className="w-5 h-5" />}
            />
            <ServiceCard 
              title="Cybersecurity Strategy"
              description="Defensive architecture consulting, vulnerability mitigations, and compliance strategies."
              href="/services/cybersecurity"
              icon={<Shield className="w-5 h-5" />}
            />
            <ServiceCard 
              title="Software Testing & QA"
              description="Quality engineering, functional testing, API testing, and test automation frameworks."
              href="/services/software-testing"
              icon={<CheckCircle className="w-5 h-5" />}
            />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center px-5 py-2.5 bg-white border border-slate-300 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shadow-sm"
            >
              <span>Explore All Service Capabilities</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TECH EXPERTISE GRID */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Modern Stack Integration</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-jakarta">
              Technology Stack Matrix
            </h2>
            <p className="text-slate-600 text-sm">
              We build solutions with industry-standard, robust technologies tailored for enterprise scalability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techExpertise.map((item, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-6 rounded-xl space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-cyan font-jakarta">
                  {item.category}
                </h3>
                <ul className="space-y-2">
                  {item.techs.map((tech, techIdx) => (
                    <li key={techIdx} className="text-sm text-slate-700 flex items-center">
                      <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mr-2" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY LUCID8 */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">Why Partner With Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-jakarta">
              Enterprise Engineering Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Engineering-First Approach",
                desc: "We prioritize write quality, system modularity, and readable code documentation over quick templates.",
                icon: <Code className="w-5 h-5 text-brand-blue" />
              },
              {
                title: "Security by Design",
                desc: "Security isn't a post-process; we integrate dependency scans, security checks, and threat mitigation early.",
                icon: <Shield className="w-5 h-5 text-brand-cyan" />
              },
              {
                title: "Scalable Architecture",
                desc: "Systems built to manage growing requests, database records, and concurrency loads cleanly.",
                icon: <Database className="w-5 h-5 text-brand-purple" />
              },
              {
                title: "Quality-Focused Delivery",
                desc: "Comprehensive testing workflows spanning manual user flows, unit tests, and automated regressions.",
                icon: <Zap className="w-5 h-5 text-amber-600" />
              },
              {
                title: "Modern Technology Stack",
                desc: "Leveraging performance frameworks like Next.js, robust DB systems, and responsive cloud providers.",
                icon: <Layers className="w-5 h-5 text-sky-600" />
              },
              {
                title: "Business-Oriented Solutions",
                desc: "We align code metrics with real user goals, speed optimizations, and corporate deliverables.",
                icon: <Users className="w-5 h-5 text-emerald-600" />
              }
            ].map((prop, idx) => (
              <div key={idx} className="bg-white border border-slate-200 shadow-sm p-6 rounded-xl space-y-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 border border-slate-200 text-slate-800">
                  {prop.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 font-jakarta">{prop.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROCESS TIMELINE */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Structured Execution</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-jakarta">
              Our Software Delivery Process
            </h2>
            <p className="text-slate-600 text-sm">
              We apply systematic stages to ensure robust results from discovery to operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
            {processes.map((p, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-3 relative">
                <div className="text-2xl font-black text-brand-cyan/30 font-mono">{p.step}</div>
                <h3 className="text-sm font-bold text-slate-900 font-jakarta">{p.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INDUSTRIES */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">Target Sectors</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-jakarta">
              Industries We Solve Challenges For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => (
              <Link
                key={idx}
                href={ind.href}
                className="group p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-brand-purple/50 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-purple transition-colors font-jakarta">
                  {ind.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {ind.desc}
                </p>
                <div className="text-xs font-bold text-brand-purple flex items-center mt-4">
                  <span>Explore Industry Solutions</span>
                  <ArrowRight className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SELECTED WORK / PROJECTS */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Selected Projects</span>
              <h2 className="text-3xl font-bold text-slate-900 font-jakarta">Proven Architectures & Live Systems</h2>
            </div>
            <Link 
              href="/projects"
              className="text-sm font-semibold text-brand-cyan hover:underline flex items-center space-x-1"
            >
              <span>Explore all {getFeaturedProjects().length}+ portfolio projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {getFeaturedProjects().map((proj) => (
              <div 
                key={proj.id} 
                className="bg-white border border-slate-200 shadow-sm rounded-2xl p-7 flex flex-col justify-between hover:border-brand-cyan/50 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{proj.sector}</span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      {proj.status}
                    </span>
                  </div>
                  <Link href={`/projects/${proj.slug}`}>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-cyan transition-colors font-jakarta leading-snug">
                      {proj.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {proj.description}
                  </p>

                  {proj.metrics && proj.metrics.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-lg">
                      {proj.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="text-center">
                          <div className="text-[11px] font-extrabold text-brand-cyan">{m.value}</div>
                          <div className="text-[9px] uppercase tracking-wider text-slate-500">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies.slice(0, 3).map((t, tIdx) => (
                      <span key={tIdx} className="bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-[11px] text-slate-700 font-mono">
                        {t}
                      </span>
                    ))}
                    {proj.technologies.length > 3 && (
                      <span className="bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-[11px] text-slate-500 font-mono">
                        +{proj.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-xs font-semibold text-brand-cyan hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1" />
                        Live Demo
                      </a>
                    )}
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center text-xs font-bold text-brand-blue group-hover:text-brand-cyan transition-colors ml-auto"
                    >
                      <span>Breakdown</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INSIGHTS PREVIEW */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-purple">Company Insights</span>
              <h2 className="text-3xl font-bold text-slate-900 font-jakarta">Articles & Technical Engineering Analysis</h2>
            </div>
            <Link 
              href="/insights"
              className="text-sm font-semibold text-brand-purple hover:underline flex items-center space-x-1"
            >
              <span>Read all publications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentInsights.map((art, idx) => (
              <Link
                key={idx}
                href={`/insights/${art.slug}`}
                className="group flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-brand-purple/50 hover:shadow-lg transition-all duration-300 h-full"
              >
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-brand-purple">{art.category}</span>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-purple transition-colors font-jakarta leading-snug">
                    {art.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-6">
                  <span>{art.date}</span>
                  <span>{art.readingTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-24 bg-white relative overflow-hidden bg-dot-pattern border-t border-slate-200">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-400/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight font-jakarta">
            Have a technology challenge? <br />
            <span className="text-gradient">Let&apos;s build the solution.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Partner with Lucid8&apos;s consulting engineers to audit systems, design artificial intelligence frameworks, optimize cloud architecture, and build custom web/mobile platforms.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-brand-blue to-brand-cyan hover:opacity-95 transition-all duration-300 shadow-md shadow-amber-600/20"
            >
              Talk to an Expert
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-300"
            >
              Contact Lucid8
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
