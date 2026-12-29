import { ArrowUpRight } from "lucide-react";
import { SIDE_PROJECTS, buildWhatsAppUrl } from "../data/services";

export default function SideProjectsSection() {
  const webInquiryUrl = buildWhatsAppUrl(
    "Hi Stefan, I know computer repairs are your main work, and I'd also like to ask about a simple website or web app."
  );

  return (
    <section
      id="side-projects"
      className="bg-[#0D1E3A] text-white py-16 md:py-20 border-b border-[#25416E]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs text-[#9AB0CC]">On the Side</p>
            <h2 className="font-display font-semibold text-2xl sm:text-[28px] leading-[1.2] tracking-[-0.02em] text-white">
              Web &amp; app development
            </h2>
            <p className="text-sm sm:text-[15px] text-[#C9D6E8] leading-[1.65]">
              Computer troubleshooting and on-site IT support are my primary
              focus. Alongside repairs, I occasionally build clean, fast websites
              and small web apps for schools, property agencies, and local
              businesses.
            </p>
            <a
              href={webInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7FC4F7] hover:text-white border-b border-[#7FC4F7]/40 hover:border-white pb-0.5 transition-colors pt-1"
            >
              <span>Ask about a side web project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-8 border-t border-[#25416E]">
            {SIDE_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-5 border-b border-[#25416E] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 className="font-display font-medium text-base sm:text-lg text-white group-hover:text-[#7FC4F7] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-[#9AB0CC]">
                      {project.category}
                    </span>
                    <span className="text-xs text-[#4F6D96]" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-xs text-[#9AB0CC]">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-sm text-[#C9D6E8] leading-relaxed max-w-xl">
                    {project.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-sm text-[#9AB0CC] group-hover:text-white whitespace-nowrap shrink-0">
                  <span>View live</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
