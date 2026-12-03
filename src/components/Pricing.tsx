import React, { useState } from 'react';
import { Check, Calculator, Sparkles } from 'lucide-react';
import { PricingPackage } from '../types';
import { Eyebrow, PillButton, Reveal } from './ui';

interface PricingProps {
  packages: PricingPackage[];
  onSelectPackage: (packageName: string) => void;
  heading?: string;
}

const channelsList = ['Meta (IG & FB)', 'TikTok Ads', 'Google & YouTube Ads', 'Organic Short Video'];

export const Pricing: React.FC<PricingProps> = ({ packages, onSelectPackage, heading }) => {
  const [adSpend, setAdSpend] = useState(10000);
  const [targetRoas, setTargetRoas] = useState(4.5);
  const [channels, setChannels] = useState<string[]>(['Meta (IG & FB)', 'TikTok Ads']);

  const toggleChannel = (ch: string) =>
    setChannels((prev) => (prev.includes(ch) ? (prev.length > 1 ? prev.filter((c) => c !== ch) : prev) : [...prev, ch]));

  const projectedRev = Math.round(adSpend * targetRoas);
  const projectedProfit = projectedRev - adSpend;
  const names = packages.map((p) => p.name);
  const recommended =
    (adSpend >= 10000 ? names[2] : adSpend >= 3000 ? names[1] : names[0]) ||
    (adSpend >= 10000 ? 'Enterprise Dominance' : adSpend >= 3000 ? 'Growth Scale' : 'Starter Velocity');

  const spendPct = ((adSpend - 1000) / (50000 - 1000)) * 100;
  const roasPct = ((targetRoas - 2.5) / (8 - 2.5)) * 100;

  return (
    <section id="pricing" className="relative bg-forest overflow-hidden">
      <div className="hatch-strip h-7 border-b border-white/5" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow dark>Pricing Plans</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] !text-white">
            {heading || 'Predictable Pricing Designed For Profit'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">
            No hidden fees or bloated retainers. Choose your plan below or simulate your ROI.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => {
            const hot = !!pkg.popular;
            return (
              <Reveal key={pkg.id} delay={0.08 * i} className="h-full">
                <article
                  className={`relative h-full flex flex-col rounded-[28px] p-7 sm:p-8 transition-transform duration-500 hover:-translate-y-1.5 ${
                    hot ? 'bg-lime text-forest-deep lg:-mt-4 lg:mb-4' : 'bg-forest-card text-white'
                  }`}
                >
                  {hot && (
                    <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-forest-deep px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-lime">
                      <Sparkles className="w-3.5 h-3.5" /> Most Popular
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className={`text-xl font-semibold ${hot ? '!text-forest-deep' : '!text-white'}`}>{pkg.name}</h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        hot ? 'bg-forest-deep/10 text-forest-deep' : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {pkg.recommendedSpend}
                    </span>
                  </div>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-5xl font-bold tracking-tight">${pkg.price.toLocaleString()}</span>
                    <span className={`text-sm ${hot ? 'text-forest-deep/70' : 'text-white/60'}`}>{pkg.period}</span>
                  </div>
                  <p className={`mt-4 text-[14px] leading-relaxed ${hot ? 'text-forest-deep/80' : 'text-white/70'}`}>
                    {pkg.description}
                  </p>
                  <div className={`my-6 h-px ${hot ? 'bg-forest-deep/15' : 'bg-white/10'}`} />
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
                        <span className={hot ? '' : 'text-white/90'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <PillButton
                    variant={hot ? 'dark' : 'lime'}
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

        {/* ROI simulator */}
        <Reveal className="mt-16" y={40}>
          <div className="rounded-[28px] bg-white p-6 sm:p-10">
            <div className="flex items-center gap-4">
              <span className="grid place-items-center w-12 h-12 rounded-full bg-forest text-lime">
                <Calculator className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold">Growth ROI Simulator</h3>
                <p className="text-sm text-body">Estimate your revenue trajectory and the plan that fits.</p>
              </div>
            </div>

            <div className="mt-8 grid lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="spend" className="text-sm font-semibold text-ink">Monthly ad spend</label>
                    <span className="text-lg font-bold text-forest">${adSpend.toLocaleString()}/mo</span>
                  </div>
                  <input
                    id="spend"
                    type="range"
                    min={1000}
                    max={50000}
                    step={1000}
                    value={adSpend}
                    onChange={(e) => setAdSpend(Number(e.target.value))}
                    className="mt-3 w-full h-2 rounded-full appearance-none cursor-pointer accent-forest"
                    style={{ background: `linear-gradient(to right, #21432f ${spendPct}%, #e3e6e1 ${spendPct}%)` }}
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-body">
                    <span>$1,000</span><span>$25,000</span><span>$50,000+</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="roas" className="text-sm font-semibold text-ink">Target ROAS</label>
                    <span className="text-lg font-bold text-forest">{targetRoas.toFixed(1)}x</span>
                  </div>
                  <input
                    id="roas"
                    type="range"
                    min={2.5}
                    max={8}
                    step={0.1}
                    value={targetRoas}
                    onChange={(e) => setTargetRoas(Number(e.target.value))}
                    className="mt-3 w-full h-2 rounded-full appearance-none cursor-pointer accent-forest"
                    style={{ background: `linear-gradient(to right, #21432f ${roasPct}%, #e3e6e1 ${roasPct}%)` }}
                  />
                </div>
                <div>
                  <span className="text-sm font-semibold text-ink">Acquisition channels</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {channelsList.map((ch) => {
                      const on = channels.includes(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => toggleChannel(ch)}
                          aria-pressed={on}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                            on ? 'bg-forest text-lime' : 'bg-mist text-body hover:text-ink'
                          }`}
                        >
                          {on && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-[22px] bg-forest p-6 sm:p-7 text-white">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-lime">Estimated projection</div>
                  <div className="mt-4 text-sm text-white/70">Projected monthly revenue</div>
                  <div className="text-4xl font-bold tracking-tight text-white">${projectedRev.toLocaleString()}</div>
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                    <div>
                      <div className="text-[12px] text-white/60">Net ad profit</div>
                      <div className="text-lg font-semibold text-lime">+${projectedProfit.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-[12px] text-white/60">Recommended plan</div>
                      <div className="text-lg font-semibold text-lime">{recommended}</div>
                    </div>
                  </div>
                </div>
                <PillButton variant="lime" onClick={() => onSelectPackage(recommended)} className="mt-7 w-full">
                  Get This Strategy
                </PillButton>
                <p className="mt-3 text-[11px] text-white/50">Estimates only — actual results depend on offer, market and creative.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
