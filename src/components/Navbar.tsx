import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/services";

interface NavbarProps {
  onScrollTo: (id: string) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { label: "Repairs", id: "repairs" },
  { label: "Free Estimate", id: "estimate" },
  { label: "How It Works", id: "process" },
  { label: "Web & Apps", id: "side-projects" },
];

export default function Navbar({ onScrollTo, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    "Hi Stefan, I need help with a computer issue and would like a free estimate."
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#0D1E3A]/95 backdrop-blur-md border-b border-[#25416E]"
          : "bg-[#0D1E3A] border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsOpen(false);
          }}
          className="font-display font-semibold text-base tracking-[-0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] rounded-sm"
        >
          Stefan Ojietu
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onScrollTo(item.id)}
                className={`text-sm whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] ${
                  isActive
                    ? "text-white font-medium border-white"
                    : "text-[#C9D6E8] border-transparent hover:text-white hover:border-[#60A5FA]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#188652] hover:bg-[#126E42] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp Estimate</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 text-white hover:bg-[#18335E] rounded-md transition-colors cursor-pointer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#142A50] border-b border-[#25416E] px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onScrollTo(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left py-3 px-2 text-base border-b border-[#25416E] last:border-b-0 transition-colors cursor-pointer ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-[#C9D6E8] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#188652] hover:bg-[#126E42] text-white text-sm font-medium px-4 py-3 rounded-md transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
