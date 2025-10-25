"use client";

import { useState } from "react";

type AccordionItem = {
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
  defaultOpen?: number | null;
};

export function Accordion({ items, defaultOpen = 0 }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpen ?? null,
  );

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition hover:border-white/20"
          >
            <button
              type="button"
              onClick={() =>
                setOpenIndex((prev) => (prev === index ? null : index))
              }
              className="flex w-full items-center justify-between gap-6 rounded-2xl px-6 py-5 text-left text-base font-medium text-slate-100 transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80"
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${index}`}
            >
              <span className="text-lg font-semibold">{item.title}</span>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 16 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1l7 7 7-7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div
              id={`accordion-panel-${index}`}
              role="region"
              aria-hidden={!isOpen}
              className={`grid overflow-hidden px-6 transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] pb-6 pt-0 opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 text-base text-slate-200">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

