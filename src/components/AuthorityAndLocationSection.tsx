import {
  Accessibility,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { SITE_INFO, SOCIAL_PROFILES } from "@/config/site-data";

const AUTHORITY_METRICS = [
  {
    value: "Desde 2017",
    label: "Escritório consolidado em Mafra (SC) e Rio Negro (PR)",
  },
  {
    value: "7,1 mil+",
    label: "Seguidores somados em @schreinerarquitetura e @gabrielaschreiner",
  },
  {
    value: "5 Frentes",
    label: "Arquitetura, Interiores, Comercial, Paisagismo e Obras",
  },
  {
    value: "08h às 19h",
    label: "Segunda a sexta • Atendimento presencial e online",
  },
];

export function AuthorityAndLocationSection() {
  return (
    <section
      id="contato"
      className="border-t border-black/10 bg-[#F7F5F0] py-20 text-[#17181B] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="scroll-reveal-group flex flex-col justify-between gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#8A6738]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6738] uppercase">
                04 // PRESENÇA DIGITAL &amp; LOCALIZAÇÃO
              </p>
            </div>
            <h2 className="font-display text-3xl leading-[1.1] font-normal text-[#17181B] sm:text-4xl lg:text-5xl">
              Escritório em Mafra, atuação em toda a{" "}
              <em className="italic font-normal text-[#8A6738]">
                região de Riomafra.
              </em>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#52555C]">
            Recebemos você no bairro Vila Nova com estacionamento acessível e
            horário estendido até as 19h, ou realizamos seu atendimento online
            com agendamento prévio.
          </p>
        </div>

        {/* Authority Metrics Strip */}
        <div className="scroll-reveal-group mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUTHORITY_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="rounded-[2px] border border-black/10 bg-[#FCFBF8] p-6"
            >
              <p className="tabular-nums font-display text-3xl font-medium text-[#8A6738]">
                {metric.value}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#52555C]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Split Location & Contact Card */}
        <div className="scroll-reveal-group mt-8 grid grid-cols-1 overflow-hidden rounded-[2px] border border-black/10 lg:grid-cols-12">
          {/* Left: Physical Office & Accessibility */}
          <div className="flex flex-col justify-between bg-[#FCFBF8] p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-7">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8A6738] uppercase">
                  ENDEREÇO DO ESCRITÓRIO
                </span>
                <div className="mt-3 flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 stroke-[1.8] text-[#8A6738]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#17181B]">
                      {SITE_INFO.streetShort}
                    </h3>
                    <p className="mt-1 text-sm text-[#52555C]">
                      {SITE_INFO.cityStateZip}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#8A6738]">
                      Atendimento presencial em Mafra (SC) e Rio Negro (PR) +
                      consultas online
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-black/10 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.8] text-[#8A6738]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#17181B] uppercase">
                      Horário de Funcionamento
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#52555C]">
                      {SITE_INFO.hoursTitle}
                      <br />
                      {SITE_INFO.hoursClosed}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-[2px] border border-[#8A6738]/25 bg-[#F7F5F0] p-3.5">
                  <Accessibility
                    className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.8] text-[#8A6738]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#17181B]">
                      Acessibilidade Garantida
                    </p>
                    <p className="mt-0.5 text-xs text-[#52555C]">
                      {SITE_INFO.accessibilityNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-black/10 pt-6">
              <a
                href={SITE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[2px] bg-[#17181B] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase transition-colors hover:bg-[#8A6738]"
              >
                <Navigation className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
                <span>TRAÇAR ROTA NO GOOGLE MAPS</span>
              </a>
              <a
                href={SITE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] border border-black/20 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#17181B] uppercase transition-colors hover:border-[#8A6738] hover:text-[#8A6738]"
              >
                <span>VER NO MAPA</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 stroke-[1.8]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right: Direct Contact & Social Channels */}
          <div className="flex flex-col justify-between bg-[#141517] p-7 text-[#F5F2EB] sm:p-10 lg:col-span-5">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A06E] uppercase">
                CANAIS DIRETOS &amp; REDES SOCIAIS
              </span>
              <h3 className="mt-3 font-display text-3xl font-normal text-[#F5F2EB]">
                Converse com a equipe
              </h3>

              <div className="mt-6 space-y-3">
                <a
                  href={SITE_INFO.defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[54px] items-center justify-between rounded-[2px] bg-[#C5A06E] px-5 py-3.5 text-[#111214] transition-colors hover:bg-[#D9BA8E]"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle
                      className="h-5 w-5 stroke-[2]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase">
                        WHATSAPP OFICIAL
                      </span>
                      <span className="tabular-nums text-sm font-bold">
                        {SITE_INFO.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex min-h-[54px] items-center justify-between rounded-[2px] border border-white/15 bg-white/[0.03] px-5 py-3.5 text-[#F5F2EB] transition-colors hover:border-[#C5A06E]"
                >
                  <div className="flex items-center gap-3">
                    <Mail
                      className="h-4 w-4 stroke-[1.8] text-[#C5A06E]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[10px] font-medium tracking-[0.18em] text-[#B8B5AE] uppercase">
                        E-MAIL
                      </span>
                      <span className="text-xs font-medium break-all sm:text-sm">
                        {SITE_INFO.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 stroke-[1.8] text-[#C5A06E]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.22em] text-[#B8B5AE] uppercase">
                ACOMPANHE NOSSOS PROJETOS
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SOCIAL_PROFILES.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[44px] items-center justify-between rounded-[2px] border border-white/10 bg-white/[0.02] px-3.5 py-2 transition-colors hover:border-[#C5A06E]/60"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-[#F5F2EB] group-hover:text-[#D9BA8E]">
                        {social.platform}
                      </p>
                      <p className="truncate text-[10px] text-[#B8B5AE]">
                        {social.handle} • {social.detail}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="ml-2 h-3.5 w-3.5 shrink-0 stroke-[1.8] text-[#C5A06E]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
