"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    q: "What exactly is Find-Me?",
    a: "A personal homepage builder. One link that holds your videos, portfolio, booking, music, products and more — designed to feel like a real website, not a list of buttons.",
  },
  {
    q: "How is it different from Linktree?",
    a: "Linktree stacks links. Find-Me builds an experience — visitors watch, browse, listen and book without ever leaving your page.",
  },
  {
    q: "Do I need to know how to code?",
    a: "Zero code. Pick a template, drag your blocks around, publish. Most people go live in under two minutes.",
  },
  {
    q: "Is it free?",
    a: "Yes — the core builder is free forever. Pro unlocks custom domains, advanced blocks and analytics when you're ready.",
  },
  {
    q: "Can I use my own domain?",
    a: "Absolutely. Connect yourname.com on the Pro plan and your Find-Me becomes your official website.",
  },
  {
    q: "Can I sell things on my page?",
    a: "Yep. Digital products, presets, prints, sessions — payments included, no extra tools required.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-6 py-28">
      <SectionHeading
        eyebrow="Quick answers"
        title={<>Curious? <span className="grad-text">Good.</span></>}
      />

      <div className="mx-auto mt-14 max-w-2xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 60}>
              <div
                className={`rounded-3xl border transition-colors duration-300 ${
                  isOpen ? "border-transparent bg-white shadow-card" : "border-ink/8 bg-white/50"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold sm:text-lg">{f.q}</span>
                  <span
                    aria-hidden
                    className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-coral text-white" : "bg-cream-2 text-ink"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  className="grid transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
