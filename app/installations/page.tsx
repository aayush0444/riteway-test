"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  CheckCircle2,
  ClipboardCheck,
  Hammer,
  Zap,
  Search,
  Factory,
  Wheat,
  Pickaxe,
  Thermometer,
  Building2,
  Truck,
} from "lucide-react";

const WA_HREF = "https://wa.me/919216171652?text=" + encodeURIComponent("Hello Rite-Way, I am interested in getting a weighbridge or scale installed. Please advise.");

function WAIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M16 2C8.268 2 2 8.268 2 16c0 2.478.643 4.805 1.768 6.83L2 30l7.363-1.733A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.826-1.594l-.418-.248-4.368 1.028 1.055-4.258-.272-.437A11.44 11.44 0 0 1 4.5 16C4.5 9.648 9.648 4.5 16 4.5S27.5 9.648 27.5 16 22.352 27.5 16 27.5zm6.27-8.545c-.344-.172-2.035-1.004-2.35-1.118-.316-.115-.546-.172-.776.172-.23.344-.89 1.118-1.09 1.348-.2.23-.4.258-.745.086-.344-.172-1.453-.536-2.767-1.707-1.023-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.701.155-.155.344-.403.516-.604.172-.2.23-.344.344-.574.115-.23.057-.43-.029-.603-.086-.172-.776-1.872-1.063-2.563-.28-.673-.564-.582-.776-.593l-.66-.011c-.23 0-.603.086-.918.43-.316.344-1.205 1.177-1.205 2.87s1.234 3.33 1.406 3.56c.172.23 2.428 3.71 5.88 5.202.823.355 1.465.567 1.965.726.826.263 1.578.226 2.172.137.662-.099 2.035-.832 2.322-1.635.287-.803.287-1.49.2-1.635-.086-.144-.316-.23-.66-.402z" fill="currentColor" />
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[#DC2626] font-semibold mb-3" style={{ fontSize: "0.68rem", letterSpacing: "0.16em", textTransform: "uppercase" }}>{children}</span>
  );
}

// ─── Installation Gallery Data ────────────────────────────────────────────────
// TODO: Replace gradients + captions with real installation photos when available.
// Each card: { caption, location, category, gradientFrom, gradientTo, tall (optional) }

const GALLERY_ITEMS = [
  { caption: "Concrete Weighbridge",      location: "Punjab Factory",          category: "weighbridges",    gradientFrom: "#1E3A5F", gradientTo: "#2d5a8e", tall: true },
  { caption: "Platform Scale 500kg",      location: "Haryana Mandi",           category: "scales",          gradientFrom: "#166534", gradientTo: "#15803d", tall: false },
  { caption: "Steel Weighbridge 80T",     location: "Ludhiana Industrial Hub", category: "weighbridges",    gradientFrom: "#374151", gradientTo: "#4b5563", tall: false },
  { caption: "Concrete Weighbridge 100T", location: "Himachal Pradesh Mine",   category: "weighbridges",    gradientFrom: "#1E3A5F", gradientTo: "#163050", tall: true },
  { caption: "Jewel Scale Installation",  location: "Amritsar Jewellery Shop", category: "scales",          gradientFrom: "#581c87", gradientTo: "#7e22ce", tall: false },
  { caption: "AND 4500 Dual Terminal",    location: "Punjab Mandi Gate",       category: "weighbridges",    gradientFrom: "#0c4a6e", gradientTo: "#075985", tall: false },
  { caption: "Table Top Scale — SS Body", location: "Delhi NCR Pharmacy",      category: "scales",          gradientFrom: "#14532d", gradientTo: "#166534", tall: false },
  { caption: "Concrete Weighbridge 60T",  location: "Chandigarh Logistics Hub",category: "weighbridges",    gradientFrom: "#1e1b4b", gradientTo: "#3730a3", tall: true },
  { caption: "Platform Scale 1000kg",     location: "Jalandhar Cold Storage",  category: "scales",          gradientFrom: "#164e63", gradientTo: "#0e7490", tall: false },
];

