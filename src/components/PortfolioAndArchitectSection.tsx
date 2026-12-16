"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import {
  ARCHITECT_PILLARS,
  buildWhatsAppUrl,
  PORTFOLIO_HIGHLIGHTS,
  SITE_INFO,
} from "@/config/site-data";

export function PortfolioAndArchitectSection() {
  const [selectedId, setSelectedId] = useState<string>(
    PORTFOLIO_HIGHLIGHTS[0].id
  );

  const activeProject =
    PORTFOLIO_HIGHLIGHTS.find((item) => item.id === selectedId) ??
    PORTFOLIO_HIGHLIGHTS[0];

  return (
    <section
      id="portfolio"
      className="border-t border-white/10 bg-[#141517] py-20 text-[#F5F2EB] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Part A: Portfólio Autoral */}
        <div className="scroll-reveal-group flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#C5A06E]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D9BA8E] uppercase">
                02 // PORTFÓLIO AUTORAL &amp; A VISÃO DO ESCRITÓRIO
              </p>
            </div>
            <h2 className="font-display text-3xl leading-[1.1] font-normal text-[#F5F2EB] sm:text-4xl lg:text-5xl">
              Obras e interiores com{" "}
              <em className="italic font-normal text-[#D9BA8E]">
                assinatura regional.
              </em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B8B5AE]">
            De residências térreas e sobrados a consultórios odontológicos,
            suítes com espaços de fé e edifícios emblemáticos como o Edifício
            Izabel em Mafra.
          </p>
        </div>

        {/* Selector Tabs */}
        <div
          role="tablist"
          aria-label="Selecionar recorte do portfólio"
          className="scroll-reveal-group mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PORTFOLIO_HIGHLIGHTS.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(project.id)}
                className={`flex min-h-[56px] flex-col items-start justify-center rounded-[2px] border px-4 py-3 text-left transition-colors ${
                  isSelected
                    ? "border-[#C5A06E] bg-[#1C1E22] text-[#F5F2EB]"
                    : "border-white/10 bg-white/[0.02] text-[#B8B5AE] hover:border-white/25 hover:text-[#F5F2EB]"
                }`}
              >
                <span className="tabular-nums text-[10px] font-semibold tracking-[0.22em] text-[#C5A06E] uppercase">
                  {project.plate}
                </span>
                <span className="mt-1 font-display text-xl font-medium">
                  {project.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Editorial Showcase */}
        <div className="scroll-reveal-group mt-8 grid grid-cols-1 overflow-hidden rounded-[2px] border border-white/10 bg-[#1C1E22] lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
            <Image
              src={activeProject.image}
              alt={activeProject.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-[2px] border border-white/15 bg-[#111214]/85 px-3.5 py-2 text-xs text-[#F5F2EB] backdrop-blur-sm">
              <MapPin
                className="h-3.5 w-3.5 stroke-[1.8] text-[#C5A06E]"
                aria-hidden="true"
              />
              <span>{activeProject.location}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <span className="tabular-nums text-[11px] font-semibold tracking-[0.22em] text-[#C5A06E] uppercase">
                {activeProject.plate} • {activeProject.typology}
              </span>
              <h3 className="mt-3 font-display text-3xl font-normal text-[#F5F2EB] sm:text-4xl">
                {activeProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B8B5AE]">
                {activeProject.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {activeProject.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F2EB]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.8] text-[#C5A06E]"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={buildWhatsAppUrl(activeProject.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[2px] bg-[#C5A06E] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#111214] uppercase transition-colors hover:bg-[#D9BA8E] sm:w-auto"
              >
                <span>CONVERSAR SOBRE PROJETO SIMILAR</span>
                <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Part B: A Arquiteta & 4 Pilares */}
        <div
          id="arquiteta"
          className="scroll-reveal-group mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D9BA8E] uppercase">
                ARQUITETA &amp; URBANISTA • DESDE {SITE_INFO.foundingDate}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight font-normal text-[#F5F2EB] sm:text-4xl">
                {SITE_INFO.architectName}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B8B5AE]">
                À frente da Schreiner Arquitetura em Mafra (SC) e Rio Negro
                (PR), Gabriela conduz cada projeto unindo sensibilidade estética,
                escuta genuína e rigor executivo — traduzindo histórias reais em
                espaços funcionais, acolhedores e duradouros.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/schreinerarquitetura/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-white/20 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#F5F2EB] transition-colors hover:border-[#C5A06E] hover:text-[#D9BA8E]"
              >
                <span>@schreinerarquitetura</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 stroke-[1.8]"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://www.instagram.com/gabrielaschreiner/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-white/20 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#F5F2EB] transition-colors hover:border-[#C5A06E] hover:text-[#D9BA8E]"
              >
                <span>@gabrielaschreiner</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 stroke-[1.8]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ARCHITECT_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-[2px] border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#C5A06E]/40"
              >
                <span className="tabular-nums font-display text-2xl font-normal text-[#C5A06E]">
                  {pillar.number}
                </span>
                <h4 className="mt-3 text-base font-semibold tracking-wide text-[#F5F2EB]">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#B8B5AE]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
