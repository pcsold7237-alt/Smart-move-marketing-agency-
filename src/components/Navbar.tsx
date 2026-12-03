import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, MapPin, Twitter, Linkedin, Instagram, Youtube, ArrowUpRight } from 'lucide-react';
import { SiteSettings } from '../types';
import { BrandMark, PillButton, scrollToId } from './ui';

interface NavbarProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
  onOpenAudit: (pkg?: string) => void;
}

const navLinks = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Work', id: 'portfolio' },
  { name: 'Reviews', id: 'testimonials' },
  { name: 'Pricing', id: 'pricing' },
  { name: 'Blog', id: 'blog' },
  { name: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ settings, onOpenAudit }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const probe = window.scrollY + 140;
      let current = 'hero';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probe) current = link.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  const socials = [
    { href: settings.socialLinks?.instagram, Icon: Instagram, label: 'Instagram' },
    { href: settings.socialLinks?.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { href: settings.socialLinks?.twitter, Icon: Twitter, label: 'Twitter / X' },
    { href: settings.socialLinks?.youtube, Icon: Youtube, label: 'YouTube' },
  ].filter((s) => s.href);

  const tel = (settings.contactPhone || '').replace(/[^\d+]/g, '');

  return (
    <header className="fixed top-0 inset-x-0 z-[45]">
      {/* Top info bar — collapses once the page scrolls */}
      <div
        className={`hidden lg:block bg-forest text-white/85 overflow-hidden transition-[max-height,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="relative max-w-7xl mx-auto pl-8 flex items-center justify-between h-11 text-[13px]">
          <div className="flex items-center gap-7 min-w-0">
            {settings.contactPhone && (
              <a href={`tel:${tel}`} className="flex items-center gap-2 hover:text-lime transition-colors">
                <Phone className="w-3.5 h-3.5 text-lime" /> {settings.contactPhone}
              </a>
            )}
            {settings.contactEmail && (
              <a href={`mailto:${settings.contactEmail}`} className="flex items-center gap-2 hover:text-lime transition-colors">
                <Mail className="w-3.5 h-3.5 text-lime" /> {settings.contactEmail}
              </a>
            )}
            {settings.officeAddress && (
              <span className="hidden xl:flex items-center gap-2 truncate">
                <MapPin className="w-3.5 h-3.5 text-lime shrink-0" />
                <span className="truncate">{settings.officeAddress}</span>
              </span>
            )}
          </div>
          {socials.length > 0 && (
            <div className="relative h-full flex items-center gap-2 pl-14 pr-8 bg-lime [clip-path:polygon(28px_0,100%_0,100%_100%,0_100%)]">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid place-items-center w-7 h-7 rounded-full bg-forest text-lime hover:bg-forest-deep hover:scale-110 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_8px_30px_-12px_rgba(15,25,19,0.18)]' : 'border-b border-line'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <BrandMark name={settings.logoText} onClick={(e) => go(e, 'hero')} />

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main">
            {navLinks.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-2.5 xl:px-3 py-2 text-[14px] font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-body hover:text-ink'
                  }`}
                >
                  {l.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-2.5 right-2.5 xl:left-3 xl:right-3 -bottom-0.5 h-[2px] rounded-full bg-forest"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <PillButton onClick={() => onOpenAudit()} className="!py-2.5 !px-5 whitespace-nowrap">
                Get A Quote
              </PillButton>
            </div>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center w-11 h-11 rounded-full bg-mist text-ink hover:bg-forest hover:text-lime transition-colors"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-white overflow-y-auto"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="px-5 py-4 flex flex-col" aria-label="Mobile">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.3 }}
                  className={`flex items-center justify-between py-4 border-b border-line text-lg font-semibold ${
                    active === l.id ? 'text-forest' : 'text-ink'
                  }`}
                >
                  {l.name}
                  <ArrowUpRight className="w-5 h-5 text-forest/50" />
                </motion.a>
              ))}
              <PillButton
                onClick={() => {
                  setOpen(false);
                  onOpenAudit();
                }}
                className="mt-6 w-full !py-4"
              >
                Get A Free Quote
              </PillButton>
              <div className="mt-6 space-y-3 text-sm text-body">
                {settings.contactPhone && (
                  <a href={`tel:${tel}`} className="flex items-center gap-3"><Phone className="w-4 h-4 text-forest" />{settings.contactPhone}</a>
                )}
                {settings.contactEmail && (
                  <a href={`mailto:${settings.contactEmail}`} className="flex items-center gap-3"><Mail className="w-4 h-4 text-forest" />{settings.contactEmail}</a>
                )}
              </div>
              {socials.length > 0 && (
                <div className="mt-6 flex gap-2">
                  {socials.map(({ href, Icon, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                      className="grid place-items-center w-10 h-10 rounded-full bg-forest text-lime">
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
