import React, { useState } from 'react';
import { ArrowUpRight, Check, Play } from 'lucide-react';
import { SiteSettings, CaseStudy, Testimonial } from '../types';
import { Eyebrow, Modal, PillButton, Reveal } from './ui';
import { reviewMeta } from '../data/reviews';

interface PortfolioProps {
  caseStudies: CaseStudy[];
  testimonials?: Testimonial[];
  onOpenVideoModal?: (videoUrl: string) => void;
  onOpenAudit: () => void;
  heading?: string;
  settings?: SiteSettings;
}

type Win = { id: string; tag: string; title: string; client: string; image: string; onOpen: () => void };

export const Portfolio: React.FC<PortfolioProps> = ({
  caseStudies = [],
  testimonials = [],
  onOpenVideoModal,
  onOpenAudit,
  heading,
}) => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [selectedReview, setSelectedReview] = useState<Testimonial | null>(null);

  // Prefer real case studies from the CMS; otherwise showcase verified client wins.
  const wins: Win[] =
    caseStudies.length > 0
      ? caseStudies.map((c) => ({
          id: c.id,
          tag: c.category,
          title: c.title,
          client: `${c.client}${c.roas ? ` · ${c.roas}` : ''}`,
          image: c.image,
          onOpen: () => setSelectedCase(c),
        }))
      : testimonials
          .filter((t) => reviewMeta(t.id).screenshot)
          .slice(0, 4)
          .map((t) => {
            const m = reviewMeta(t.id);
            return {
              id: t.id,
              tag: m.tag,
              title: m.hook || t.content,
              client: t.company || t.name,
              image: m.screenshot,
              onOpen: () => setSelectedReview(t),
            };
          });

  return (
    <section id="portfolio" className="relative bg-mist py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow>Our Work</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            {heading || 'Work That Drives Results'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-body">
            Real campaigns, real clients. Watch a full case study walkthrough, then see what our clients say about
            the results.
          </p>
        </Reveal>

        {/* Featured video case study */}
        <Reveal className="mt-12" y={40}>
          <div className="grid lg:grid-cols-12 overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
            <div className="lg:col-span-8 bg-black">
              <video
                src="/fr.mp4"
                controls
                controlsList="nodownload"
                playsInline
                preload="metadata"
                className="w-full h-full max-h-[520px] object-contain bg-black"
                aria-label="Featured case study video walkthrough"
              >
                Your browser does not support HTML5 video playback.
              </video>
            </div>
            <div className="lg:col-span-4 flex flex-col justify-between gap-8 p-7 sm:p-9">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-deep">
                  <Play className="w-3 h-3 fill-current" /> Featured case study
                </span>
                <h3 className="mt-5 text-2xl font-semibold leading-snug">
                  See how we build campaigns that scale profitably
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  A full walkthrough of our process — from strategy and creatives to ads and reporting.
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-ink">Ready to replicate these results?</p>
                <PillButton variant="dark" onClick={onOpenAudit} className="mt-3 w-full">
                  Claim Your Free Growth Audit
                </PillButton>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Wins grid */}
        {wins.length > 0 && (
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {wins.map((w, i) => (
              <Reveal key={w.id} delay={(i % 2) * 0.08}>
                <article className="group h-full rounded-[26px] bg-white ring-1 ring-line p-3 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(15,25,19,0.5)]">
                  <button
                    onClick={w.onOpen}
                    className="block w-full h-60 sm:h-64 overflow-hidden rounded-[20px] bg-white cursor-pointer"
                    aria-label={`View ${w.client}`}
                  >
                    <img
                      src={w.image}
                      alt={w.client}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="flex items-end justify-between gap-4 p-4 pt-5">
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-sage px-3 py-1 text-[11px] font-semibold text-forest">
                        {w.tag}
                      </span>
                      <h3 className="mt-3 text-[17px] font-semibold leading-snug line-clamp-2">{w.title}</h3>
                      <p className="mt-1 text-[13px] text-body">{w.client}</p>
                    </div>
                    <button
                      onClick={w.onOpen}
                      className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-lime text-forest-deep transition-transform duration-500 group-hover:rotate-45 cursor-pointer"
                      aria-label={`Open ${w.client}`}
                    >
                      <ArrowUpRight className="w-5 h-5" strokeWidth={2.5} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="mt-10 text-center">
          <PillButton href="#testimonials" variant="dark">
            Read All Client Reviews
          </PillButton>
        </Reveal>
      </div>

      {/* Client review screenshot */}
      <Modal open={!!selectedReview} onClose={() => setSelectedReview(null)} maxWidth="max-w-lg" label="Client review">
        {selectedReview && (
          <div className="p-6 sm:p-8">
            <span className="inline-block rounded-full bg-sage px-3 py-1 text-[11px] font-semibold text-forest">
              {reviewMeta(selectedReview.id).tag}
            </span>
            <h3 className="mt-3 pr-10 text-xl font-bold">{selectedReview.company || selectedReview.name}</h3>
            <p className="text-sm text-body">{selectedReview.metric}</p>
            <img
              src={reviewMeta(selectedReview.id).screenshot}
              alt={`Review from ${selectedReview.name}`}
              className="mt-5 w-full rounded-2xl border border-line"
            />
            <p className="mt-5 text-[15px] leading-relaxed text-ink">“{selectedReview.content}”</p>
          </div>
        )}
      </Modal>

      {/* Case study details (CMS-managed) */}
      <Modal open={!!selectedCase} onClose={() => setSelectedCase(null)} label={selectedCase?.title}>
        {selectedCase && (
          <div>
            <div className="relative h-56 overflow-hidden rounded-t-3xl">
              <img src={selectedCase.image} alt="" className="photo-mono w-full h-full object-cover" />
              {selectedCase.videoUrl && onOpenVideoModal && (
                <button
                  onClick={() => onOpenVideoModal(selectedCase.videoUrl!)}
                  className="absolute inset-0 m-auto grid place-items-center w-16 h-16 rounded-full bg-lime text-forest-deep cursor-pointer"
                  aria-label="Watch case study video"
                >
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </button>
              )}
            </div>
            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full bg-sage px-3 py-1 text-[11px] font-semibold text-forest">
                {selectedCase.category}
              </span>
              <h3 className="mt-3 text-2xl font-bold">{selectedCase.title}</h3>
              <p className="mt-1 text-sm text-body">
                Client: <strong className="text-ink">{selectedCase.client}</strong>
                {selectedCase.roas && <> · ROAS: <strong className="text-forest">{selectedCase.roas}</strong></>}
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-mist p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest">The Challenge</h4>
                  <p className="mt-2 text-[13px] leading-relaxed">{selectedCase.challenge}</p>
                </div>
                <div className="rounded-2xl bg-mist p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest">The Solution</h4>
                  <p className="mt-2 text-[13px] leading-relaxed">{selectedCase.solution}</p>
                </div>
              </div>
              {selectedCase.results?.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {selectedCase.results.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-[13px] text-ink">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-forest" strokeWidth={3} /> {r}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                {selectedCase.growthMetric && (
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-body">Growth metric</div>
                    <div className="text-lg font-bold text-forest">{selectedCase.growthMetric}</div>
                  </div>
                )}
                <PillButton
                  onClick={() => {
                    setSelectedCase(null);
                    onOpenAudit();
                  }}
                >
                  Book Growth Audit
                </PillButton>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
