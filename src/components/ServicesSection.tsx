"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import {
  buildWhatsAppUrl,
  SERVICE_FILTERS,
  SERVICES,
  type ServiceCategory,
} from "@/config/site-data";

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("todos");

  const filteredServices =
    activeCategory === "todos"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="servicos"
      className="border-t border-black/10 bg-[#F7F5F0] py-20 text-[#17181B] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="scroll-reveal-group flex flex-col justify-between gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#8A6738]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6738] uppercase">
                01 // SERVIÇOS ESPECIALIZADOS
              </p>
            </div>
            <h2 className="font-display text-3xl leading-[1.1] font-normal text-[#17181B] sm:text-4xl lg:text-5xl">
              Soluções completas do{" "}
              <em className="italic font-normal text-[#8A6738]">
                estudo inicial
              </em>{" "}
              à entrega da obra.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#52555C]">
            Selecione a frente de projeto que você procura para iniciar um
            atendimento direto com a arquiteta Gabriela Schreiner pelo WhatsApp.
          </p>
        </div>

        {/* Interactive Demand Filter */}
        <div
          role="tablist"
          aria-label="Filtrar serviços por especialidade"
          className="scroll-reveal-group mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`min-h-[44px] rounded-[2px] border px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? "border-[#17181B] bg-[#17181B] text-[#F5F2EB]"
                    : "border-black/15 bg-[#FCFBF8] text-[#52555C] hover:border-[#8A6738] hover:text-[#17181B]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredServices.map((service, index) => {
            let colSpanClass = "lg:col-span-6";
            if (activeCategory === "todos") {
              if (index === 0) colSpanClass = "lg:col-span-7";
              else if (index === 1) colSpanClass = "lg:col-span-5";
              else colSpanClass = "lg:col-span-4";
            }

            return (
              <article
                key={service.id}
                className={`scroll-reveal-group group flex flex-col justify-between overflow-hidden rounded-[2px] border border-black/10 bg-[#FCFBF8] transition-colors hover:border-[#8A6738]/50 ${colSpanClass}`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8E0]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2 rounded-[2px] bg-[#111214]/85 px-3 py-1.5 backdrop-blur-sm">
                      <span className="tabular-nums text-[11px] font-semibold tracking-[0.2em] text-[#D9BA8E]">
                        {service.number}
                      </span>
                      <span className="text-[10px] font-medium tracking-[0.18em] text-[#F5F2EB] uppercase">
                        {service.categoryLabel}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-medium text-[#17181B] sm:text-[28px]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium tracking-wide text-[#8A6738]">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#52555C]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-black/10 pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#17181B]/85"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[2] text-[#8A6738]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-[2px] border border-[#17181B]/20 bg-transparent px-5 py-3 text-[11px] font-semibold tracking-[0.16em] text-[#17181B] uppercase transition-colors hover:border-[#17181B] hover:bg-[#17181B] hover:text-[#F5F2EB]"
                  >
                    <span>SOLICITAR {service.title}</span>
                    <ArrowRight
                      className="h-4 w-4 stroke-[1.8]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
