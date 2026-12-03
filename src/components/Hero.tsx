import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { SiteSettings } from '../types';
import { Eyebrow, HireBadge, PillButton, Sparkle, scrollToId } from './ui';
import { media } from '../data/media';

interface HeroProps {
  settings: SiteSettings;
  onOpenAudit: () => void;
  onOpenVideoModal: (videoUrl: string) => void;
  reviewCount?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Wraps the phrase "Social Media" (if present) in a lime marker highlight. */
const renderHeadline = (text: string) => {
  const parts = text.split(/(Social Media)/i);
  return parts.map((part, i) =>
    part.toLowerCase() === 'social media' ? (
      <span key={i} className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{part}</span>
        <motion.span
          aria-hidden="true"
          className="absolute left-0 right-0 bottom-[0.08em] h-[0.32em] bg-lime -z-0 origin-left rounded-sm"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
        />
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
};

export const Hero: React.FC<HeroProps> = ({ settings, onOpenAudit, reviewCount = 0 }) => {
  const headline = settings.heroHeadline || 'Turning Social Media Into Your Business Growth Engine';

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  return (
    <section id="hero" className="relative bg-mist pt-[72px] lg:pt-[116px] overflow-hidden">
      {/* Decorative dot clusters */}
      <div aria-hidden="true" className="absolute top-[130px] left-[42%] w-28 h-10 dot-grid text-forest/15 rounded-full hidden lg:block" />
      <div aria-hidden="true" className="absolute bottom-6 left-[18%] w-24 h-10 dot-grid text-forest/15 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div {...item(0.05)}>
              <Eyebrow>Elevate Your Brand With Smart Move</Eyebrow>
            </motion.div>

            <motion.h1
              {...item(0.15)}
              className="mt-5 text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-ink"
            >
              {renderHeadline(headline)}
            </motion.h1>

            <motion.p {...item(0.25)} className="mt-6 text-lg font-semibold text-forest">
              Not just traffic. Not just design. We build complete systems that convert.
            </motion.p>

            <motion.p {...item(0.32)} className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">
              {settings.heroSubheadline ||
                'We help eCommerce & ambitious brands scale faster with data-driven advertising, high-converting creatives, and performance-focused technology.'}
            </motion.p>

            <motion.div {...item(0.42)} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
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

            <motion.div {...item(0.52)} className="mt-10 flex items-center gap-4">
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

          {/* Photo collage */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto w-full max-w-[560px] aspect-[1/0.92]">
              {/* Tall right image with angled corner */}
              <motion.div
                className="absolute right-0 top-0 w-[54%] h-[100%] overflow-hidden rounded-[28px] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%,0_14%)] group"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              >
                <img
                  src={media.heroMain}
                  alt="Smart Move strategists planning a campaign"
                  className="photo-mono w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </motion.div>

              {/* Left top */}
              <motion.div
                className="absolute left-[2%] top-[14%] w-[42%] h-[38%] overflow-hidden rounded-[24px] [clip-path:polygon(0_0,100%_0,100%_86%,86%_100%,0_100%)] group"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.35 }}
              >
                <img src={media.heroTop} alt="Team reviewing ad performance" className="photo-mono w-full h-full object-cover" loading="eager" />
              </motion.div>

              {/* Left bottom */}
              <motion.div
                className="absolute left-[10%] top-[56%] w-[40%] h-[36%] overflow-hidden rounded-[24px] [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%,0_16%)] group"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.45 }}
              >
                <img src={media.heroBottom} alt="Creative team collaborating" className="photo-mono w-full h-full object-cover" loading="eager" />
              </motion.div>

              {/* Hire badge */}
              <motion.div
                className="absolute left-[-2%] top-[44%] z-10"
                initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
              >
                <HireBadge onClick={() => onOpenAudit()} size={96} className="sm:!w-[108px] sm:!h-[108px]" />
              </motion.div>

              {/* Floating rating card */}
              <motion.div
                className="absolute right-[40%] -top-3 sm:top-0 z-10 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(15,25,19,0.35)]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{ opacity: { duration: 0.6, delay: 0.9 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
              >
                <div className="text-[11px] font-medium text-body">Client rating</div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-bold text-ink">5.0</span>
                  <Star className="w-4 h-4 text-forest fill-lime" />
                </div>
              </motion.div>

              {/* Sparkles */}
              <Sparkle className="absolute right-[-3%] bottom-[16%] w-9 h-9 text-lime animate-twinkle z-10 drop-shadow" />
              <Sparkle className="absolute right-[6%] bottom-[8%] w-5 h-5 text-lime animate-twinkle [animation-delay:1.2s] z-10" />
              <div aria-hidden="true" className="absolute -bottom-6 right-[30%] w-20 h-8 dot-grid text-forest/15" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
