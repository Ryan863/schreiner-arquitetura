"use client";

import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/config/site-data";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6"
    >
      <a
        href={SITE_INFO.defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com a Schreiner Arquitetura no WhatsApp"
        className="group relative flex h-12 min-w-[48px] items-center justify-center gap-2.5 rounded-[2px] border border-[#C5A06E]/55 bg-[#141517]/95 px-3.5 text-[#F5F2EB] shadow-xl backdrop-blur-md transition-all duration-200 hover:border-[#D9BA8E] hover:bg-[#1C1E22] active:scale-95 sm:px-5"
      >
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <MessageCircle
          className="h-5 w-5 stroke-[1.8] text-[#D9BA8E]"
          aria-hidden="true"
        />
        <span className="hidden text-[11px] font-semibold tracking-[0.16em] uppercase sm:inline">
          Falar no WhatsApp
        </span>
      </a>
    </aside>
  );
}
