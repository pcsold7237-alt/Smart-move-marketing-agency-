import React from 'react';
import { PricingPackage } from '../types';
import { Pricing as PricingBlock, type PricingPlan } from '@/components/ui/pricing';

interface PricingProps {
  packages: PricingPackage[];
  onSelectPackage: (packageName: string) => void;
  heading?: string;
}

/** Pricing section: real plans from the CMS rendered with the shadcn-style pricing block. */
export const Pricing: React.FC<PricingProps> = ({ packages, onSelectPackage, heading }) => {
  const plans: PricingPlan[] = packages.map((p) => ({
    name: p.name,
    price: String(p.price),
    // No annual pricing exists yet, so the yearly toggle stays hidden.
    yearlyPrice: String(p.price),
    period: (p.period || 'month').replace(/^\//, ''),
    features: p.features,
    description: p.description,
    buttonText: `Choose ${p.name}`,
    isPopular: !!p.popular,
    note: p.recommendedSpend,
  }));

  return (
    <section id="pricing" className="section-full relative bg-mist overflow-hidden">
      <PricingBlock
        plans={plans}
        title={heading || 'Simple, Transparent Pricing'}
        description={'Choose the plan that works for you.\nNo hidden fees — flexible month-to-month retainers.'}
        onSelect={(plan) => onSelectPackage(plan.name)}
      />
    </section>
  );
};
