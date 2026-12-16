import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { SITE_INFO } from "@/config/site-data";

export function FooterCtaSection() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#111214] text-[#F5F2EB]">
      {/* Atmospheric Closing Banner */}
      <div className="relative py-24 lg:py-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/footer-arquitetura.jpg"
            alt="Terraço e residência contemporânea iluminada ao anoitecer — Schreiner Arquitetura"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#111214]/82"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111214] via-transparent to-[#111214]/70"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
          <p className="scroll-reveal-group text-[11px] font-semibold tracking-[0.24em] text-[#D9BA8E] uppercase">
            SCHREINER ARQUITETURA • DESDE 2017
          </p>
          <h2 className="scroll-reveal-group mt-5 font-display text-3xl leading-[1.12] font-normal text-[#F5F2EB] sm:text-5xl">
            Vamos tirar o seu projeto do papel e transformar seu espaço em uma{" "}
            <em className="italic font-normal text-[#D9BA8E]">
              experiência memorável?
            </em>
          </h2>
          <p className="scroll-reveal-group mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#B8B5AE] sm:text-base">
            Converse diretamente com a arquiteta Gabriela Schreiner para
            projetos residenciais, interiores, comerciais, paisagismo ou
            execução de obras em Mafra (SC) e Rio Negro (PR).
          </p>

          <div className="scroll-reveal-group mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_INFO.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] bg-[#C5A06E] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#111214] uppercase transition-colors hover:bg-[#D9BA8E]"
            >
              <span>INICIAR CONVERSA NO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[2px] border border-white/25 bg-white/[0.04] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F5F2EB] uppercase backdrop-blur-sm transition-colors hover:border-[#C5A06E] hover:text-[#D9BA8E]"
            >
              <Mail className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
              <span>ENVIAR E-MAIL</span>
            </a>
          </div>
        </div>
      </div>

      {/* Institutional Footer Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#111214]/95 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.2em] text-[#F5F2EB] uppercase">
              {SITE_INFO.brandName}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#B8B5AE]">
              {SITE_INFO.architectName}
              <br />
              {SITE_INFO.architectRole} • {SITE_INFO.region}
            </p>
          </div>

          <div className="text-xs leading-relaxed text-[#B8B5AE]">
            <p className="font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase">
              Escritório
            </p>
            <p className="mt-2">{SITE_INFO.address}</p>
            <p className="mt-1">{SITE_INFO.accessibilityNote}</p>
          </div>

          <div className="text-xs leading-relaxed text-[#B8B5AE] md:text-right">
            <p className="font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase">
              Atendimento &amp; Contatos
            </p>
            <p className="mt-2">{SITE_INFO.hoursTitle}</p>
            <p className="mt-1">
              WhatsApp:{" "}
              <a
                href={SITE_INFO.defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D9BA8E] hover:underline"
              >
                {SITE_INFO.phoneDisplay}
              </a>{" "}
              •{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="text-[#D9BA8E] hover:underline"
              >
                {SITE_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-4 pt-6 text-[11px] text-[#B8B5AE]/70 sm:flex-row sm:px-6 lg:px-10">
          <p>
            © 2017–2026 {SITE_INFO.brandName}. Todos os direitos reservados.
          </p>
          <p>Arquitetura Autoral • Interiores • Paisagismo • Execução de Obras</p>
        </div>
      </div>
    </footer>
  );
}
