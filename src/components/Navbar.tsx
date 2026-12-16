"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/config/site-data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111214]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
          <a
            href="#inicio"
            className="group flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A06E]"
            aria-label="Schreiner Arquitetura — Voltar ao início"
          >
            <span className="font-display text-lg font-semibold tracking-[0.22em] text-[#F5F2EB] uppercase transition-colors group-hover:text-[#D9BA8E] sm:text-xl">
              {SITE_INFO.brandName}
            </span>
            <span className="text-[10px] font-medium tracking-[0.26em] text-[#B8B5AE] uppercase">
              {SITE_INFO.regionShort}
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.2em] text-[#F5F2EB]/80 uppercase transition-colors hover:text-[#C5A06E] focus:outline-none focus-visible:text-[#C5A06E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-2 rounded-[2px] bg-[#C5A06E] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#111214] uppercase transition-colors hover:bg-[#D9BA8E] sm:inline-flex"
            >
              <span>AGENDAR PROJETO</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-white/15 text-[#F5F2EB] transition-colors hover:border-[#C5A06E] hover:text-[#C5A06E] lg:hidden"
            >
              <Menu className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação móvel"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111214] px-6 py-6 text-[#F5F2EB] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex flex-col">
              <span className="font-display text-lg font-semibold tracking-[0.22em] uppercase">
                {SITE_INFO.brandName}
              </span>
              <span className="text-[10px] tracking-[0.24em] text-[#B8B5AE] uppercase">
                {SITE_INFO.regionShort}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu de navegação"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-white/15 text-[#F5F2EB] transition-colors hover:border-[#C5A06E] hover:text-[#C5A06E]"
            >
              <X className="h-5 w-5 stroke-[1.7]" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Links do menu móvel"
            className="flex flex-col gap-5 py-8"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline gap-4 border-b border-white/10 pb-4 transition-colors hover:border-[#C5A06E]/50"
              >
                <span className="tabular-nums text-xs tracking-[0.2em] text-[#C5A06E]">
                  0{idx + 1}
                </span>
                <span className="font-display text-3xl font-normal tracking-wide text-[#F5F2EB] transition-colors group-hover:text-[#D9BA8E]">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-5">
            <p className="text-xs leading-relaxed text-[#B8B5AE]">
              {SITE_INFO.architectName} — {SITE_INFO.architectRole}
              <br />
              {SITE_INFO.streetShort} • {SITE_INFO.cityStateZip}
            </p>
            <a
              href={SITE_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#C5A06E] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#111214] uppercase transition-colors hover:bg-[#D9BA8E]"
            >
              <span>AGENDAR PROJETO NO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
