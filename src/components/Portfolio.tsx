import React, { useState } from 'react';
import { ArrowUpRight, Check, Play, Star } from 'lucide-react';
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

  // CMS case studies (shown only when the admin has added some).
  const wins: Win[] = caseStudies.map((c) => ({
    id: c.id,
    tag: c.category,
    title: c.title,
    client: `${c.client}${c.roas ? ` · ${c.roas}` : ''}`,
    image: c.image,
    onOpen: () => setSelectedCase(c),
  }));

  // Every client review that has a real screenshot.
  const reviews = testimonials.filter((t) => reviewMeta(t.id).screenshot);

  return (
    <section id="portfolio" className="relative bg-mist py-16 sm:py-20 lg:py-24">
      <div className="site-container">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow>Our Work</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            {heading || 'Work That Drives Results'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-body">
            Real campaigns, real clients. Watch our case study walkthrough, then read what our clients say.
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

        {/* Client reviews — full screenshots, nothing cropped */}
        {reviews.length > 0 && (
          <div id="reviews" className="mt-16 sm:mt-20">
            <Reveal className="text-center max-w-2xl mx-auto">
              <Eyebrow>Client Reviews</Eyebrow>
              <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.15]">What Our Clients Say</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">
                Real reviews from real clients — tap any review to read it in full.
              </p>
            </Reveal>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {reviews.map((t, i) => {
                const m = reviewMeta(t.id);
                return (
                  <Reveal key={t.id} delay={(i % 4) * 0.06} className="h-full">
                    <button
                      onClick={() => setSelectedReview(t)}
                      className="group h-full w-full flex flex-col text-left rounded-[24px] bg-white ring-1 ring-line p-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(15,25,19,0.45)] cursor-pointer"
                      aria-label={`Read review from ${t.name}`}
                    >
                      <div className="grid place-items-center h-72 rounded-[18px] bg-mist p-3 overflow-hidden">
                        <img
                          src={m.screenshot}
                          alt={`Review from ${t.name}`}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain rounded-lg shadow-sm transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex-1 flex flex-col p-3 pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex gap-0.5" aria-label={`${t.rating || 5} out of 5 stars`}>
                            {Array.from({ length: t.rating || 5 }).map((_, s) => (
                              <Star key={s} className="w-3.5 h-3.5 text-forest fill-lime" />
                            ))}
                          </div>
                          <span className="text-[11px] text-body truncate">{t.metric}</span>
                        </div>
                        <h4 className="mt-2.5 text-[15px] font-semibold leading-snug">{t.name}</h4>
                        <p className="text-[12.5px] text-body truncate">
                          {t.company && t.company !== t.name ? t.company : t.role}
                        </p>
                        <span className="mt-3 self-start rounded-full bg-sage px-3 py-1 text-[11px] font-semibold text-forest">
                          {m.tag}
                        </span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Client review screenshot */}
      <Modal open={!!selectedReview} onClose={() => setSelectedReview(null)} maxWidth="max-w-xl" label="Client review">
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
