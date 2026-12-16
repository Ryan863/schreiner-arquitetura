import { ArrowRight, Video } from "lucide-react";
import { PROCESS_STEPS, SITE_INFO } from "@/config/site-data";

export function ProcessSection() {
  return (
    <section
      id="metodo"
      className="border-t border-black/10 bg-[#ECE8E0] py-20 text-[#17181B] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="scroll-reveal-group flex flex-col justify-between gap-8 border-b border-black/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#8A6738]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6738] uppercase">
                03 // MÉTODO DE TRABALHO
              </p>
            </div>
            <h2 className="font-display text-3xl leading-[1.1] font-normal text-[#17181B] sm:text-4xl lg:text-5xl">
              Do primeiro traço à{" "}
              <em className="italic font-normal text-[#8A6738]">
                obra executada
              </em>{" "}
              com previsibilidade.
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-[2px] border border-black/10 bg-[#FCFBF8] px-4 py-3 text-xs text-[#52555C]">
            <Video
              className="h-4 w-4 shrink-0 stroke-[1.8] text-[#8A6738]"
              aria-hidden="true"
            />
            <span>
              Atendimento <strong className="text-[#17181B]">presencial</strong>{" "}
              em Mafra ou <strong className="text-[#17181B]">online</strong>{" "}
              agendado
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="scroll-reveal-group flex flex-col justify-between rounded-[2px] border border-black/10 border-t-2 border-t-[#8A6738] bg-[#FCFBF8] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="tabular-nums font-display text-4xl font-normal text-[#8A6738]">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#52555C] uppercase">
                    {step.phase}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl leading-snug font-medium text-[#17181B]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52555C]">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-black/10 pt-4">
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#8A6738] uppercase">
                  ENTREGA DA ETAPA
                </span>
                <p className="mt-1 text-xs font-medium text-[#17181B]">
                  {step.deliverable}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="scroll-reveal-group mt-10 flex flex-col items-start justify-between gap-4 rounded-[2px] border border-black/10 bg-[#FCFBF8] p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-semibold text-[#17181B]">
              Pronto para dar o primeiro passo no seu projeto?
            </p>
            <p className="mt-1 text-xs text-[#52555C]">
              Agende uma reunião inicial no escritório em Mafra ou por
              videoconferência.
            </p>
          </div>
          <a
            href={SITE_INFO.defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] bg-[#17181B] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5F2EB] uppercase transition-colors hover:bg-[#8A6738]"
          >
            <span>AGENDAR REUNIÃO</span>
            <ArrowRight className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
