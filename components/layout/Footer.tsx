import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Why Concrete?", href: "/why-concrete" },
  { label: "Installations", href: "/installations" },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_LINKS = [
  { label: "Weighbridges", href: "/products/weighbridges" },
  { label: "Concrete Platform", href: "/products/weighbridges/concrete-platform" },
  { label: "Steel Platform", href: "/products/weighbridges/steel-platform" },
  { label: "AND 4500 Dual Terminal", href: "/products/weighbridges/and4500-dual" },
  { label: "All Weighing Scales", href: "/products/scales" },
  { label: "Load Cells & Accessories", href: "/products/load-cells" },
  { label: "Get a Quote", href: "/get-quote" },
];

const WA_HREF =
  "https://wa.me/919417071652?text=Hello%2C+I+am+interested+in+Rite-Way+products.+Please+advise.";

// ─── Sub-components ───────────────────────────────────────────────────────────

function FooterLogo() {
  return (
    <Link href="/" className="inline-flex flex-col leading-none select-none group">
      <span
        className="text-[#DC2626] font-bold"
        style={{
          fontFamily: "'Georgia','Times New Roman',serif",
          fontSize: "1.55rem",
          fontStyle: "italic",
          letterSpacing: "-0.01em",
        }}
      >
        RITE-WAY
        <sup style={{ fontSize: "0.42rem", fontStyle: "normal", verticalAlign: "super", marginLeft: 2, color: "#DC2626" }}>
          TM
        </sup>
      </span>
      <span className="block h-[1.5px] bg-[#DC2626] w-full mt-[2px] opacity-40 group-hover:opacity-70 transition-opacity" />
      <span
        className="text-[#1E3A5F] mt-[4px]"
        style={{ fontSize: "0.5rem", letterSpacing: "0.18em", fontWeight: 600, textTransform: "uppercase" }}
      >
        Minebea Technologies
      </span>
    </Link>
  );
}

function FooterColumnHead({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="text-[#111827] font-semibold mb-5"
      style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
    >
      {children}
    </h3>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-gray-500 hover:text-[#DC2626] transition-colors duration-150 leading-relaxed"
      >
        {children}
      </Link>
    </li>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* ── Col 1: Brand ── */}
          <div className="sm:col-span-2 lg:col-span-1">
            <FooterLogo />

            {/* Tagline */}
            <p
              className="mt-5 text-[#1E3A5F] font-medium"
              style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
            >
              Perfect · Precision · Performance
            </p>

            {/* One-line description */}
            <p className="mt-3 text-sm text-gray-500 leading-relaxed max-w-[240px]">
              India's trusted manufacturer of weighbridges and precision weighing scales — 20g to 200 tons.
            </p>

            {/* Badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                ISO 9001:2015
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-[#1E3A5F] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full uppercase tracking-wide">
                Since 2004
              </span>
            </div>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <FooterColumnHead>Quick Links</FooterColumnHead>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Products ── */}
          <div>
            <FooterColumnHead>Products</FooterColumnHead>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map((l) => (
                <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
              ))}
            </ul>
          </div>

          {/* ── Col 4: Contact ── */}
          <div>
            <FooterColumnHead>Contact Us</FooterColumnHead>

            <ul className="space-y-4">
              {/* Phone 1 */}
              <li>
                <a
                  href="tel:+919417071652"
                  className="group flex items-start gap-2.5 text-sm text-gray-500 hover:text-[#DC2626] transition-colors duration-150"
                >
                  <Phone size={14} className="text-[#1E3A5F] mt-0.5 flex-shrink-0 group-hover:text-[#DC2626] transition-colors" />
                  <span>+91 92161 71652</span>
                </a>
              </li>
              {/* Phone 2 */}
              <li>
                <a
                  href="tel:+919877541199"
                  className="group flex items-start gap-2.5 text-sm text-gray-500 hover:text-[#DC2626] transition-colors duration-150"
                >
                  <Phone size={14} className="text-[#1E3A5F] mt-0.5 flex-shrink-0 group-hover:text-[#DC2626] transition-colors" />
                  <span>+91 98775 41199</span>
                </a>
              </li>
              {/* Email */}
              <li>
                <a
                  href="mailto:minebeatech@ymail.com"
                  className="group flex items-start gap-2.5 text-sm text-gray-500 hover:text-[#DC2626] transition-colors duration-150"
                >
                  <Mail size={14} className="text-[#1E3A5F] mt-0.5 flex-shrink-0 group-hover:text-[#DC2626] transition-colors" />
                  <span>minebeatech@ymail.com</span>
                </a>
              </li>
              {/* Address */}
              <li>
                <div className="flex items-start gap-2.5 text-sm text-gray-500">
                  <MapPin size={14} className="text-[#1E3A5F] mt-0.5 flex-shrink-0" />
                  <address className="not-italic leading-relaxed">
                    Plot No. E-1, Industrial Area,<br />
                    Phase-2, Mohali, Punjab
                  </address>
                </div>
              </li>
            </ul>

            {/* WhatsApp CTA */}
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2.5 rounded-sm hover:bg-green-500 transition-colors duration-150"
            >
              <MessageCircle size={15} />
              WhatsApp Us
            </a>
          </div>

        </div>
      </div>

      {/* ── Divider ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="h-px bg-gray-100" />
      </div>

      {/* ── Bottom bar ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Copyright */}
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Minebea Technologies. All rights reserved.
          </p>

          {/* Centre: legal links */}
          <div className="flex items-center gap-4">
            <Link href="/certifications" className="text-xs text-gray-400 hover:text-[#111827] transition-colors">
              Certifications
            </Link>
            <span className="text-gray-200">|</span>
            <Link href="/contact" className="text-xs text-gray-400 hover:text-[#111827] transition-colors">
              Privacy
            </Link>
            <span className="text-gray-200">|</span>
            <Link href="/contact" className="text-xs text-gray-400 hover:text-[#111827] transition-colors">
              Sitemap
            </Link>
          </div>

          {/* Made in India badge */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-400 font-medium">🇮🇳</span>
            <span
              className="text-[0.6rem] font-bold text-[#1E3A5F] uppercase tracking-widest"
            >
              Made in India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}