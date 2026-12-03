import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { SiteSettings } from '../types';
import { Eyebrow, PillButton, scrollToId } from './ui';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';
import { showcaseImages } from '../data/media';
import { useMediaQuery } from '@/hooks/use-media-query';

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
  // Phones stack the copy taller, so the image band sits lower in a taller hero.
  const isWide = useMediaQuery('(min-width: 640px)');
  const headline = settings.heroHeadline || 'Turning Social Media Into Your Business Growth Engine';

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <section id="hero" className="relative bg-mist pt-[72px]">
      <TiltedGridHero
        images={showcaseImages}
        speed={4}
        tileHeight={24}
        axis={isWide ? 69 : 82}
        curve={70}
        fade={8}
        className="w-full h-[900px] sm:h-[calc(100svh-72px)] sm:min-h-[680px] sm:max-h-[920px]"
      >
        <div className="relative z-10 site-container pt-10 sm:pt-14 lg:pt-16 flex flex-col items-center text-center">
          <motion.div {...item(0)}>
            <Eyebrow>Smart Move Marketing Agency</Eyebrow>
          </motion.div>

          <motion.h1
            {...item(0.08)}
            className="mt-5 max-w-4xl text-[2.4rem] leading-[1.08] sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-ink"
          >
            {renderHeadline(headline)}
          </motion.h1>

          <motion.p {...item(0.16)} className="mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-body">
            {settings.heroSubheadline ||
              'We help ambitious brands scale with data-driven ads, high-converting creatives and performance-focused technology.'}
          </motion.p>

          <motion.div {...item(0.24)} className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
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

          <motion.div {...item(0.32)} className="mt-6 flex items-center gap-3">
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
      </TiltedGridHero>
    </section>
  );
};