const TABS = [
  { key: "all",             label: "All" },
  { key: "weighbridges",    label: "Weighbridges" },
  { key: "scales",          label: "Scales" },
];

const CLIENTS = [
  { icon: Wheat,      name: "Grain Mandis" },
  { icon: Factory,    name: "Steel Plants" },
  { icon: Pickaxe,    name: "Mining Companies" },
  { icon: Thermometer,name: "Cold Storage" },
  { icon: Building2,  name: "Government Bodies" },
  { icon: Truck,      name: "Logistics Hubs" },
];

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative bg-white border-b border-gray-100 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(to right,#e5e7eb 1px,transparent 1px),linear-gradient(to bottom,#e5e7eb 1px,transparent 1px)", backgroundSize: "64px 64px", opacity: 0.4 }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 20%, white 100%)" }} />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#DC2626]" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20 md:pt-24 md:pb-28">
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-7">
          <Link href="/" className="hover:text-[#111827] transition-colors">Home</Link><span>/</span>
          <span className="text-[#111827] font-medium">Installations</span>
        </nav>
        <div className="max-w-2xl">
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-widest text-[#1E3A5F] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">500+ Installations</span>
            <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-widest text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">Pan India</span>
          </div>
          <h1 className="text-[#111827] font-bold leading-[1.07] tracking-tight mb-5" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}>Our Installations</h1>
          <p className="text-gray-500 text-lg leading-relaxed">Weighbridges and scales installed across factories, mandis, mines, and logistics hubs all over North India. Every installation backed by site testing and Legal Metrology verification.</p>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Row ────────────────────────────────────────────────────────────────

function StatsRow() {
  const stats = [
    { value: "500+",        label: "Installations" },
    { value: "20+",         label: "Years Experience" },
    { value: "Pan India",   label: "Service Coverage" },
    { value: "ISO 9001:2015", label: "Certified Quality" },
  ];
  return (
    <section className="bg-[#1E3A5F]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, label }, i) => (
            <div key={label} className={`text-center ${i < stats.length - 1 ? "lg:border-r lg:border-white/10" : ""}`}>
              <p className="text-white font-bold text-2xl mb-1">{value}</p>
              <p className="text-white/50 text-xs font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

function Gallery() {
  const [active, setActive] = useState("all");

  const filtered = active === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === active);

  return (
    <section className="bg-gray-50 py-20 md:py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <SectionLabel>Project Gallery</SectionLabel>
            <h2 className="text-[#111827] font-bold text-3xl md:text-4xl leading-tight tracking-tight">Browse Installations</h2>
          </div>
          {/* Filter tabs */}
          <div className="flex gap-2">
            {TABS.map(({ key, label }) => (
              <button key={key} onClick={() => setActive(key)}
                className={`text-xs font-semibold px-4 py-2 rounded-sm border transition-all ${active === key ? "bg-[#1E3A5F] text-white border-[#1E3A5F]" : "bg-white text-gray-600 border-gray-200 hover:border-[#1E3A5F] hover:text-[#1E3A5F]"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style grid using CSS columns */}
        {/* TODO: Replace gradient placeholders with real <Image> components when photos are available */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map(({ caption, location, gradientFrom, gradientTo, tall }, i) => (
            <div key={`${caption}-${i}`}
              className="break-inside-avoid rounded-sm overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow group cursor-pointer"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
              {/* Placeholder image — replace with real photo */}
              <div
                className={`relative overflow-hidden ${tall ? "h-64" : "h-44"}`}
                style={{ background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)` }}>
                <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(to right,rgba(255,255,255,0.07) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,0.07) 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Search size={16} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Caption */}
              <div className="bg-white px-4 py-3">
                <p className="text-[#111827] font-semibold text-sm">{caption}</p>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin size={10} className="text-[#DC2626] flex-shrink-0" />
                  <span className="text-gray-400 text-xs">{location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">No installations in this category yet.</div>
        )}

        <p className="text-xs text-gray-400 text-center mt-8">
          Showing representative installation types. Real project photos available on request — <a href={WA_HREF} target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-semibold hover:underline">WhatsApp us</a>.
        </p>
      </div>
    </section>
  );
}

// ─── Installation Process ─────────────────────────────────────────────────────

function InstallationProcess() {
  const steps = [
    { icon: Search,        step: "01", title: "Site Survey & Assessment",                desc: "Our engineer visits your site before any work begins. Ground conditions, space, vehicle flow, utility connections, and installation type (pit vs pitless) are all assessed and documented." },
    { icon: Hammer,        step: "02", title: "Foundation & Civil Work",                 desc: "For pit-type installations, excavation and RCC foundation work is completed to our structural specifications. For concrete weighbridges, the platform is cast on-site." },
    { icon: Zap,           step: "03", title: "Equipment Installation & Wiring",         desc: "Weighbridge structure, load cells, junction box, cable routing, indicator, and operator room equipment installed and wired by our trained engineers." },
    { icon: ClipboardCheck, step: "04", title: "Calibration & Legal Metrology Verification", desc: "Full calibration using certified test weights. Legal Metrology officer verification and stamp obtained. Site acceptance test completed in your presence before handover." },
  ];

  return (
    <section className="bg-white py-20 md:py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl mb-14">
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="text-[#111827] font-bold text-3xl md:text-4xl leading-tight tracking-tight mb-3">Installation Process</h2>
          <p className="text-gray-500 text-base leading-relaxed">From first site visit to Legal Metrology stamp — our engineers manage every step.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(({ icon: Icon, step, title, desc }, i) => (
            <div key={step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-full w-5 z-10 -translate-x-2.5">
                  <ArrowRight size={14} className="text-gray-300" />
                </div>
              )}
              <div className="border border-gray-100 rounded-sm p-6 h-full hover:shadow-md transition-shadow group" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-sm bg-[#1E3A5F] group-hover:bg-[#DC2626] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Icon size={16} className="text-white" />
                  </div>
                  <span className="text-[#DC2626] font-bold text-xs tracking-widest">Step {step}</span>
                </div>
                <h3 className="text-[#111827] font-bold text-sm mb-2">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Client Types ─────────────────────────────────────────────────────────────

function ClientTypes() {
  return (
    <section className="bg-gray-50 py-16 md:py-20 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="text-center text-xs text-gray-400 font-semibold uppercase tracking-widest mb-8">Clients We Have Served</p>
        <div className="flex flex-wrap justify-center gap-3">
          {CLIENTS.map(({ icon: Icon, name }) => (
            <div key={name} className="inline-flex items-center gap-2.5 bg-white border border-gray-100 rounded-sm px-5 py-3 hover:border-[#1E3A5F] hover:shadow-sm transition-all" style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="w-7 h-7 rounded-sm bg-[#1E3A5F] flex items-center justify-center">
                <Icon size={13} className="text-white" />
              </div>
              <span className="text-[#111827] font-semibold text-sm">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────

function CTABanner() {
  return (
    <section className="bg-[#1E3A5F] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#DC2626]" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="text-white/50 font-semibold mb-3" style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>Join 500+ Happy Clients</p>
          <h2 className="text-white font-bold text-3xl md:text-4xl leading-tight tracking-tight mb-4">Want to Be Our Next Installation?</h2>
          <p className="text-white/60 text-base leading-relaxed mb-10 max-w-lg">Tell us your site, capacity, and industry. We'll visit, assess, and give you a complete installation quote within 48 hours.</p>
          <div className="flex flex-wrap gap-4">
            <a href={WA_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-6 py-3.5 rounded-sm hover:bg-green-500 transition-colors">
              <WAIcon /> WhatsApp Our Team
            </a>
            <Link href="/get-quote" className="inline-flex items-center gap-2 bg-[#DC2626] text-white text-sm font-semibold px-6 py-3.5 rounded-sm hover:bg-red-700 transition-colors">
              Get Free Quote <ArrowRight size={14} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border border-white/30 text-white text-sm font-semibold px-6 py-3.5 rounded-sm hover:bg-white/10 transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function InstallationsPage() {
  return (<><Hero /><StatsRow /><Gallery /><InstallationProcess /><ClientTypes /><CTABanner /></>);
}