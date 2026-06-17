import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleUserRound,
  ClipboardCheck,
  FlaskConical,
  Headphones,
  Hospital,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Network,
  Phone,
  ShieldCheck,
  Stethoscope,
  TestTube2,
  Truck,
  UsersRound,
  X
} from "lucide-react";
import "./styles.css";

const ASSETS = `${import.meta.env.BASE_URL}assets/`;
const LOGO = `${ASSETS}labsaarthi-logo-square-cropped.webp`;

const navItems = [
  { label: "Home", href: "#/" },
  { label: "About", href: "#/about" },
  { label: "Why LabSaarthi", href: "#/why-labsaarthi" },
  { label: "Capabilities", href: "#/capabilities" },
  { label: "Book a Demo", href: "#/book-demo" }
];

const capabilities = [
  {
    title: "LIMS",
    subtitle: "Laboratory Information Management System",
    icon: FlaskConical,
    points: ["Sample registration and barcode tracking", "Test management and workflow automation", "Quality control and instrument integration"]
  },
  {
    title: "STS",
    subtitle: "Sample Transport System",
    icon: Truck,
    points: ["Tray and bag level tracking", "Rider handover and OTP verification", "Route optimization and ETA updates"]
  },
  {
    title: "AI Reporting",
    subtitle: "Intelligent Reporting",
    icon: BarChart3,
    points: ["Rule-based validation engine", "Auto-approval of routine reports", "Smart templates and consistent branding"]
  },
  {
    title: "Machine Integration",
    subtitle: "Seamless Device Connectivity",
    icon: Microscope,
    points: ["Bi-directional data sync", "Error reduction and accuracy", "Supports 1000+ devices"]
  },
  {
    title: "HIMS",
    subtitle: "Hospital Information Management System",
    icon: Hospital,
    points: ["OPD, IPD and billing integration", "Doctor and department management", "EMR and clinical documentation"]
  },
  {
    title: "ERP",
    subtitle: "Enterprise Resource Planning",
    icon: Building2,
    points: ["Finance and accounting", "HR and payroll management", "Inventory and procurement"]
  }
];

const whyCards = [
  {
    title: "AI-Enabled Lab Reporting",
    icon: Network,
    body: "Rule-based validation engines auto-approve routine reports. Smart templates adapt to branding and deliver reports directly to patients."
  },
  {
    title: "Real-Time Sample Visibility",
    icon: MapPin,
    body: "Track every sample across its journey from collection to final reporting through barcode-driven handovers."
  },
  {
    title: "Built for Bharat's Scale",
    icon: MapPin,
    body: "Multi-tenant architecture supports hundreds of facilities on a single platform with AIIMS-level complexity."
  },
  {
    title: "Enterprise Security and Compliance",
    icon: ShieldCheck,
    body: "ABDM-compliant, ISO certified, role-based access control ensures teams see exactly what they need."
  },
  {
    title: "Clinically Adaptable Systems",
    icon: Stethoscope,
    body: "Designed around real lab workflows including QC rules, LJ charts, PACS integration, and hospital teams."
  },
  {
    title: "Connected Ecosystem Intelligence",
    icon: Network,
    body: "Integrates analyzers, radiology systems, hospital ERPs, and government portals into one diagnostic network."
  }
];

const leaders = [
  ["Suraj Kumar", "Co-Founder & CEO", "IIT Kharagpur", "leader-1.webp"],
  ["Manoj Kumar Verma", "Co-Founder & CTO", "IIT Kharagpur", "leader-2.webp"],
  ["Sanjeet Kumar", "Co-Founder & COO", "IIT Kharagpur", "leader-1.webp"],
  ["Sandeep Kumar", "Co-Founder & CAO", "IIM Calcutta", "leader-2.webp"],
  ["Vipin Kumar", "Co-Founder & CBO", "IIM Calcutta", "leader-1.webp"],
  ["Ujjwal Kumar Jha", "Co-Founder & VP-Engineering", "IIT (BHU) Varanasi", "leader-2.webp"]
];

