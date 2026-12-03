import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Youtube, Check } from 'lucide-react';
import { ServiceItem, SiteSettings } from '../types';
import { BrandMark, Modal, PillButton, Reveal, Sparkle, scrollToId } from './ui';

interface FooterProps {
  settings: SiteSettings;
  services?: ServiceItem[];
  onOpenAdmin: () => void;
  onOpenAudit: () => void;
}

const quickLinks = [
  { name: 'About Us', id: 'about' },
  { name: 'Our Work', id: 'portfolio' },
  { name: 'Pricing', id: 'pricing' },
  { name: 'Contact', id: 'contact' },
];

const legalCopy: Record<string, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Smart Move Marketing Agency is committed to protecting your business data, ad account credentials, and lead information.',
      'Data collection: we process lead submission data solely to prepare your growth audit and conduct strategy discovery calls. We never sell or distribute your contact details to third-party data brokers.',
      'Security: all backend API communications use encrypted SSL. Admin sessions are secured with bearer token authentication.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'Services are delivered under custom client service agreements that define scope, deliverables and timelines.',
      'Performance ROAS expectations are subject to agreed minimum ad spend thresholds and creative execution guidelines defined in those agreements.',
      'We offer flexible month-to-month retainers for our core growth engines; quarterly partnerships are recommended for optimal results.',
    ],
  },
  cookie: {
    title: 'Cookie Preferences',
    body: [
      'We use essential cookies to keep the site working and anonymized analytics to understand how visitors use it.',
      'Your cookie choice is stored only in your browser. Clear your site data at any time to reset it.',
    ],
  },
};

