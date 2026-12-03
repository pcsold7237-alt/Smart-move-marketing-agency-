import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQItem } from '../types';
import { Eyebrow, PillButton, Reveal } from './ui';

interface FaqsProps {
  faqs: FAQItem[];
  heading?: string;
  onOpenAudit?: () => void;
  contactPhone?: string;
}

export const Faqs: React.FC<FaqsProps> = ({ faqs, heading, onOpenAudit }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section id="faq" className="relative bg-mist py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            {heading || 'Everything You Need To Know'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-body">
            Questions about our retainers, paid ads or onboarding? Here are quick answers — and we are one message
            away for anything else.
          </p>
          {onOpenAudit && (
            <PillButton onClick={onOpenAudit} className="mt-8">
              Ask Us Directly
            </PillButton>
          )}
        </Reveal>

        <div className="lg:col-span-7 space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={faq.id} delay={0.06 * i}>
                <div
                  className={`rounded-[22px] bg-white ring-1 transition-all duration-500 ${
                    isOpen ? 'ring-sage-deep shadow-[0_20px_40px_-30px_rgba(15,25,19,0.35)]' : 'ring-line hover:ring-sage-deep'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="text-[16px] font-semibold text-ink">{faq.question}</span>
                    <span
                      className={`grid place-items-center w-9 h-9 shrink-0 rounded-full transition-all duration-500 ${
                        isOpen ? 'bg-lime text-forest-deep rotate-45' : 'bg-sage text-forest'
                      }`}
                    >
                      <Plus className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-6 text-[14.5px] leading-relaxed text-body">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
