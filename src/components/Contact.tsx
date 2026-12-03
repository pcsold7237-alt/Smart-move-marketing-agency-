import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, Mail, MapPin, MessageCircle, Check, ArrowLeft } from 'lucide-react';
import { PricingPackage, SiteSettings } from '../types';
import { Eyebrow, PillButton, Reveal, Sparkle } from './ui';

interface ContactProps {
  prefilledPackage?: string;
  onLeadSubmitted?: () => void;
  contactPhone?: string;
  settings?: SiteSettings;
  packages?: PricingPackage[];
  /** Rendered inside the contact popup: drop section spacing. */
  inModal?: boolean;
}

const budgetOptions = ['< $5k/mo', '$5k - $10k', '$10k - $25k', '$25k - $50k', '$50k+/mo'];
const goalOptions = [
  'Scale Paid Ads (Meta/TikTok)',
  'Landing Page & Web Overhaul',
  'Viral Short-Form Video',
  'Brand Identity & 3D Assets',
  'SEO & Organic Traffic',
  'CRO & Funnel Optimization',
];
const stepsMeta = ['Business details', 'Budget & goals', 'Review & confirm'];

const inputCls =
  'w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[14px] text-ink placeholder:text-body/60 outline-none transition-colors focus:border-forest focus:ring-2 focus:ring-lime/60';

