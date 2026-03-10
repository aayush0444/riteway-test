"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Phone, ChevronDown, Menu, X, ArrowRight } from "lucide-react";

function WAIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M16 2C8.268 2 2 8.268 2 16c0 2.478.643 4.805 1.768 6.83L2 30l7.363-1.733A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 0 1-5.826-1.594l-.418-.248-4.368 1.028 1.055-4.258-.272-.437A11.44 11.44 0 0 1 4.5 16C4.5 9.648 9.648 4.5 16 4.5S27.5 9.648 27.5 16 22.352 27.5 16 27.5zm6.27-8.545c-.344-.172-2.035-1.004-2.35-1.118-.316-.115-.546-.172-.776.172-.23.344-.89 1.118-1.09 1.348-.2.23-.4.258-.745.086-.344-.172-1.453-.536-2.767-1.707-1.023-.912-1.713-2.038-1.913-2.382-.2-.344-.021-.53.15-.701.155-.155.344-.403.516-.604.172-.2.23-.344.344-.574.115-.23.057-.43-.029-.603-.086-.172-.776-1.872-1.063-2.563-.28-.673-.564-.582-.776-.593l-.66-.011c-.23 0-.603.086-.918.43-.316.344-1.205 1.177-1.205 2.87s1.234 3.33 1.406 3.56c.172.23 2.428 3.71 5.88 5.202.823.355 1.465.567 1.965.726.826.263 1.578.226 2.172.137.662-.099 2.035-.832 2.322-1.635.287-.803.287-1.49.2-1.635-.086-.144-.316-.23-.66-.402z" fill="currentColor" />
    </svg>
  );
}

const WEIGHBRIDGE_LINKS = [
  { label: "All Weighbridges",             href: "/products/weighbridges" },
  { label: "Concrete Platform",            href: "/products/weighbridges/concrete-platform" },
  { label: "Steel Platform",               href: "/products/weighbridges/steel-platform" },
  { label: "AND 4500 Dual Terminal",       href: "/products/weighbridges/and4500-dual" },
  { label: "AND 4500 Email Terminal",      href: "/products/weighbridges/and4500-email" },
  { label: "Payload-T GPRS System",        href: "/products/weighbridges/payload-gprs" },
];

const SCALE_LINKS = [
  { label: "All Scales",                   href: "/products/scales" },
  { label: "Table Top Scales",             href: "/products/scales/table-top" },
  { label: "Platform & Floor Scales",      href: "/products/scales/platform" },
  { label: "Price Computing Scale",        href: "/products/scales/price-computing" },
  { label: "Jewel & Precision Scale",      href: "/products/scales/jewel" },
  { label: "Crane & Hanging Scale",        href: "/products/scales/crane" },
  { label: "Personal Scale",              href: "/products/scales/personal" },
  { label: "Load Cells & Accessories",     href: "/products/load-cells" },
];

