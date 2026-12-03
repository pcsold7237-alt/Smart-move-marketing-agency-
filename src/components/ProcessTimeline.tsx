import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Eyebrow, Reveal } from './ui';

interface ProcessTimelineProps {
  onOpenAudit: () => void;
}

const steps = [
  {
    number: '01',
    title: 'Audit & Reconnaissance',
    phase: 'Week 1',
    desc: 'We perform a 360-degree tear-down of your existing Meta/Google ad accounts, landing page conversion funnels, and organic social hooks.',
    deliverables: ['15-Point Ad Account Leak Analysis', 'Competitor Creative Scraping & Benchmarking', 'Attribution Pixel & CVR Audit'],
  },
  {
    number: '02',
    title: 'Growth Roadmap & Creative Matrix',
    phase: 'Week 2',
    desc: 'We architect your bespoke 90-day scale blueprint, defining audience segments, angle hypotheses, and 24 custom creative assets.',
    deliverables: ['3x3 Hook Creative Matrix Blueprint', 'High-Converting Landing Page Wireframes', 'Offer Optimization & AOV Bump Strategy'],
  },
  {
    number: '03',
    title: 'High-Velocity Execution',
    phase: 'Week 3–4',
    desc: 'We launch cinema-grade video ads, deploy fast landing pages, and initiate full Advantage+ campaign consolidation.',
    deliverables: ['24+ Native Video & Static Assets Launched', 'CBO & ABO Campaign Infrastructure Live', 'Daily Slack Progress Updates & ROAS Alerts'],
  },
  {
    number: '04',
    title: 'Scale & LTV Optimization',
    phase: 'Ongoing',
    desc: 'We double down on winning creative hooks, scale ad spend while preserving target CAC, and build automated retention SMS/Email flows.',
    deliverables: ['Aggressive Spend Scaling (Up to $100k+/mo)', 'Post-Purchase Upsell & SMS Cart Recovery', 'Weekly Strategy Board Room Meetings'],
  },
];

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onOpenAudit }) => (
  <section id="process" className="relative bg-mist py-20 sm:py-28 overflow-hidden">
    <div aria-hidden="true" className="absolute top-10 right-[8%] w-28 h-10 dot-grid text-forest/15 hidden md:block" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-end">
        <Reveal>
          <Eyebrow>Our Work Process</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            Step-by-Step To <br className="hidden sm:block" />
            Your Growth
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-[15px] leading-relaxed text-body lg:max-w-md lg:ml-auto">
            A battle-tested, data-backed operating system that takes brands from stagnant to market leader —
            with clear deliverables at every phase.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((s, i) => (
          <Reveal key={s.number} delay={0.08 * i} className="h-full">
            <article className="group h-full flex flex-col rounded-[26px] bg-white p-3 shadow-[0_1px_0_rgba(15,25,19,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-28px_rgba(15,25,19,0.45)]">
              <div className="relative flex-1 p-4">
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-3 text-5xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_#d7dcd4] transition-colors duration-500 group-hover:[-webkit-text-stroke:1.5px_#21432f]"
                >
                  {s.number}
                </span>
                <h3 className="pr-14 text-[17px] font-semibold leading-snug">{s.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-body">{s.desc}</p>
                <ul className="mt-4 space-y-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[12.5px] text-ink/80">
                      <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-forest" strokeWidth={3} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={onOpenAudit}
                className="mt-2 flex items-center justify-between rounded-[18px] bg-forest px-4 py-3 text-left cursor-pointer transition-colors hover:bg-forest-deep"
                aria-label={`Start with ${s.title}`}
              >
                <span className="text-[13px] font-semibold text-lime">{s.phase}</span>
                <span className="grid place-items-center w-8 h-8 rounded-full bg-lime text-forest-deep transition-transform duration-500 group-hover:-rotate-45">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </button>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
