import { useState } from "react";
import { Plus, Minus, Monitor } from "lucide-react";
import { AUDIENCE_PROFILES, FAQ_ITEMS, VISIT_STEPS } from "../data/services";
import officeSetupIllus from "../assets/images/illus_home_office_setup_1798541990613.jpg";

export default function ProcessSection() {
  const [audienceIdx, setAudienceIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [imgFailed, setImgFailed] = useState(false);

  const activeAudience = AUDIENCE_PROFILES[audienceIdx];

  return (
    <section
      id="process"
      className="bg-[#142A50] text-white py-16 md:py-24 border-b border-[#25416E]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-20">
        {/* Who Stefan helps — interactive tabs + matching home/office illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-[#9AB0CC]">Who This Is Built For</p>
              <h2 className="font-display font-semibold text-3xl md:text-[34px] leading-[1.15] tracking-[-0.025em] text-white">
                Practical IT support tailored to how you actually work.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Client types"
              className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[#25416E]"
            >
              {AUDIENCE_PROFILES.map((profile, idx) => {
                const selected = audienceIdx === idx;
                return (
                  <button
                    key={profile.label}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setAudienceIdx(idx)}
                    className={`pb-3 text-sm whitespace-nowrap shrink-0 border-b-2 -mb-px transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7FC4F7] ${
                      selected
                        ? "border-[#7FC4F7] text-white font-semibold"
                        : "border-transparent text-[#9AB0CC] hover:text-white"
                    }`}
                  >
                    {profile.label}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="space-y-4 pt-1">
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.02em] leading-[1.25]">
                {activeAudience.headline}
              </h3>
              <p className="text-[15px] text-[#C9D6E8] leading-[1.68] max-w-2xl">
                {activeAudience.description}
              </p>
              <div className="pt-3 border-t border-[#25416E] space-y-2.5">
                {activeAudience.examples.map((item) => (
                  <p
                    key={item}
                    className="text-sm text-white flex items-start gap-2.5"
                  >
                    <span className="text-[#7FC4F7]" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#0D1E3A] border border-[#25416E]">
              {!imgFailed ? (
                <img
                  src={officeSetupIllus}
                  alt="Flat vector illustration of a laptop, desktop monitor, Wi-Fi router, and printer set up on a navy desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#C9D6E8]">
                  <Monitor className="h-7 w-7" />
                  <span className="text-xs font-medium">
                    Home &amp; Office Setup
                  </span>
                </div>
              )}
            </div>
            <p className="mt-2.5 text-xs text-[#9AB0CC]">
              Laptops, desktop workstations, office printers, and home/office Wi-Fi
              configured to run smoothly together.
            </p>
          </div>
        </div>

        {/* 4-step callout workflow */}
        <div className="space-y-8 pt-12 border-t border-[#25416E]">
          <div className="space-y-2">
            <p className="text-xs text-[#9AB0CC]">How a Callout Works</p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-white">
              From error screen to working desk in four steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {VISIT_STEPS.map((step) => (
              <div
                key={step.number}
                className="pt-5 border-t border-white/40 space-y-2.5"
              >
                <span className="font-mono tabular-nums text-xs text-[#9AB0CC] block">
                  {step.number}.
                </span>
                <h3 className="font-display font-semibold text-base sm:text-[17px] text-white tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#C9D6E8] leading-[1.6]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Minimalist FAQ Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 border-t border-[#25416E]">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs text-[#9AB0CC]">Common Questions</p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-white">
              Straight answers before you message.
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-[#25416E]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="border-b border-[#25416E]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-display font-medium text-base sm:text-[17px] text-white group-hover:text-[#7FC4F7] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 text-[#C9D6E8]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm sm:text-[15px] text-[#C9D6E8] leading-[1.65] max-w-2xl">
                      {item.answer}
                    </p>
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
