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
  { name: 'Services', id: 'services' },
  { name: 'Our Work', id: 'portfolio' },
  { name: 'Process', id: 'process' },
  { name: 'Pricing', id: 'pricing' },
  { name: 'Blog', id: 'blog' },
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
    scrollToId(id);
  };

  const socials = [
    { href: settings.socialLinks?.instagram, Icon: Instagram, label: 'Instagram' },
    { href: settings.socialLinks?.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { href: settings.socialLinks?.twitter, Icon: Twitter, label: 'Twitter / X' },
    { href: settings.socialLinks?.youtube, Icon: Youtube, label: 'YouTube' },
  ].filter((s) => s.href);

  return (
    <footer className="relative bg-forest-deep text-white/70">
      {/* CTA band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-lime px-7 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <Sparkle className="absolute right-[30%] -top-3 w-14 h-14 text-forest/15" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight !text-forest-deep">
                Ready to turn social media into your growth engine?
              </h2>
              <p className="mt-3 text-[15px] text-forest-deep/75">
                Book a free strategy call — we will map out exactly where your next customers will come from.
              </p>
            </div>
            <PillButton variant="dark" onClick={onOpenAudit} className="relative shrink-0 !px-8 !py-4">
              Book A Free Strategy Call
            </PillButton>
          </div>
        </Reveal>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark name={settings.logoText} light onClick={(e) => go(e, 'hero')} />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed">
              A performance-driven 360° digital marketing agency helping eCommerce & service brands scale through
              paid ads, creative design, analytics and high-converting web solutions.
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid place-items-center w-10 h-10 rounded-full border border-white/15 text-white transition-colors hover:bg-lime hover:border-lime hover:text-forest-deep"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold !text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="hover:text-lime transition-colors">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold !text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-[14px]">
              {services.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <a href="#services" onClick={(e) => go(e, 'services')} className="hover:text-lime transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold !text-white">Get In Touch</h3>
            <ul className="mt-5 space-y-3.5 text-[14px]">
              {settings.contactPhone && (
                <li>
                  <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, '')}`} className="flex items-start gap-3 hover:text-lime transition-colors">
                    <Phone className="w-4 h-4 mt-0.5 text-lime shrink-0" /> {settings.contactPhone}
                  </a>
                </li>
              )}
              {settings.contactEmail && (
                <li>
                  <a href={`mailto:${settings.contactEmail}`} className="flex items-start gap-3 hover:text-lime transition-colors break-all">
                    <Mail className="w-4 h-4 mt-0.5 text-lime shrink-0" /> {settings.contactEmail}
                  </a>
                </li>
              )}
              {settings.officeAddress && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-lime shrink-0" /> {settings.officeAddress}
                </li>
              )}
            </ul>

            <form onSubmit={subscribe} className="mt-7">
              <label htmlFor="newsletter" className="text-sm font-semibold text-white">Growth newsletter</label>
              <div className="mt-3 flex items-center gap-2 rounded-full bg-white/10 p-1.5 pl-4 focus-within:ring-2 focus-within:ring-lime/60">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder:text-white/40 outline-none"
                />
                <button type="submit" aria-label="Subscribe" className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-lime text-forest-deep cursor-pointer hover:scale-105 transition-transform">
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-lime" role="status">
                  <Check className="w-3.5 h-3.5" /> Subscribed — thanks!
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px]">
          <p>© {new Date().getFullYear()} {settings.logoText || 'Smart Move Marketing Agency'}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <button onClick={() => setLegal('privacy')} className="hover:text-lime transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={() => setLegal('terms')} className="hover:text-lime transition-colors cursor-pointer">Terms of Service</button>
            <button onClick={() => setLegal('cookie')} className="hover:text-lime transition-colors cursor-pointer">Cookies</button>
            <button onClick={onOpenAdmin} className="text-white/40 hover:text-lime transition-colors cursor-pointer">Admin</button>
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