export const Footer: React.FC<FooterProps> = ({ settings, services = [], onOpenAdmin, onOpenAudit }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legal, setLegal] = useState<string | null>(null);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          selectedPackage: 'Newsletter Subscription',
          business: 'Newsletter Subscriber',
          budget: 'N/A',
          goals: ['Stay Updated with Growth Intel'],
        }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 5000);
      }
    } catch (err) {
      console.error('Newsletter subscription error:', err);
    }
  };

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === 'contact') onOpenAudit();
    else scrollToId(id);
  };

  const socials = [
    { href: settings.socialLinks?.instagram, Icon: Instagram, label: 'Instagram' },
    { href: settings.socialLinks?.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { href: settings.socialLinks?.twitter, Icon: Twitter, label: 'Twitter / X' },
    { href: settings.socialLinks?.youtube, Icon: Youtube, label: 'YouTube' },
  ].filter((s) => s.href);

  const heading = (text: string) => (
    <h3 className="flex items-center gap-2.5 text-base font-semibold !text-white">
      <span className="h-[3px] w-5 rounded-full bg-lime" aria-hidden="true" />
      {text}
    </h3>
  );

  return (
    <footer className="relative">
      {/* CTA card straddling the white page and the dark footer */}
      <div className="bg-[linear-gradient(to_bottom,#ffffff_50%,#17311f_50%)]">
        <div className="site-container pt-12 sm:pt-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-lime px-7 py-10 sm:px-14 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_30px_60px_-30px_rgba(23,49,31,0.6)]">
              <Sparkle className="absolute right-[30%] -top-3 w-16 h-16 text-forest/15" />
              <Sparkle className="absolute right-6 bottom-4 w-8 h-8 text-forest/15" />
              <div className="relative max-w-3xl">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight !text-forest-deep">
                  Ready to turn social media into your growth engine?
                </h2>
                <p className="mt-4 text-base text-forest-deep/75">
                  Book a free strategy call — we will map out exactly where your next customers will come from.
                </p>
              </div>
              <PillButton variant="dark" onClick={onOpenAudit} className="relative shrink-0 !px-8 !py-4 !text-base">
                Book A Free Strategy Call
              </PillButton>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative overflow-hidden bg-forest-deep text-white/70">
        <div className="site-container pt-16 sm:pt-20">
          {/* Brand + newsletter */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center [&>*]:min-w-0">
            <div className="lg:col-span-7">
              <a href="#hero" onClick={(e) => go(e, 'hero')} className="inline-flex items-center gap-4" aria-label="Back to top">
                <span className="w-16 h-16 rounded-2xl overflow-hidden bg-white ring-4 ring-white/10 shrink-0">
                  <img src="/cf25f7b8-0d91-4ab0-b025-9920ebc651f3.jpg" alt="" className="w-full h-full object-cover" />
                </span>
                <span className="leading-tight">
                  <span className="block text-2xl font-bold text-white">Smart Move</span>
                  <span className="block text-sm font-medium tracking-wide text-lime">Marketing Agency</span>
                </span>
              </a>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed">
                A performance-driven 360° digital marketing agency helping eCommerce &amp; service brands scale through
                paid ads, creative design, analytics and high-converting web solutions.
              </p>
              {socials.length > 0 && (
                <div className="mt-7 flex gap-3">
                  {socials.map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid place-items-center w-11 h-11 rounded-full bg-white/10 text-white transition-all hover:bg-lime hover:text-forest-deep hover:-translate-y-0.5"
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={subscribe} className="lg:col-span-5 rounded-[28px] bg-white/[0.06] ring-1 ring-white/10 p-7 sm:p-8">
              <label htmlFor="newsletter" className="block text-xl font-semibold text-white">Growth newsletter</label>
              <p className="mt-2 text-[14px]">Short, practical tips on ads, content and conversion — straight to your inbox.</p>
              <div className="mt-5 flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 focus-within:ring-2 focus-within:ring-lime">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 w-full flex-1 bg-transparent text-[15px] text-ink placeholder:text-body/60 outline-none"
                />
                <button type="submit" aria-label="Subscribe" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-4 sm:px-5 py-3 text-sm font-semibold text-lime cursor-pointer hover:bg-forest-deep transition-colors">
                  <span className="hidden sm:inline">Subscribe</span> <Send className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-lime" role="status">
                  <Check className="w-4 h-4" /> Subscribed — thanks!
                </p>
              )}
            </form>
          </div>

          <div className="my-12 sm:my-14 h-px bg-white/10" />

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-3">
              {heading('Quick Links')}
              <ul className="mt-6 space-y-3.5 text-[15px]">
                {quickLinks.map((l) => (
                  <li key={l.id}>
                    <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="group inline-flex items-center gap-2 hover:text-lime transition-colors">
                      <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              {heading('Services')}
              <ul className="mt-6 grid gap-y-3.5 text-[15px]">
                {services.slice(0, 7).map((s) => (
                  <li key={s.id}>
                    <a href="#contact" onClick={(e) => go(e, 'contact')} className="group inline-flex items-center gap-2 hover:text-lime transition-colors">
                      <span className="h-px w-0 bg-lime transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-5">
              {heading('Get In Touch')}
              <ul className="mt-6 space-y-4 text-[15px]">
                {settings.contactPhone && (
                  <li>
                    <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, '')}`} className="group flex items-center gap-4">
                      <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-lime text-forest-deep"><Phone className="w-[18px] h-[18px]" /></span>
                      <span>
                        <span className="block text-[12px] uppercase tracking-wider text-white/50">Call / WhatsApp</span>
                        <span className="font-semibold text-white group-hover:text-lime transition-colors">{settings.contactPhone}</span>
                      </span>
                    </a>
                  </li>
                )}
                {settings.contactEmail && (
                  <li>
                    <a href={`mailto:${settings.contactEmail}`} className="group flex items-center gap-4">
                      <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-lime text-forest-deep"><Mail className="w-[18px] h-[18px]" /></span>
                      <span className="min-w-0">
                        <span className="block text-[12px] uppercase tracking-wider text-white/50">Email</span>
                        <span className="block break-all font-semibold text-white group-hover:text-lime transition-colors">{settings.contactEmail}</span>
                      </span>
                    </a>
                  </li>
                )}
                {settings.officeAddress && (
                  <li className="flex items-center gap-4">
                    <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-lime text-forest-deep"><MapPin className="w-[18px] h-[18px]" /></span>
                    <span>
                      <span className="block text-[12px] uppercase tracking-wider text-white/50">Office</span>
                      <span className="font-semibold text-white">{settings.officeAddress}</span>
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div aria-hidden="true" className="pointer-events-none select-none mt-12 sm:mt-14 -mb-[1.5vw] whitespace-nowrap text-center font-extrabold leading-[0.85] tracking-tighter text-white/[0.06] text-[12.5vw]">
          SMART MOVE
        </div>

        <div className="border-t border-white/10">
          <div className="site-container py-6 pr-20 sm:pr-24 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px]">
            <p>© {new Date().getFullYear()} {settings.logoText || 'Smart Move Marketing Agency'}. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <button onClick={() => setLegal('privacy')} className="hover:text-lime transition-colors cursor-pointer">Privacy Policy</button>
              <button onClick={() => setLegal('terms')} className="hover:text-lime transition-colors cursor-pointer">Terms of Service</button>
              <button onClick={() => setLegal('cookie')} className="hover:text-lime transition-colors cursor-pointer">Cookies</button>
              <button onClick={onOpenAdmin} className="text-white/40 hover:text-lime transition-colors cursor-pointer">Admin</button>
            </div>
          </div>
        </div>
      </div>

      <Modal open={!!legal} onClose={() => setLegal(null)} maxWidth="max-w-xl" label={legal ? legalCopy[legal].title : undefined}>
        {legal && (
          <div className="p-6 sm:p-8">
            <h3 className="pr-10 text-2xl font-bold">{legalCopy[legal].title}</h3>
            <div className="mt-5 space-y-3 text-[14px] leading-relaxed text-body">
              {legalCopy[legal].body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-8 flex justify-end">
              <PillButton icon={false} onClick={() => setLegal(null)}>I Understand</PillButton>
            </div>
          </div>
        )}
      </Modal>
    </footer>
  );
};
