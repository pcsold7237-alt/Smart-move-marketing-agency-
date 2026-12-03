import React from 'react';
import { Target, Palette, Layers, Globe } from 'lucide-react';
import { SiteSettings } from '../types';
import { Eyebrow, HireBadge, PillButton, Reveal } from './ui';
import { media } from '../data/media';

interface AboutProps {
  settings?: SiteSettings;
  onOpenAudit: () => void;
  servicesCount?: number;
}

const pillars = [
  {
    icon: Target,
    title: 'Digital Marketing',
    desc: 'Results-driven campaigns that boost visibility, traffic and sales.',
  },
  {
    icon: Palette,
    title: 'Graphics Design',
    desc: 'Visually compelling branding for digital and print platforms.',
  },
  {
    icon: Layers,
    title: '360° Marketing Solutions',
    desc: 'Every channel working together for measurable growth.',
  },
  {
    icon: Globe,
    title: 'Web Design & Development',
    desc: 'Fast sites built for user experience and higher conversions.',
  },
];

export const About: React.FC<AboutProps> = ({ settings, onOpenAudit, servicesCount = 7 }) => {
  const brandName = settings?.logoText || 'Smart Move Marketing Agency';

  const stats = [
    { value: '5.0', suffix: '★', label: 'Average client rating' },
    { value: '4.5–8.2', suffix: 'x', label: 'Typical client ROAS' },
    { value: String(servicesCount), suffix: '', label: 'Core growth services' },
    { value: '3–5', suffix: ' days', label: 'From onboarding to launch' },
  ];

  return (
    <section id="about" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto">
          <Eyebrow>About Us</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            Your 360° Growth &amp; Marketing Partner, Built To Convert
          </h2>
        </Reveal>

        <div className="mt-14 sm:mt-16 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Image stack */}
          <Reveal className="lg:col-span-6" y={40}>
            <div className="relative">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8 h-48 sm:h-60 overflow-hidden rounded-[22px] group">
                  <img src={media.aboutTop} alt="Smart Move team in a strategy session" loading="lazy" className="photo-mono w-full h-full object-cover group-hover:scale-[1.04]" />
                </div>
                {/* Decorative half-circles */}
                <div className="col-span-4 flex flex-col items-center justify-start gap-1 pt-2" aria-hidden="true">
                  <span className="w-24 h-12 rounded-t-full border border-line border-b-0" />
                  <span className="w-24 h-12 rounded-t-full border border-line border-b-0" />
                </div>
                <div className="col-span-12 h-52 sm:h-64 overflow-hidden rounded-[22px] group">
                  <img src={media.aboutBottom} alt="Designers and media buyers working together" loading="lazy" className="photo-mono w-full h-full object-cover object-[50%_35%] group-hover:scale-[1.04]" />
                </div>
              </div>
              <div className="absolute right-[6%] top-[38%] sm:top-[34%]">
                <HireBadge onClick={onOpenAudit} size={100} />
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[15px] leading-relaxed text-body">
                <strong className="text-ink">{brandName}</strong> is a performance-driven 360° digital marketing agency
                helping eCommerce and service brands grow through paid ads, creative design, analytics and
                high-converting web solutions — locally and globally. From paid ads to analytics, everything works
                together to grow your business profitably.
              </p>
            </Reveal>

            <div className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-5">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.title} delay={0.06 * i} className="flex gap-3.5">
                    <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-forest text-lime">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold">{p.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-body">{p.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.2} className="mt-9">
              <PillButton onClick={onOpenAudit}>Book A Free Consultation</PillButton>
            </Reveal>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={0.08 * i}
              className={`relative px-4 sm:px-8 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i === 2 ? 'lg:border-l lg:border-line' : ''}`}
            >
              <div className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                {s.value}
                <span className="text-forest">{s.suffix}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm text-body">
                <span className="flex" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-lime" />
                  <span className="-ml-1 w-2.5 h-2.5 rounded-r-full bg-forest" />
                </span>
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
