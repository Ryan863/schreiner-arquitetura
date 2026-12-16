import Image from "next/image";
import { ArrowRight, Calendar, Clock, Compass, Video } from "lucide-react";
import { HERO_PILLARS, SITE_INFO } from "@/config/site-data";

const PILLAR_ICONS = {
  calendar: Calendar,
  compass: Compass,
  video: Video,
  clock: Clock,
} as const;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#111214] text-[#F5F2EB]"
    >
      {/* Full-bleed background photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Residência contemporânea autoral ao entardecer com iluminação arquitetônica quente — Schreiner Arquitetura"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Arquitetura residencial contemporânea em concreto, madeira e vidro — Schreiner Arquitetura"
          fill
          priority
          sizes="100vw"
          className="block object-cover object-center md:hidden"
        />
        {/* Left-to-right editorial vignette + bottom anchor gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111214] via-[#111214]/85 to-[#111214]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111214] via-transparent to-[#111214]/45"
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-16 pb-12 sm:px-6 lg:px-10 lg:pt-24">
        <div className="max-w-3xl">
          <div className="hero-reveal mb-6 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C5A06E]" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#D9BA8E] uppercase">
              ARQUITETURA AUTORAL &amp; INTERIORES • MAFRA - SC E RIO NEGRO - PR
            </p>
          </div>

          <h1 className="hero-reveal font-display text-4xl leading-[1.05] font-normal tracking-tight text-[#F5F2EB] sm:text-5xl md:text-6xl lg:text-[68px]">
            Transformamos espaços em{" "}
            <em className="italic font-normal text-[#D9BA8E]">
              experiências memoráveis.
            </em>
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#F5F2EB]/85 sm:text-lg">
            Desde dezembro de 2017, unimos estética contemporânea, precisão
            técnica e identidade em projetos residenciais, interiores sob
            medida, espaços comerciais, paisagismo e execução de obras.
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href={SITE_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[2px] bg-[#C5A06E] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#111214] uppercase transition-colors hover:bg-[#D9BA8E]"
            >
              <span>FALAR COM A ARQUITETA</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[2px] border border-white/30 bg-white/[0.03] px-6 py-3 text-xs font-medium tracking-[0.18em] text-[#F5F2EB] uppercase backdrop-blur-sm transition-colors hover:border-[#C5A06E] hover:text-[#D9BA8E]"
            >
              <span>EXPLORAR PORTFÓLIO</span>
              <ArrowRight className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 4 Translucent Studio Pillars inside Full-Bleed Hero */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-10 lg:pb-12">
        <div className="hero-reveal grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            return (
              <div
                key={pillar.id}
                className="flex items-start gap-3.5 rounded-md border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:border-[#C5A06E]/40"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[#C5A06E]/30 bg-[#C5A06E]/10 text-[#D9BA8E]">
                  <Icon className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold tracking-wide text-[#F5F2EB]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8B5AE]">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
