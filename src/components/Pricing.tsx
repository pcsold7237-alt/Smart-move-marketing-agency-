import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PricingPackage } from '../types';
import { Eyebrow, PillButton, Reveal } from './ui';

interface PricingProps {
  packages: PricingPackage[];
  onSelectPackage: (packageName: string) => void;
  heading?: string;
}

export const Pricing: React.FC<PricingProps> = ({ packages, onSelectPackage, heading }) => {
  return (
    <section id="pricing" className="relative bg-mist overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow>Pricing Plans</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            {heading || 'Predictable Pricing Designed For Profit'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-body">
            No hidden fees or bloated retainers. Choose the plan that fits your stage.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => {
            const hot = !!pkg.popular;
            return (
              <Reveal key={pkg.id} delay={0.08 * i} className="h-full">
                <article
                  className={`relative h-full flex flex-col rounded-[28px] p-7 sm:p-8 transition-transform duration-500 hover:-translate-y-1.5 ${
                    hot
                      ? 'bg-lime text-forest-deep lg:-mt-4 lg:mb-4 shadow-[0_30px_60px_-34px_rgba(79,138,42,0.8)]'
                      : 'bg-white text-ink ring-1 ring-line'
                  }`}
                >
                  {hot && (
                    <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-forest-deep px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-lime">
                      <Sparkles className="w-3.5 h-3.5" /> Most Popular
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold">{pkg.name}</h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        hot ? 'bg-forest-deep/10 text-forest-deep' : 'bg-mist text-forest ring-1 ring-line'
                      }`}
                    >
                      {pkg.recommendedSpend}
                    </span>
                  </div>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-5xl font-bold tracking-tight">${pkg.price.toLocaleString()}</span>
                    <span className={`text-sm ${hot ? 'text-forest-deep/70' : 'text-body'}`}>{pkg.period}</span>
                  </div>
                  <p className={`mt-4 text-[14px] leading-relaxed ${hot ? 'text-forest-deep/80' : 'text-body'}`}>
                    {pkg.description}
                  </p>
                  <div className={`my-6 h-px ${hot ? 'bg-forest-deep/15' : 'bg-line'}`} />
                  <ul className="flex-1 space-y-3">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[14px]">
                        <span
                          className={`mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full ${
                            hot ? 'bg-forest-deep text-lime' : 'bg-lime text-forest-deep'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <PillButton
                    variant={hot ? 'dark' : 'outline'}
                    onClick={() => onSelectPackage(pkg.name)}
                    className="mt-8 w-full !py-3.5"
                  >
                    Choose {pkg.name}
                  </PillButton>
                </article>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
