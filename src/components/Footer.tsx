import { MessageCircle, Mail, Phone, ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "../data/services";

export default function Footer() {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    "Hi Stefan, I found your site and would like a free estimate for a computer repair or IT issue."
  );

  return (
    <footer id="contact" className="bg-[#142A50] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Stefan portrait with SO monogram at the bottom */}
          <div className="lg:col-span-4">
            <div className="w-full max-w-[300px] rounded-lg overflow-hidden bg-[#0D1E3A] border border-[#25416E] flex flex-col">
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#0D1E3A]">
                <img
                  src="/assets/aistudio/IMG_0165_3c3468ab.jpg"
                  alt="Stefan Ojietu"
                  className="w-full h-full object-cover object-[50%_18%] block"
                />
              </div>
              <div className="px-4 py-3 bg-[#0D1E3A] border-t border-[#25416E] flex items-center justify-center">
                <svg
                  viewBox="0 0 120 48"
                  className="h-9 w-auto"
                  role="img"
                  aria-label="SO logo"
                >
                  <text
                    x="60"
                    y="26"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#FFFFFF"
                    fontSize="44"
                    fontWeight="700"
                    letterSpacing="-2"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    SO
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Bio + Direct contact details */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-10">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs text-[#9AB0CC]">About Stefan Ojietu</p>
              <h2 className="font-display font-semibold text-3xl md:text-[36px] leading-[1.15] tracking-[-0.025em] text-white">
                Reliable hands-on tech help when your computer cannot stay down.
              </h2>
              <p className="text-[15px] text-[#C9D6E8] leading-[1.68]">
                I am Stefan Ojietu, a Lagos-based computer engineer and IT
                specialist focused on home
                and office computer troubleshooting, hardware upgrades, network
                setup, and printer support for busy professionals, students, and
                individuals. Whether you need a fast fix before a deadline or an
                honest second opinion on a slow laptop, message me directly on
                WhatsApp for a free estimate.
              </p>
            </div>

            {/* Direct CTA + details grid */}
            <div className="space-y-8">
              <div>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#188652] hover:bg-[#126E42] text-white font-medium text-sm sm:text-[15px] px-6 py-3.5 rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>Chat on WhatsApp — Free Estimate</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#25416E]">
                <div className="space-y-2">
                  <p className="text-xs text-[#9AB0CC]">Direct Contact</p>
                  <div className="space-y-1.5 text-sm">
                    <a
                      href={`tel:+${BUSINESS_INFO.whatsappNumber}`}
                      className="flex items-center gap-2 font-mono tabular-nums text-white hover:text-[#7FC4F7] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#9AB0CC] shrink-0" />
                      <span>08064763992</span>
                    </a>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="flex items-center gap-2 text-white hover:text-[#7FC4F7] transition-colors break-all"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#9AB0CC] shrink-0" />
                      <span>{BUSINESS_INFO.email}</span>
                    </a>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-[#9AB0CC]">Service Areas</p>
                  <p className="text-sm text-[#C9D6E8] leading-relaxed">
                    {BUSINESS_INFO.serviceAreas.join(" · ")}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-[#9AB0CC]">Availability &amp; Links</p>
                  <p className="text-sm text-[#C9D6E8] leading-relaxed">
                    {BUSINESS_INFO.hoursSummary}.
                  </p>
                  <a
                    href={BUSINESS_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-white hover:text-[#7FC4F7] transition-colors pt-1"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet copyright bar */}
      <div className="border-t border-[#25416E] bg-[#0D1E3A]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9AB0CC]">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Home &amp; office
            computer repairs in Lagos.
          </span>
          <span>Computer troubleshooting · Upgrades · IT support</span>
        </div>
      </div>
    </footer>
  );
}