function useHashRoute() {
  const [route, setRoute] = useState(window.location.hash.replace("#", "") || "/");
  React.useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.replace("#", "") || "/");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return route;
}

function Button({ href = "#/book-demo", children = "Request Demo", className = "", onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex h-12 items-center justify-center gap-3 rounded-md bg-teal-600 px-6 text-sm font-bold text-white shadow-card transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-100 ${className}`}
    >
      {children}
      <ArrowRight size={18} />
    </a>
  );
}

function Header({ onDemo }) {
  const route = useHashRoute();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/92 backdrop-blur-xl">
      <a className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3" href="#main">
        Skip to content
      </a>
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#/" className="flex items-center gap-3" aria-label="LabSaarthi home">
          <img src={LOGO} alt="LabSaarthi" className="h-12 w-auto object-contain" />
        </a>
        <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = route === item.href.replace("#", "");
            return (
              <a key={item.href} className={`nav-link ${active ? "nav-link-active" : ""}`} href={item.href}>
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={onDemo} className="btn-primary">
            Request Demo <ArrowRight size={18} />
          </button>
        </div>
        <button className="rounded-md border border-slate-200 p-3 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="ml-auto h-full w-80 bg-white p-6 shadow-soft"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
            >
              <div className="mb-8 flex items-center justify-between">
                <img src={LOGO} alt="LabSaarthi" className="h-11" />
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X />
                </button>
              </div>
              <div className="grid gap-4">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-lg font-semibold text-ink">
                    {item.label}
                  </a>
                ))}
                <button onClick={onDemo} className="btn-primary mt-4">
                  Request Demo <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SectionTitle({ eyebrow, title, center = false, children }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="heading-xl" dangerouslySetInnerHTML={{ __html: title }} />
      {children && <p className="mt-5 text-lg leading-8 text-muted">{children}</p>}
    </div>
  );
}

function DashboardMock() {
  return (
    <motion.div
      className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
      initial={{ y: 18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.15 }}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {["Samples in Transit", "Reports Delivered", "AI Validations"].map((label, index) => (
          <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-bold text-muted">{label}</p>
            <p className="mt-2 text-2xl font-black text-ink">{["5,678", "12,987", "92%"][index]}</p>
            <div className="mt-4 h-12 rounded-lg bg-gradient-to-r from-teal-50 to-white">
              <svg viewBox="0 0 160 48" className="h-full w-full text-teal-600">
                <path d="M4 36 C 32 4, 52 42, 78 18 S 130 24, 156 8" fill="none" stroke="currentColor" strokeWidth="3" />
              </svg>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_0.9fr]">
        <div className="rounded-xl border border-slate-100 bg-white p-5">
          <p className="text-xs font-bold text-muted">Live Facilities</p>
          <div className="mt-4 flex items-center gap-5">
            <MapPin className="h-20 w-20 text-teal-500" />
            <div>
              <p className="text-3xl font-black text-teal-700">1,200+</p>
              <p className="text-sm font-semibold text-muted">Live Facilities</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-100 bg-teal-50 p-5">
          <p className="text-xs font-bold text-muted">Notifications</p>
          {["Sample received at AIIMS Delhi", "Report auto-approved", "QC passed - Biochemistry"].map((item) => (
            <div key={item} className="mt-3 flex items-center gap-2 text-sm text-ink">
              <Check size={14} className="text-teal-600" /> {item}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-8 left-6 hidden rounded-xl border border-slate-200 bg-white p-4 shadow-card md:block">
        <p className="text-sm font-bold text-ink">Report Delivered to Patient</p>
        <p className="mt-2 text-xs font-semibold text-teal-700">via WhatsApp</p>
      </div>
    </motion.div>
  );
}

function Stats() {
  const stats = [
    ["5 Cr+", "Lab Reports Delivered", ClipboardCheck],
    ["1,200+", "Active Deployments", UsersRound],
    ["15 Cr+", "Samples Processed", TestTube2],
    ["4+ States", "Live Operations", MapPin]
  ];
  return (
    <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(([value, label, Icon]) => (
        <div key={label} className="border-b border-slate-200 p-7 last:border-b-0 sm:border-r lg:border-b-0">
          <Icon className="mb-4 h-10 w-10 text-teal-600" />
          <p className="text-4xl font-black text-teal-700">{value}</p>
          <p className="mt-1 text-lg font-semibold text-ink">{label}</p>
        </div>
      ))}
    </div>
  );
}

function HomePage({ onDemo }) {
  return (
    <>
      <section className="hero-bg overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.95fr_1.15fr] lg:px-8 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="heading-hero">The <span>Operating System</span> for Bharat's Labs.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              LabSaarthi powered by IQ-Line connects diagnostics, clinical workflows, and AI-enabled reporting into a single, scalable platform purpose-built for hospitals, labs, and healthcare networks across India.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button onClick={onDemo} className="btn-primary">Request Demo <ArrowRight size={18} /></button>
              <a href="#/capabilities" className="btn-secondary">Explore Platform <ArrowRight size={18} /></a>
            </div>
            <div className="mt-12">
              <p className="text-xs font-bold text-muted">Trusted by leading institutions across India</p>
              <div className="mt-4 flex flex-wrap gap-5 text-xl font-black text-ink/80">
                <span>AIIMS</span><span>Government of India</span><span>NHSRC</span><span>Digital India</span>
              </div>
            </div>
          </motion.div>
          <DashboardMock />
        </div>
      </section>
      <AboutPreview />
      <WhyPreview />
      <LeadershipPreview />
      <DemoBand onDemo={onDemo} />
    </>
  );
}

function AboutPreview() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle eyebrow="Who We Are" title={"Built where diagnostics<br />meets <span>intelligence.</span>"} />
            <img src={`${ASSETS}labsaarthi-building.webp`} alt="LabSaarthi healthcare building concept" className="mt-8 rounded-xl object-cover shadow-card" />
          </div>
          <div className="grid gap-7 md:grid-cols-3 lg:pt-16">
            {[
              ["What is LabSaarthi", "A next-generation healthcare operations platform connecting labs, workflows, and AI-enabled infrastructure."],
              ["The Problem We Solve", "We eliminate fragmented paper workflows, disconnected lab systems, and reporting delays."],
              ["Why It Matters", "Built to scale from tier-1 referral hospitals to last-mile primary health centres."]
            ].map(([title, body]) => (
              <div key={title}>
                <BadgeCheck className="mb-4 text-teal-600" />
                <h3 className="text-lg font-black text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10"><Stats /></div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle eyebrow="Who We Are" title={"Built where diagnostics<br />meets <span>intelligence.</span>"} />
            <div className="mt-8 space-y-8">
              {[
                ["What is LabSaarthi", "LabSaarthi is a next-generation healthcare operations platform that connects laboratory systems, clinical workflows, and AI-enabled infrastructure into a single coherent experience."],
                ["The Problem We Solve", "India's healthcare system manages millions of patients through fragmented paper workflows, disconnected lab systems, and manual reporting cycles."],
                ["Why It Matters", "With deployments across AIIMS institutions, district hospitals, and community health centres, LabSaarthi strengthens every level of care."]
              ].map(([title, body]) => (
                <div className="flex gap-5" key={title}>
                  <div className="icon-orb"><ClipboardCheck size={28} /></div>
                  <div>
                    <h3 className="text-xl font-black text-teal-700">{title}</h3>
                    <p className="mt-2 leading-7 text-muted">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <img src={`${ASSETS}labsaarthi-building.webp`} alt="Modern LabSaarthi diagnostics building" className="rounded-2xl object-cover shadow-soft" />
        </div>
        <div className="mt-12"><Stats /></div>
      </div>
    </section>
  );
}

function WhyPreview() {
  return (
    <section className="section bg-teal-50/55">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle center eyebrow="Why LabSaarthi" title={"Infrastructure that <span>thinks.</span><br />Workflows that <span>work.</span>"}>
          From sample registration to report delivery, every step is automated and accountable.
        </SectionTitle>
        <WhyGrid />
      </div>
    </section>
  );
}

function WhyGrid() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {whyCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.article
            key={card.title}
            className="feature-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.04 }}
          >
            <p className="mb-6 inline-flex rounded-full bg-teal-50 px-3 py-2 text-sm font-black text-teal-700">{String(index + 1).padStart(2, "0")}</p>
            <Icon className="mb-6 h-14 w-14 text-teal-600" />
            <h3 className="text-xl font-black text-ink">{card.title}</h3>
            <p className="mt-4 leading-7 text-muted">{card.body}</p>
            <a href="#/capabilities" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-teal-700">Learn more <ArrowRight size={16} /></a>
          </motion.article>
        );
      })}
    </div>
  );
}

function WhyPage() {
  return (
    <section className="section bg-teal-50/55">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle center eyebrow="Why LabSaarthi" title={"Infrastructure that <span>thinks.</span><br />Workflows that <span>work.</span>"}>
          From sample registration to report delivery, every step is automated and accountable.
        </SectionTitle>
        <WhyGrid />
        <div className="mt-8 grid rounded-xl border border-slate-200 bg-white shadow-card md:grid-cols-4">
          {[
            ["Faster TAT", "Reduce turnaround time at every step."],
            ["Higher Accuracy", "AI and automation for error-free reporting."],
            ["Complete Visibility", "End-to-end tracking across your network."],
            ["Better Outcomes", "Data-driven decisions for patient care."]
          ].map(([title, body]) => (
            <div className="border-b border-slate-200 p-6 md:border-b-0 md:border-r" key={title}>
              <h3 className="font-black text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="feature-card grid gap-6 md:grid-cols-[1fr_0.45fr]">
      <div>
        <Icon className="mb-5 h-12 w-12 text-teal-600" />
        <h3 className="text-2xl font-black text-ink">{item.title}</h3>
        <p className="text-sm font-bold text-ink">{item.subtitle}</p>
        <ul className="mt-7 space-y-3">
          {item.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-6 text-muted">
              <Check size={16} className="mt-1 shrink-0 text-teal-600" /> {point}
            </li>
          ))}
        </ul>
        <a href="#/book-demo" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-teal-700">Learn more <ArrowRight size={16} /></a>
      </div>
      <div className="hidden rounded-xl bg-gradient-to-br from-teal-50 to-white p-4 md:block">
        <div className="h-full min-h-32 rounded-lg border border-teal-100 bg-white/80 p-3">
          <div className="mb-3 h-3 w-20 rounded bg-teal-100" />
          <div className="space-y-2">
            {[1, 2, 3, 4].map((n) => <div key={n} className="h-3 rounded bg-slate-100" />)}
          </div>
        </div>
      </div>
    </article>
  );
}

function CapabilitiesPage() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle eyebrow="Our Capabilities" title={"One platform.<br />Complete diagnostic <span>ecosystem.</span>"}>
            LabSaarthi brings together every critical function of a modern diagnostic network into a unified, intelligent platform.
          </SectionTitle>
          <img src={`${ASSETS}mock-capabilities.webp`} alt="LabSaarthi platform dashboard across devices" className="rounded-2xl object-cover shadow-soft" />
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {capabilities.map((item) => <CapabilityCard key={item.title} item={item} />)}
        </div>
        <div className="mt-8 grid rounded-xl border border-slate-200 bg-teal-50/60 md:grid-cols-4">
          {[
            ["Secure and Compliant", ShieldCheck],
            ["Scalable for Bharat", Network],
            ["Interoperable", BadgeCheck],
            ["Always Supported", Headphones]
          ].map(([label, Icon]) => (
            <div key={label} className="flex items-center gap-4 border-b border-slate-200 p-6 md:border-b-0 md:border-r">
              <Icon className="h-10 w-10 text-teal-700" />
              <p className="font-black text-ink">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadershipPreview() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle center eyebrow="Leadership" title={"The people building Bharat's<br /><span>health-tech backbone.</span>"}>
          Our team brings together institutional rigor and deep healthcare, AI, and large-scale systems expertise.
        </SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {leaders.map(([name, role, school, image]) => (
            <article className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-card" key={name}>
            <img src={`${ASSETS}${image}`} alt={name} className="mx-auto h-28 w-28 rounded-full object-cover" />
              <h3 className="mt-4 text-lg font-black text-ink">{name}</h3>
              <p className="text-sm text-ink">{role}</p>
              <p className="mt-2 text-sm font-black text-teal-700">{school}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoForm({ compact = false }) {
  const fieldClass = "h-11 rounded-md border border-slate-200 px-4 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50";
  return (
    <form className={`grid gap-4 ${compact ? "md:grid-cols-2" : "md:grid-cols-2"}`} onSubmit={(event) => event.preventDefault()}>
      {["Full Name*", "Work Email*", "Organization*", "Phone Number*", "Designation"].map((label) => (
        <label key={label} className="grid gap-2 text-sm font-bold text-ink">
          {label}
          <input className={fieldClass} placeholder={label.replace("*", "").replace("Full Name", "Enter your name").replace("Work Email", "Enter your email")} />
        </label>
      ))}
      <label className="grid gap-2 text-sm font-bold text-ink">
        Organization Type
        <select className={fieldClass}>
          <option>Select type</option>
          <option>Hospital</option>
          <option>Diagnostic Lab</option>
          <option>Medical College</option>
          <option>Government Health Network</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-bold text-ink md:col-span-2">
        What are you interested in?
        <select className={fieldClass}>
          <option>Select capabilities</option>
          <option>LIMS</option>
          <option>STS</option>
          <option>AI Reporting</option>
          <option>HIMS</option>
          <option>ERP</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-bold text-ink md:col-span-2">
        Message (Optional)
        <textarea className="min-h-24 rounded-md border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50" placeholder="How can we help you?" />
      </label>
      <button className="btn-primary md:col-span-2" type="submit">Request Demo <ArrowRight size={18} /></button>
      <p className="text-center text-sm text-muted md:col-span-2">We will never share your information. See our <span className="font-bold text-teal-700">Privacy Policy</span>.</p>
    </form>
  );
}

function DemoBand({ onDemo }) {
  return (
    <section className="px-5 pb-0 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-xl bg-demo p-8 text-white lg:grid-cols-[0.85fr_1.15fr] lg:p-12">
        <div>
          <p className="eyebrow text-teal-300">Book a Demo</p>
          <h2 className="font-display text-4xl font-black leading-tight lg:text-5xl">See LabSaarthi in action.</h2>
          <p className="mt-4 max-w-md text-lg text-white/85">Transform the way your labs and hospitals operate with an intelligent, connected platform.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Personalized Demo", CircleUserRound],
              ["Expert Consultation", Headphones],
              ["Tailored to Your Needs", BadgeCheck]
            ].map(([label, Icon]) => (
              <div key={label}>
                <Icon className="mb-3 h-10 w-10 text-teal-300" />
                <p className="text-sm font-bold">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-soft">
          <DemoForm compact />
        </div>
      </div>
    </section>
  );
}

function DemoPage() {
  return (
    <section className="bg-demo">
      <div className="mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="text-white">
          <p className="eyebrow text-teal-300">Book a Demo</p>
          <h1 className="font-display text-5xl font-black leading-tight lg:text-7xl">See LabSaarthi <span className="text-teal-300">in action.</span></h1>
          <p className="mt-6 max-w-lg text-xl leading-8 text-white/85">Transform the way your labs and hospitals operate with an intelligent, connected platform.</p>
          <div className="mt-8 space-y-5">
            {[
              ["Personalized Demo", "See how LabSaarthi fits your unique workflows."],
              ["Expert Consultation", "Talk to our solution experts and get all your questions answered."],
              ["Tailored to Your Needs", "Solutions built for your scale, specialty, and goals."]
            ].map(([title, body]) => (
              <div className="flex gap-4 border-b border-white/15 pb-5" key={title}>
                <CalendarCheck className="h-10 w-10 text-teal-300" />
                <div>
                  <h3 className="font-black">{title}</h3>
                  <p className="mt-1 text-sm text-white/75">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-7 shadow-soft lg:p-10">
          <h2 className="font-display text-4xl font-black text-ink">Let's Schedule Your Demo</h2>
          <p className="mt-2 text-muted">Fill in your details and our team will get in touch with you.</p>
          <div className="mt-8"><DemoForm /></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const linkGroups = [
    ["Quick Links", ["Home", "About", "Why LabSaarthi", "Capabilities", "Book a Demo"]],
    ["Capabilities", ["LIMS", "STS", "AI Reporting", "Machine Integration", "HIMS", "ERP"]],
    ["Company", ["About Us", "Careers", "News & Updates", "Contact Us", "Privacy Policy", "Terms of Use"]]
  ];
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_2fr_1.3fr]">
          <div>
            <img src={LOGO} alt="LabSaarthi" className="h-14 brightness-0 invert" />
            <p className="mt-5 max-w-sm leading-7 text-white/80">The Operating System for Bharat's Labs. Connecting diagnostics, clinical workflows, and AI-enabled reporting into a single, scalable platform.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {linkGroups.map(([title, links]) => (
              <div key={title}>
                <h3 className="mb-5 text-sm font-black uppercase tracking-widest text-teal-300">{title}</h3>
                <ul className="space-y-3 text-white/85">
                  {links.map((link) => <li key={link}>{link}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <h3 className="mb-5 text-sm font-black uppercase tracking-widest text-teal-300">Contact Us</h3>
            <div className="space-y-5 text-white/85">
              <p className="flex gap-3"><MapPin className="shrink-0 text-teal-300" /> IQ-Line Computer Services Pvt. Ltd.<br />1107, Tower B Advant Tower, Sector-142, Noida, 201305</p>
              <p className="flex gap-3"><Mail className="text-teal-300" /> info@iqline.co.in</p>
              <p className="flex gap-3"><Phone className="text-teal-300" /> +91 83840 20035</p>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-4 border-t border-white/15 pt-8 md:grid-cols-3">
          {["ISO 9001:2015 Quality Management", "ISO 13485:2016 Medical Devices Quality", "ABDM Compliant"].map((cert) => (
            <div className="rounded-lg border border-white/15 p-4 font-bold text-white/90" key={cert}>{cert}</div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© 2025 LabSaarthi. All rights reserved.</p>
          <p>CIN: U72900DL2016PTC304645 | ISO 9001:2015 | ISO 13485:2016 | ABDM Compliant</p>
        </div>
      </div>
    </footer>
  );
}

function DemoModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="max-h-[92vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-6 shadow-soft lg:p-9" initial={{ y: 24, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, scale: 0.98 }}>
            <div className="mb-7 flex items-start justify-between gap-5">
              <div className="flex gap-5">
                <div className="icon-orb"><CalendarCheck size={34} /></div>
                <div>
                  <h2 className="font-display text-4xl font-black text-ink">Request Demo</h2>
                  <p className="mt-2 text-muted">Fill in your details and our team will get in touch to schedule a personalized demo.</p>
                </div>
              </div>
              <button onClick={onClose} aria-label="Close demo form" className="rounded-md p-2 text-muted hover:bg-slate-100"><X /></button>
            </div>
            <DemoForm />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  const route = useHashRoute();
  const [modalOpen, setModalOpen] = useState(false);
  const Page = {
    "/about": AboutPage,
    "/why-labsaarthi": WhyPage,
    "/capabilities": CapabilitiesPage,
    "/book-demo": DemoPage
  }[route] || HomePage;
  return (
    <>
      <Header onDemo={() => setModalOpen(true)} />
      <main id="main">
        <Page onDemo={() => setModalOpen(true)} />
      </main>
      <Footer />
      <DemoModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