export default function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAll = () => {
    setProductsOpen(false);
    setMobileOpen(false);
    setMobileProducts(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 transition-shadow duration-200 ${scrolled ? "shadow-md" : "shadow-none"}`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link href="/" onClick={closeAll} className="flex flex-col leading-none flex-shrink-0">
              <span className="font-bold tracking-tight text-[#DC2626]"
                style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: "1.45rem", lineHeight: 1 }}>
                RITE-WAY
              </span>
              <span className="relative mt-0.5">
                <span className="block h-px w-full bg-[#DC2626] opacity-60" />
                <span className="block text-[#1E3A5F] font-semibold mt-0.5" style={{ fontSize: "0.5rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                  Minebea Technologies™
                </span>
              </span>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">

              {/* Products dropdown */}
              <div className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}>
                <button className={`flex items-center gap-1 py-5 transition-colors ${productsOpen ? "text-[#DC2626]" : "text-[#111827] hover:text-[#DC2626]"}`}>
                  Products <ChevronDown size={13} className={`transition-transform duration-150 ${productsOpen ? "rotate-180" : ""}`} />
                </button>

                {productsOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-0 z-50 w-[560px]">
                    <div className="bg-white border border-gray-100 rounded-sm shadow-xl overflow-hidden">
                      <div className="h-[3px] bg-[#1E3A5F]" />
                      <div className="grid grid-cols-2 gap-0 p-5">
                        {/* Weighbridges */}
                        <div className="pr-4 border-r border-gray-100">
                          <p className="text-[0.6rem] font-bold uppercase tracking-widest text-gray-400 mb-3 px-2">Weighbridges</p>
                          {WEIGHBRIDGE_LINKS.map(({ label, href }) => (
                            <Link key={href} href={href} onClick={() => setProductsOpen(false)}
                              className={`block px-2 py-1.5 text-sm rounded-sm transition-colors ${label === "All Weighbridges" ? "font-semibold text-[#DC2626] hover:bg-red-50" : "text-gray-600 hover:text-[#111827] hover:bg-gray-50"}`}>
                              {label}
                            </Link>
                          ))}
                        </div>
                        {/* Scales */}
                        <div className="pl-4">
                          <p className="text-[0.6rem] font-bold uppercase tracking-widest text-gray-400 mb-3 px-2">Scales &amp; More</p>
                          {SCALE_LINKS.map(({ label, href }) => (
                            <Link key={href} href={href} onClick={() => setProductsOpen(false)}
                              className={`block px-2 py-1.5 text-sm rounded-sm transition-colors ${label === "All Scales" ? "font-semibold text-[#DC2626] hover:bg-red-50" : "text-gray-600 hover:text-[#111827] hover:bg-gray-50"}`}>
                              {label}
                            </Link>
                          ))}
                        </div>
                      </div>
                      {/* Footer strip */}
                      <div className="bg-gray-50 border-t border-gray-100 px-5 py-3 flex gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />ISO 9001:2015</span>
                        <span>Since 2004</span>
                        <span>Mohali, Punjab</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Services */}
              <Link href="/repair" className="text-[#111827] hover:text-[#DC2626] transition-colors py-5">
                Repair &amp; Service
              </Link>

              <Link href="/why-concrete" className="text-[#111827] hover:text-[#DC2626] transition-colors py-5">Why Concrete</Link>
              <Link href="/industries"   className="text-[#111827] hover:text-[#DC2626] transition-colors py-5">Industries</Link>
              <Link href="/about"        className="text-[#111827] hover:text-[#DC2626] transition-colors py-5">About</Link>
              <Link href="/contact"      className="text-[#111827] hover:text-[#DC2626] transition-colors py-5">Contact</Link>
            </nav>

            {/* ── Desktop CTAs ── */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+919417071652"
                className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#DC2626] transition-colors">
                <Phone size={12} /> 94170 71652
              </a>
              <Link href="/get-quote"
                className="bg-[#DC2626] text-white text-xs font-bold px-4 py-2.5 rounded-sm hover:bg-red-700 transition-colors">
                Get Quote
              </Link>
              <a href="https://wa.me/919417071652?text=Hello%2C+I+am+interested+in+Rite-Way+products."
                target="_blank" rel="noopener noreferrer"
                className="bg-[#25D366] text-white p-2.5 rounded-sm hover:bg-green-500 transition-colors flex items-center justify-center"
                aria-label="WhatsApp">
                <WAIcon />
              </a>
            </div>

            {/* ── Mobile hamburger ── */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-[#111827] hover:text-[#DC2626] transition-colors" aria-label="Toggle menu">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={closeAll} />
          <div className="absolute top-0 right-0 h-full w-80 max-w-[90vw] bg-white flex flex-col shadow-2xl overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <Link href="/" onClick={closeAll} className="flex flex-col leading-none">
                <span className="font-bold text-[#DC2626]" style={{ fontFamily: "Georgia,serif", fontStyle: "italic", fontSize: "1.3rem" }}>RITE-WAY</span>
                <span className="text-[#1E3A5F] font-semibold" style={{ fontSize: "0.45rem", letterSpacing: "0.16em", textTransform: "uppercase" }}>Minebea Technologies™</span>
              </Link>
              <button onClick={closeAll} className="p-1.5 text-gray-500"><X size={20} /></button>
            </div>

            {/* Links */}
            <nav className="flex-1 px-4 py-4 space-y-0.5 text-sm">
              {/* Products accordion */}
              <button
                onClick={() => setMobileProducts(!mobileProducts)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-sm text-[#111827] font-semibold hover:bg-gray-50 transition-colors">
                Products
                <ChevronDown size={14} className={`transition-transform ${mobileProducts ? "rotate-180" : ""}`} />
              </button>
              {mobileProducts && (
                <div className="pl-3 pb-2 space-y-0.5">
                  <p className="text-[0.58rem] font-bold uppercase tracking-widest text-gray-400 px-3 py-1.5">Weighbridges</p>
                  {WEIGHBRIDGE_LINKS.map(({ label, href }) => (
                    <Link key={href} href={href} onClick={closeAll}
                      className="block px-3 py-2 rounded-sm text-gray-600 hover:text-[#DC2626] hover:bg-red-50 transition-colors text-xs">{label}</Link>
                  ))}
                  <p className="text-[0.58rem] font-bold uppercase tracking-widest text-gray-400 px-3 py-1.5 mt-2">Scales &amp; More</p>
                  {SCALE_LINKS.map(({ label, href }) => (
                    <Link key={href} href={href} onClick={closeAll}
                      className="block px-3 py-2 rounded-sm text-gray-600 hover:text-[#DC2626] hover:bg-red-50 transition-colors text-xs">{label}</Link>
                  ))}
                </div>
              )}

              {/* Services */}
              <div className="pt-1">
                <p className="text-[0.58rem] font-bold uppercase tracking-widest text-gray-400 px-3 py-1.5">Services</p>
                <Link href="/repair" onClick={closeAll}
                  className="block px-3 py-3 rounded-sm text-[#111827] font-semibold hover:bg-gray-50 transition-colors">
                  Repair &amp; Service
                </Link>
              </div>

              {[
                { label: "Why Concrete",     href: "/why-concrete" },
                { label: "Industries",       href: "/industries" },
                { label: "Installations",    href: "/installations" },
                { label: "About",            href: "/about" },
                { label: "Contact",          href: "/contact" },
              ].map(({ label, href }) => (
                <Link key={href} href={href} onClick={closeAll}
                  className="block px-3 py-3 rounded-sm text-[#111827] font-semibold hover:bg-gray-50 transition-colors">
                  {label}
                </Link>
              ))}
            </nav>

            {/* CTAs */}
            <div className="px-4 pb-6 pt-3 border-t border-gray-100 space-y-2.5">
              <a href="https://wa.me/919417071652?text=Hello%2C+I+am+interested+in+Rite-Way+products."
                target="_blank" rel="noopener noreferrer" onClick={closeAll}
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white text-sm font-semibold py-3.5 rounded-sm hover:bg-green-500 transition-colors">
                <WAIcon /> WhatsApp Us
              </a>
              <Link href="/get-quote" onClick={closeAll}
                className="flex items-center justify-center gap-2 bg-[#DC2626] text-white text-sm font-semibold py-3.5 rounded-sm hover:bg-red-700 transition-colors">
                Get Free Quote <ArrowRight size={14} />
              </Link>
              <a href="tel:+919417071652"
                className="flex items-center justify-center gap-2 border border-gray-200 text-[#111827] text-sm font-semibold py-3.5 rounded-sm hover:border-[#DC2626] hover:text-[#DC2626] transition-colors">
                <Phone size={14} /> Call: 94170 71652
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}