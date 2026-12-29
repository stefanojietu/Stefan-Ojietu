import { useState } from "react";
import { Plus, Minus, ArrowUpRight, Wrench } from "lucide-react";
import { REPAIR_SERVICES, buildWhatsAppUrl } from "../data/services";
import diagnosticsIllus from "../assets/images/illus_hardware_diagnostics_1798541989766.jpg";

export default function RepairsSection() {
  const [openIndex, setOpenIndex] = useState<string>("01");
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="repairs"
      className="bg-[#142A50] text-white py-16 md:py-24 border-b border-[#25416E]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky left editorial anchor + matching flat hardware illustration */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-[#9AB0CC]">Core Services</p>
              <h2 className="font-display font-semibold text-3xl md:text-[34px] leading-[1.15] tracking-[-0.025em] text-white">
                Everyday troubleshooting, upgrades, and on-site fixes.
              </h2>
              <p className="text-[15px] text-[#C9D6E8] leading-[1.65]">
                From blue screens and restart loops to sluggish laptops and offline
                office printers, open any service below to check common symptoms and
                message Stefan directly.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#0D1E3A] border border-[#25416E]">
                {!imgFailed ? (
                  <img
                    src={diagnosticsIllus}
                    alt="Flat vector illustration of an open laptop interior, NVMe SSD, RAM stick, cooling fan, and precision screwdriver"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#0D1E3A] text-[#C9D6E8]">
                    <Wrench className="h-7 w-7" />
                    <span className="text-xs font-medium">
                      Hardware Diagnostics &amp; Upgrades
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs text-[#9AB0CC]">
                On-site diagnostics, thermal servicing, SSD/RAM upgrades, and clean
                OS installs.
              </p>
            </div>
          </div>

          {/* Right ruled service ledger */}
          <div className="lg:col-span-8 border-t border-white/40">
            {REPAIR_SERVICES.map((service) => {
              const isOpen = openIndex === service.index;
              const waUrl = buildWhatsAppUrl(
                `Hi Stefan, I need help with ${service.whatsappTopic.toLowerCase()}. Can I get a free estimate?`
              );

              return (
                <div
                  key={service.index}
                  className="border-b border-[#25416E] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? "" : service.index)}
                    aria-expanded={isOpen}
                    className="w-full py-6 md:py-7 flex items-start justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7FC4F7]"
                  >
                    <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono tabular-nums text-xs text-[#9AB0CC] pt-1.5 shrink-0">
                        {service.index}.
                      </span>
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="font-display font-semibold text-lg sm:text-xl text-white tracking-[-0.015em] group-hover:text-[#7FC4F7] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#9AB0CC]">
                          <span>{service.audience}</span>
                          <span className="mx-2 text-[#4F6D96]" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">
                            {service.typicalTurnaround}
                          </span>
                        </p>
                      </div>
                    </div>

                    <span className="mt-1 h-8 w-8 shrink-0 inline-flex items-center justify-center text-[#C9D6E8] group-hover:text-white">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-7 pl-9 sm:pl-12 pr-2 sm:pr-8 space-y-5">
                      <p className="text-[15px] text-[#C9D6E8] leading-[1.65] max-w-2xl">
                        {service.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pt-1">
                        {service.commonIssues.map((issue) => (
                          <p
                            key={issue}
                            className="text-sm text-white flex items-start gap-2.5"
                          >
                            <span
                              className="text-[#7FC4F7] select-none leading-[1.45]"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{issue}</span>
                          </p>
                        ))}
                      </div>

                      <div className="pt-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7FC4F7] hover:text-white border-b border-[#7FC4F7]/40 hover:border-white pb-0.5 transition-colors"
                        >
                          <span>Ask about this on WhatsApp</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
