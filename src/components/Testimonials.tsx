import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star, BadgeCheck } from 'lucide-react';
import { Testimonial } from '../types';
import { Eyebrow, Modal, Reveal } from './ui';
import { reviewMeta } from '../data/reviews';

interface TestimonialsProps {
  testimonials: Testimonial[];
  onOpenVideoModal: (videoUrl: string) => void;
  heading?: string;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials, heading }) => {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [open, setOpen] = useState<Testimonial | null>(null);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const amount = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= maxScroll - 4) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * amount, behavior: 'smooth' });
    }
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > el.scrollWidth - el.clientWidth - 8);
  };

  // Gentle autoplay, paused on hover/focus or for reduced-motion users.
  useEffect(() => {
    if (paused || testimonials.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => step(1), 6000);
    return () => clearInterval(t);
  }, [paused, testimonials.length]);

  return (
    <section id="testimonials" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <Eyebrow>Testimonials</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
              {heading || 'Clients Reviews'}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Real words from founders and teams who trusted Smart Move with their growth.
            </p>
          </Reveal>
          <Reveal className="flex gap-3">
            <button
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous review"
              className="grid place-items-center w-12 h-12 rounded-full border border-forest/20 text-ink transition-colors hover:bg-forest hover:text-lime disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next review"
              className="grid place-items-center w-12 h-12 rounded-full bg-forest text-lime transition-colors hover:bg-forest-deep cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </Reveal>
        </div>
      </div>

      {testimonials.length > 0 ? (
        <div
          ref={track}
          onScroll={onScroll}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="no-scrollbar mt-12 flex gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory scroll-smooth px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] scroll-px-4 sm:scroll-px-6 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] pt-2 pb-6"
        >
          {testimonials.map((t, i) => {
            const m = reviewMeta(t.id);
            return (
              <Reveal
                key={t.id}
                delay={Math.min(i, 3) * 0.08}
                className="snap-start shrink-0 w-[86%] sm:w-[420px]"
              >
                <article data-card className="h-full flex flex-col rounded-[26px] bg-mist ring-1 ring-line p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center w-12 h-12 rounded-full bg-lime text-forest-deep">
                      <Quote className="w-5 h-5 fill-current" />
                    </span>
                    <div className="flex gap-0.5" aria-label={`${t.rating || 5} out of 5 stars`}>
                      {Array.from({ length: t.rating || 5 }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 text-forest fill-lime" />
                      ))}
                    </div>
                  </div>
                  <span className="mt-6 inline-block self-start rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-forest ring-1 ring-line">
                    {m.tag}
                  </span>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/85 line-clamp-6">“{t.content}”</p>
                  <div className="mt-7 pt-6 border-t border-line flex items-center gap-3.5">
                    <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-sage-deep text-sm font-bold text-forest">
                      {initials(t.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-[15px] font-semibold">{t.name}</h3>
                        <BadgeCheck className="w-4 h-4 shrink-0 text-forest" aria-label="Verified client" />
                      </div>
                      <p className="truncate text-[12.5px] text-body">
                        {t.role}
                        {t.company && t.company !== t.name ? ` · ${t.company}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-body">{t.metric}</span>
                    {m.screenshot && (
                      <button
                        onClick={() => setOpen(t)}
                        className="text-[12.5px] font-semibold text-forest underline underline-offset-4 decoration-forest/30 hover:decoration-forest cursor-pointer"
                      >
                        View original review
                      </button>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
          <div className="shrink-0 w-1" aria-hidden="true" />
        </div>
      ) : (
        <p className="mt-12 text-center text-sm text-body">No reviews yet.</p>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} maxWidth="max-w-lg" label="Original review">
        {open && (
          <div className="p-6 sm:p-8">
            <h3 className="pr-10 text-xl font-bold">{open.name}</h3>
            <p className="text-sm text-body">{open.metric}</p>
            <img src={reviewMeta(open.id).screenshot} alt={`Original review from ${open.name}`} className="mt-5 w-full rounded-2xl border border-line" />
          </div>
        )}
      </Modal>
    </section>
  );
};
