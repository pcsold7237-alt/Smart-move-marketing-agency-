import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { SiteSettings } from '../types';
import { Eyebrow, PillButton, scrollToId } from './ui';
import { media } from '../data/media';

interface HeroProps {
  settings: SiteSettings;
  onOpenAudit: () => void;
  onOpenVideoModal: (videoUrl: string) => void;
  reviewCount?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Wraps the phrase "Social Media" (if present) in a lime marker highlight. */
const renderHeadline = (text: string) =>
  text.split(/(Social Media)/i).map((part, i) =>
    part.toLowerCase() === 'social media' ? (
      <span key={i} className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{part}</span>
        <span aria-hidden="true" className="absolute left-0 right-0 bottom-[0.08em] h-[0.3em] rounded-sm bg-lime" />
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );

export const Hero: React.FC<HeroProps> = ({ settings, onOpenAudit, reviewCount = 0 }) => {
  const headline = settings.heroHeadline || 'Turning Social Media Into Your Business Growth Engine';

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <section id="hero" className="relative bg-mist pt-[72px] overflow-hidden flex flex-col justify-center min-h-[calc(100svh-62px)]">
      <div className="site-container w-full py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <div>
            <motion.div {...item(0)}>
              <Eyebrow>Smart Move Marketing Agency</Eyebrow>
            </motion.div>

            <motion.h1
              {...item(0.08)}
              className="mt-5 text-[2.4rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-ink"
            >
              {renderHeadline(headline)}
            </motion.h1>

            <motion.p {...item(0.16)} className="mt-5 text-lg font-semibold text-forest">
              Not just traffic. Not just design. We build complete systems that convert.
            </motion.p>

            <motion.p {...item(0.22)} className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">
              {settings.heroSubheadline ||
                'We help ambitious brands scale with data-driven ads, high-converting creatives and performance-focused technology.'}
            </motion.p>

            <motion.div {...item(0.3)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PillButton onClick={() => onOpenAudit()}>Book A Free Strategy Call</PillButton>
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId('portfolio');
                }}
                className="text-sm font-semibold text-ink underline underline-offset-[6px] decoration-forest/40 hover:decoration-lime hover:decoration-2 transition-all"
              >
                View Our Work
              </a>
            </motion.div>

            <motion.div {...item(0.38)} className="mt-8 flex items-center gap-3">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 text-forest fill-lime" />
                ))}
              </div>
              <p className="text-sm text-body">
                <span className="font-bold text-ink">5.0 rated</span>
                {reviewCount > 0 ? ` across ${reviewCount} client reviews` : ' by our clients'}
              </p>
            </motion.div>
          </div>

          {/* Image: one clean photo, one supporting photo, one rating card */}
          <motion.div
            className="relative mx-auto w-full max-w-[620px] pb-10 pl-6 sm:pl-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            <div className="aspect-[5/4] overflow-hidden rounded-[28px] group">
              <img
                src={media.heroMain}
                alt="Smart Move strategists celebrating a campaign win"
                className="photo-mono w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="absolute bottom-0 left-0 w-[44%] aspect-[4/3] overflow-hidden rounded-[22px] ring-8 ring-mist group">
              <img
                src={media.heroTop}
                alt="Team reviewing ad performance"
                className="photo-mono w-full h-full object-cover"
                loading="eager"
              />
            </div>

            <div className="absolute top-5 right-5 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(15,25,19,0.35)]">
              <div className="text-[11px] font-medium text-body">Client rating</div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold text-ink">5.0</span>
                <Star className="w-4 h-4 text-forest fill-lime" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
