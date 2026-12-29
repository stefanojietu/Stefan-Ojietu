import { useState } from "react";
import { motion } from "motion/react";
import { MessageCircle, ArrowDown, Monitor } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data/services";
import officeSetupIllus from "../assets/images/illus_home_office_setup_1798541990613.jpg";

interface HeroProps {
  onScrollTo: (id: string) => void;
}

const QUICK_FACTS = [
  {
    label: "Callout model",
    value: "Home & office visits",
    note: "No waiting in repair shop queues",
  },
  {
    label: "First step",
    value: "Free WhatsApp estimate",
    note: "Send a photo or brief symptom",
  },
  {
    label: "Coverage",
    value: "Across Lagos",
    note: "Ikotun, Igando, Surulere, Ikeja, Lekki",
  },
  {
    label: "Direct line",
    value: "08064763992",
    note: "Call or WhatsApp Stefan directly",
    mono: true,
  },
];

export default function Hero({ onScrollTo }: HeroProps) {
  const [bannerFailed, setBannerFailed] = useState(false);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    "Hi Stefan, I'm having trouble with my computer and would like a free estimate."
  );

  return (
    <section
      id="top"
      className="bg-[#0D1E3A] text-white pt-10 pb-14 md:pt-14 md:pb-20 border-b border-[#25416E]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Asymmetric 2-column hero pairing core message with Stefan's actual banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left narrative column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-sm text-[#C9D6E8] tracking-wide">
              <span>{BUSINESS_INFO.role}</span>
              <span className="mx-2 text-[#5E7BA3]" aria-hidden="true">
                ·
              </span>
              <span>{BUSINESS_INFO.city}</span>
            </p>

            <h1 className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.08] text-[clamp(2.3rem,4.4vw,3.8rem)] max-w-2xl">
              Know how much it will{" "}
              <span className="italic font-medium text-[#7FC4F7]">cost</span> to
              fix your{" "}
              <span className="italic font-medium text-[#7FC4F7]">computer</span>.
            </h1>

            <p className="text-base md:text-lg text-[#C9D6E8] leading-[1.65] max-w-xl">
              Slow laptop, restart loop, blue screen, printer offline, or unstable
              Wi-Fi? Stefan comes directly to your home or office for busy
              professionals, students, and individuals—get an honest, free estimate
              on WhatsApp today before you spend a naira.
            </p>

            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#188652] hover:bg-[#126E42] text-white font-medium text-sm sm:text-[15px] px-6 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>Get a Free Estimate on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onScrollTo("estimate")}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white border-b border-white/40 hover:border-white py-1 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Build your issue note</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#9AB0CC]">
                Direct call or WhatsApp:{" "}
                <a
                  href={`tel:+${BUSINESS_INFO.whatsappNumber}`}
                  className="font-mono tabular-nums text-white underline decoration-[#25416E] underline-offset-4 hover:decoration-white transition-colors"
                >
                  08064763992
                </a>
                <span className="mx-2 text-[#5E7BA3]" aria-hidden="true">
                  ·
                </span>
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </p>
            </div>
          </motion.div>

          {/* Right column: Stefan's actual business banner */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-0 rounded-lg overflow-hidden bg-[#0D1E3A] border border-[#25416E]">
              {!bannerFailed ? (
                <img
                  src="/assets/aistudio/image_3c948aa7.png"
                  alt="Stefan Ojietu computer repair banner: Know how much it will cost to fix your computer. Get a free estimate today. Call or WhatsApp 08064763992."
                  referrerPolicy="no-referrer"
                  onError={() => setBannerFailed(true)}
                  className="w-full h-auto block"
                />
              ) : (
                <img
                  src={officeSetupIllus}
                  alt="Flat illustration of laptop, monitor, Wi-Fi router, and office printer on a navy desk"
                  className="w-full aspect-[4/3] object-cover block"
                />
              )}
              {bannerFailed && (
                <div className="sr-only">
                  <Monitor />
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column unboxed strip below the hero split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[#25416E] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="text-xs text-[#9AB0CC]">{fact.label}</p>
              <p
                className={`text-base font-semibold text-white tracking-[-0.01em] ${
                  fact.mono ? "font-mono tabular-nums text-[15px]" : ""
                }`}
              >
                {fact.value}
              </p>
              <p className="text-xs text-[#C9D6E8] leading-relaxed">
                {fact.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
