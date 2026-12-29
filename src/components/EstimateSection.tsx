import { useMemo, useState } from "react";
import { MessageCircle, Copy, Check } from "lucide-react";
import {
  DEVICE_OPTIONS,
  ISSUE_OPTIONS,
  VISIT_MODES,
  buildWhatsAppUrl,
} from "../data/services";

export default function EstimateSection() {
  const [device, setDevice] = useState<string>(DEVICE_OPTIONS[0]);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([
    "Won't turn on / boot loop",
  ]);
  const [visitMode, setVisitMode] = useState<string>("home");
  const [area, setArea] = useState<string>("");
  const [modelOrNote, setModelOrNote] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const toggleIssue = (issue: string) => {
    setSelectedIssues((prev) =>
      prev.includes(issue)
        ? prev.filter((item) => item !== issue)
        : [...prev, issue]
    );
  };

  const selectedVisitLabel =
    VISIT_MODES.find((m) => m.id === visitMode)?.label ?? "Home callout";

  const compiledMessage = useMemo(() => {
    const lines = [
      "Hi Stefan, I'd like a free repair estimate.",
      "",
      `Device: ${device}`,
      selectedIssues.length > 0
        ? `Issue(s): ${selectedIssues.join(", ")}`
        : "Issue(s): Not sure yet — need diagnosis",
      `Visit preference: ${selectedVisitLabel}`,
    ];

    if (area.trim()) {
      lines.push(`Area: ${area.trim()}`);
    }
    if (modelOrNote.trim()) {
      lines.push(`Extra details: ${modelOrNote.trim()}`);
    }

    lines.push("", "When are you next available?");
    return lines.join("\n");
  }, [device, selectedIssues, selectedVisitLabel, area, modelOrNote]);

  const whatsAppUrl = buildWhatsAppUrl(compiledMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="estimate"
      className="bg-[#0D1E3A] text-white py-16 md:py-24 border-b border-[#25416E]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs text-[#9AB0CC]">Free WhatsApp Estimate</p>
          <h2 className="font-display font-semibold text-3xl md:text-[38px] leading-[1.12] tracking-[-0.025em] text-white">
            Tell me what is acting up. Get a{" "}
            <span className="italic font-medium text-[#7FC4F7]">free estimate</span>{" "}
            before I visit.
          </h2>
          <p className="text-[15px] text-[#C9D6E8] leading-[1.65]">
            Choose your device and symptoms below to prepare a clear WhatsApp
            message. You can also send a photo of the error screen once the chat
            opens.
          </p>
        </div>

        {/* Asymmetric 7 / 5 builder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left selector controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 01: Device */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-[#25416E] pb-2">
                <span className="text-sm font-medium text-white">
                  01. What device needs help?
                </span>
                <span className="text-xs text-[#9AB0CC]">Choose one</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {DEVICE_OPTIONS.map((item) => {
                  const active = device === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setDevice(item)}
                      className={`text-left px-3.5 py-2.5 rounded-md border text-sm transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC4F7] ${
                        active
                          ? "bg-white text-[#0D1E3A] border-white font-semibold"
                          : "bg-[#142A50] text-[#E6EEF8] border-[#25416E] hover:border-[#7FC4F7] hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Symptoms */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-[#25416E] pb-2">
                <span className="text-sm font-medium text-white">
                  02. What is happening?
                </span>
                <span className="text-xs text-[#9AB0CC]">Select any that apply</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ISSUE_OPTIONS.map((issue) => {
                  const active = selectedIssues.includes(issue);
                  return (
                    <button
                      key={issue}
                      type="button"
                      onClick={() => toggleIssue(issue)}
                      aria-pressed={active}
                      className={`text-left px-3.5 py-2.5 rounded-md border text-sm flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC4F7] ${
                        active
                          ? "bg-[#21669E] text-white border-[#7FC4F7] font-medium"
                          : "bg-[#142A50] text-[#C9D6E8] border-[#25416E] hover:border-[#7FC4F7] hover:text-white"
                      }`}
                    >
                      <span>{issue}</span>
                      {active && <Check className="h-4 w-4 shrink-0 text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 03: Visit mode */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between border-b border-[#25416E] pb-2">
                <span className="text-sm font-medium text-white">
                  03. How would you like to handle it?
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {VISIT_MODES.map((mode) => {
                  const active = visitMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setVisitMode(mode.id)}
                      className={`text-left p-3.5 rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FC4F7] ${
                        active
                          ? "bg-white text-[#0D1E3A] border-white"
                          : "bg-[#142A50] text-white border-[#25416E] hover:border-[#7FC4F7]"
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {mode.label}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? "text-[#3B4F6B]" : "text-[#9AB0CC]"
                        }`}
                      >
                        {mode.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 04: Area & model */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="estimate-area"
                  className="block text-sm font-medium text-white"
                >
                  Your area in Lagos{" "}
                  <span className="font-normal text-[#9AB0CC]">(optional)</span>
                </label>
                <input
                  id="estimate-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g., Surulere, Ikotun, Ikeja, Lekki"
                  className="w-full bg-[#142A50] border border-[#25416E] rounded-md px-3.5 py-2.5 text-sm text-white placeholder-[#7C95B6] focus:outline-none focus:border-[#7FC4F7] min-h-[44px]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="estimate-note"
                  className="block text-sm font-medium text-white"
                >
                  Model or quick note{" "}
                  <span className="font-normal text-[#9AB0CC]">(optional)</span>
                </label>
                <input
                  id="estimate-note"
                  type="text"
                  value={modelOrNote}
                  onChange={(e) => setModelOrNote(e.target.value)}
                  placeholder="e.g., HP EliteBook 840, blue screen"
                  className="w-full bg-[#142A50] border border-[#25416E] rounded-md px-3.5 py-2.5 text-sm text-white placeholder-[#7C95B6] focus:outline-none focus:border-[#7FC4F7] min-h-[44px]"
                />
              </div>
            </div>
          </div>

          {/* Right live message preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#18335E] border border-[#2B4E82] rounded-lg p-6 md:p-7 space-y-6">
            <div className="border-b border-[#2B4E82] pb-4">
              <h3 className="font-display font-semibold text-lg text-white">
                Ready to send
              </h3>
              <p className="text-xs text-[#C9D6E8] mt-0.5">
                Opens directly in WhatsApp with{" "}
                <span className="font-mono tabular-nums text-white">
                  08064763992
                </span>
              </p>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-sm text-white leading-[1.65] bg-[#0D1E3A] border border-[#25416E] rounded-md p-4">
              {compiledMessage}
            </pre>

            <div className="space-y-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#188652] hover:bg-[#126E42] text-white font-medium text-sm sm:text-[15px] px-5 py-3.5 rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4.5 w-4.5 shrink-0" />
                <span>Send on WhatsApp for Free Estimate</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#3B6299] hover:border-white text-white font-medium text-sm px-4 py-2.5 rounded-md transition-colors duration-150 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#6EE7B7]" />
                    <span>Message copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#C9D6E8]" />
                    <span>Copy message text</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-[#9AB0CC] leading-relaxed">
              No obligation and no fee for chatting on WhatsApp. Pricing is
              confirmed with you before any repair or parts order begins.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