export const Contact: React.FC<ContactProps> = ({ prefilledPackage, onLeadSubmitted, contactPhone, settings, packages = [], inModal }) => {
  const phone = contactPhone || settings?.contactPhone || '+92 320 2479323';
  const defaultPackage = packages.find((p) => p.popular)?.name || packages[0]?.name || 'Growth Scale';

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    website: '',
    budget: '$10k - $25k',
    selectedPackage: prefilledPackage || defaultPackage,
    goals: ['Scale Paid Ads (Meta/TikTok)', 'Landing Page & Web Overhaul'],
    message: '',
  });

  useEffect(() => {
    if (prefilledPackage) setFormData((prev) => ({ ...prev, selectedPackage: prefilledPackage }));
  }, [prefilledPackage]);

  const packageOptions = [
    ...packages.map((p) => ({ value: p.name, label: `${p.name} ($${p.price.toLocaleString()}${p.period})` })),
    { value: 'Custom Audit & Advisory', label: 'Custom Audit & Advisory' },
  ];
  if (formData.selectedPackage && !packageOptions.some((o) => o.value === formData.selectedPackage)) {
    packageOptions.unshift({ value: formData.selectedPackage, label: formData.selectedPackage });
  }

  const set = (patch: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...patch }));
  const toggleGoal = (g: string) =>
    set({ goals: formData.goals.includes(g) ? formData.goals.filter((x) => x !== g) : [...formData.goals, g] });

  const next = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.business.trim()) {
        setErrorMsg('Please fill out your name, email, phone number and business name.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      next();
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: formData.selectedPackage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit lead.');

      setSuccessMsg(data.message || 'Audit booking successfully received!');

      // Hand the lead over on WhatsApp as well, so the team can respond instantly.
      const clean = phone.replace(/[^\d]/g, '');
      const waMessage = `New Lead Submission!\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nBusiness: ${formData.business}\nBudget: ${formData.budget}\nSelected Package: ${formData.selectedPackage}\n\nGoals: ${formData.goals.join(', ')}\nMessage: ${formData.message || 'N/A'}`;
      window.open(`https://wa.me/${clean}?text=${encodeURIComponent(waMessage)}`, '_blank');

      onLeadSubmitted?.();
    } catch (err: any) {
      setErrorMsg(err.message || 'Network error submitting request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const tel = phone.replace(/[^\d+]/g, '');
  const wa = phone.replace(/[^\d]/g, '');

  return (
    <section id="contact" className={inModal ? 'relative bg-white p-3 sm:p-4' : 'relative bg-white py-16 sm:py-20 lg:py-24'}>
      <div className={inModal ? 'grid lg:grid-cols-12 gap-4' : 'site-container grid lg:grid-cols-12 gap-6'}>
        {/* Info panel */}
        <Reveal className="lg:col-span-5" y={40}>
          <div className="relative h-full overflow-hidden rounded-[28px] bg-sage ring-1 ring-sage-deep p-7 sm:p-10 text-ink">
            <Sparkle className="absolute right-8 top-10 w-8 h-8 text-lime animate-twinkle" />
            <div className="relative">
              <Eyebrow>Contact Us</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-[1.15]">
                {settings?.contactHeading || 'Book Your Free Growth Audit'}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-body">
                No obligation. We review your ad funnels, landing page UX and competitors — and reply within 24 hours.
              </p>

              <ul className="mt-9 space-y-5">
                <li>
                  <a href={`tel:${tel}`} className="group flex items-center gap-4">
                    <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-white text-forest ring-1 ring-sage-deep"><Phone className="w-5 h-5" /></span>
                    <span>
                      <span className="block text-[12px] text-body">Call us</span>
                      <span className="font-semibold group-hover:text-leaf transition-colors">{phone}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                    <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-white text-forest ring-1 ring-sage-deep"><MessageCircle className="w-5 h-5" /></span>
                    <span>
                      <span className="block text-[12px] text-body">WhatsApp</span>
                      <span className="font-semibold group-hover:text-leaf transition-colors">Chat with our team</span>
                    </span>
                  </a>
                </li>
                {settings?.contactEmail && (
                  <li>
                    <a href={`mailto:${settings.contactEmail}`} className="group flex items-center gap-4">
                      <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-white text-forest ring-1 ring-sage-deep"><Mail className="w-5 h-5" /></span>
                      <span className="min-w-0">
                        <span className="block text-[12px] text-body">Email</span>
                        <span className="block truncate font-semibold group-hover:text-leaf transition-colors">{settings.contactEmail}</span>
                      </span>
                    </a>
                  </li>
                )}
                {settings?.officeAddress && (
                  <li className="flex items-center gap-4">
                    <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-white text-forest ring-1 ring-sage-deep"><MapPin className="w-5 h-5" /></span>
                    <span>
                      <span className="block text-[12px] text-body">Office</span>
                      <span className="font-semibold">{settings.officeAddress}</span>
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal className="lg:col-span-7" delay={0.1} y={40}>
          <div className="h-full rounded-[28px] bg-mist ring-1 ring-line p-6 sm:p-10">
            {/* Progress */}
            <ol className={`flex items-center gap-2 sm:gap-3 ${inModal ? 'pr-10' : ''}`} aria-label="Form progress">
              {stepsMeta.map((label, i) => {
                const n = i + 1;
                const done = step > n || !!successMsg;
                const current = step === n && !successMsg;
                return (
                  <li key={label} className="flex items-center gap-2 sm:gap-3 flex-1 last:flex-none">
                    <span
                      className={`grid place-items-center w-9 h-9 shrink-0 rounded-full text-[13px] font-bold transition-colors ${
                        done ? 'bg-forest text-lime' : current ? 'bg-lime text-forest-deep' : 'bg-white text-body ring-1 ring-line'
                      }`}
                      aria-current={current ? 'step' : undefined}
                    >
                      {done ? <Check className="w-4 h-4" strokeWidth={3} /> : n}
                    </span>
                    <span className={`hidden sm:block text-[13px] font-medium whitespace-nowrap ${current || done ? 'text-ink' : 'text-body'}`}>
                      {label}
                    </span>
                    {n < 3 && <span className={`h-px flex-1 ${step > n ? 'bg-forest' : 'bg-line'}`} />}
                  </li>
                );
              })}
            </ol>

            {successMsg ? (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-14 text-center">
                <span className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-lime text-forest-deep">
                  <CheckCircle2 className="w-10 h-10" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">Audit request confirmed!</h3>
                <p className="mt-3 mx-auto max-w-md text-[15px] leading-relaxed text-body">{successMsg}</p>
                <PillButton
                  variant="outline"
                  className="mt-8"
                  onClick={() => {
                    setSuccessMsg(null);
                    setStep(1);
                  }}
                >
                  Submit another request
                </PillButton>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8">
                {errorMsg && (
                  <div role="alert" className="mb-6 flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-[13px] text-rose-700">
                    <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
                  </div>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step === 1 && (
                      <div className="grid sm:grid-cols-2 gap-4">
                        <h3 className="sm:col-span-2 text-xl font-bold">Tell us about your business</h3>
                        <label className="block">
                          <span className="mb-1.5 block text-[13px] font-medium text-ink">Full name *</span>
                          <input className={inputCls} value={formData.name} onChange={(e) => set({ name: e.target.value })} placeholder="Your name" autoComplete="name" />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-[13px] font-medium text-ink">Email address *</span>
                          <input type="email" className={inputCls} value={formData.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@company.com" autoComplete="email" />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-[13px] font-medium text-ink">Phone (WhatsApp) *</span>
                          <input type="tel" className={inputCls} value={formData.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="+92 300 1234567" autoComplete="tel" />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-[13px] font-medium text-ink">Company / brand *</span>
                          <input className={inputCls} value={formData.business} onChange={(e) => set({ business: e.target.value })} placeholder="Brand name" autoComplete="organization" />
                        </label>
                        <label className="block sm:col-span-2">
                          <span className="mb-1.5 block text-[13px] font-medium text-ink">Website or store URL</span>
                          <input className={inputCls} value={formData.website} onChange={(e) => set({ website: e.target.value })} placeholder="https://yourbrand.com" autoComplete="url" />
                        </label>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold">Budget & growth goals</h3>
                        <div>
                          <span className="mb-2.5 block text-[13px] font-medium text-ink">Monthly marketing budget</span>
                          <div className="flex flex-wrap gap-2">
                            {budgetOptions.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => set({ budget: b })}
                                aria-pressed={formData.budget === b}
                                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                                  formData.budget === b ? 'bg-forest text-lime' : 'bg-white ring-1 ring-line text-body hover:text-ink'
                                }`}
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>
                        <label className="block">
                          <span className="mb-2.5 block text-[13px] font-medium text-ink">Plan / service</span>
                          <select
                            value={formData.selectedPackage}
                            onChange={(e) => set({ selectedPackage: e.target.value })}
                            className={`${inputCls} cursor-pointer`}
                          >
                            {packageOptions.map((o) => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                        </label>
                        <div>
                          <span className="mb-2.5 block text-[13px] font-medium text-ink">Main objectives</span>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {goalOptions.map((g) => {
                              const on = formData.goals.includes(g);
                              return (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => toggleGoal(g)}
                                  aria-pressed={on}
                                  className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                                    on ? 'bg-forest text-white' : 'bg-white ring-1 ring-line text-body hover:text-ink'
                                  }`}
                                >
                                  {g}
                                  <span className={`grid place-items-center w-5 h-5 shrink-0 rounded-full ${on ? 'bg-lime text-forest-deep' : 'border border-line'}`}>
                                    {on && <Check className="w-3 h-3" strokeWidth={3} />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <label className="block">
                          <span className="mb-1.5 block text-[13px] font-medium text-ink">Anything else? (optional)</span>
                          <textarea
                            rows={3}
                            className={`${inputCls} resize-none`}
                            value={formData.message}
                            onChange={(e) => set({ message: e.target.value })}
                            placeholder="Tell us about your business or current challenges…"
                          />
                        </label>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <h3 className="text-xl font-bold">Review & confirm</h3>
                        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl bg-white p-5 sm:p-6 text-[13px]">
                          {[
                            ['Name', formData.name],
                            ['Email', formData.email],
                            ['Phone', formData.phone],
                            ['Company', formData.business],
                            ['Website', formData.website || 'N/A'],
                            ['Budget', formData.budget],
                            ['Plan', formData.selectedPackage],
                          ].map(([k, v]) => (
                            <div key={k} className="min-w-0">
                              <dt className="text-body">{k}</dt>
                              <dd className="truncate font-semibold text-ink">{v}</dd>
                            </div>
                          ))}
                          <div className="col-span-2 border-t border-line pt-4">
                            <dt className="text-body">Goals</dt>
                            <dd className="mt-2 flex flex-wrap gap-1.5">
                              {formData.goals.length ? (
                                formData.goals.map((g) => (
                                  <span key={g} className="rounded-full bg-mist ring-1 ring-line px-3 py-1 text-[12px] font-medium text-forest">{g}</span>
                                ))
                              ) : (
                                <span className="text-ink">None selected</span>
                              )}
                            </dd>
                          </div>
                          {formData.message && (
                            <div className="col-span-2 border-t border-line pt-4">
                              <dt className="text-body">Notes</dt>
                              <dd className="mt-1 text-ink">{formData.message}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        setStep((s) => s - 1);
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-body hover:text-ink cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < 3 ? (
                    <PillButton type="submit">Continue</PillButton>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-lime transition-colors hover:bg-forest-deep disabled:opacity-60 cursor-pointer"
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      {loading ? 'Submitting…' : 'Submit Audit Request'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
