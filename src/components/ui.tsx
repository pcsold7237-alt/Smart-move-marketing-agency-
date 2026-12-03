import React, { useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Asterisk, X } from 'lucide-react';

/* ---------------------------------------------------------------
   Shared building blocks for the Smart Move site.
---------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades + lifts children into view once, as the user scrolls. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article';
}> = ({ children, delay = 0, y = 28, className, as = 'div' }) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
};

/** Small label with the brand's two-dot mark. */
export const Eyebrow: React.FC<{ children: React.ReactNode; dark?: boolean; className?: string }> = ({
  children,
  dark,
  className = '',
}) => (
  <div className={`inline-flex items-center gap-2.5 ${className}`}>
    <span className="relative flex items-center" aria-hidden="true">
      <span className="w-3.5 h-3.5 rounded-full bg-lime" />
      <span className={`-ml-1 w-3.5 h-3.5 rounded-r-full ${dark ? 'bg-white' : 'bg-forest'}`} />
    </span>
    <span className={`text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{children}</span>
  </div>
);

type PillVariant = 'dark' | 'lime' | 'white' | 'outline' | 'outline-light';

const pillStyles: Record<PillVariant, string> = {
  dark: 'bg-forest text-lime hover:bg-forest-deep',
  lime: 'bg-lime text-forest-deep hover:bg-[#cdfa4a]',
  white: 'bg-white text-ink hover:bg-lime',
  outline: 'border border-forest/25 text-ink hover:border-forest hover:bg-forest hover:text-lime',
  'outline-light': 'border border-white/30 text-white hover:bg-white hover:text-ink',
};

/** Rounded pill CTA with a sliding arrow. Renders <a> when href is given. */
export const PillButton: React.FC<{
  children: React.ReactNode;
  variant?: PillVariant;
  href?: string;
  onClick?: () => void;
  icon?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  target?: string;
}> = ({ children, variant = 'dark', href, onClick, icon = true, className = '', type = 'button', disabled, target }) => {
  const cls = `group/pill inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${pillStyles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/pill:translate-x-1" />}
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} target={target} rel={target ? 'noopener noreferrer' : undefined}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {inner}
    </button>
  );
};

/** Section heading block: eyebrow, title and optional lede. */
export const SectionHeading: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: 'center' | 'left';
  dark?: boolean;
  className?: string;
}> = ({ eyebrow, title, lede, align = 'center', dark, className = '' }) => (
  <Reveal className={`${align === 'center' ? 'text-center mx-auto' : ''} max-w-2xl ${className}`}>
    <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
    <h2
      className={`mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] ${dark ? '!text-white' : ''}`}
    >
      {title}
    </h2>
    {lede && <p className={`mt-4 text-[15px] leading-relaxed ${dark ? 'text-white/70' : 'text-body'}`}>{lede}</p>}
  </Reveal>
);

/** Four-point sparkle star. */
export const Sparkle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12C11.4 17.8 6.2 12.6 0 12 6.2 11.4 11.4 6.2 12 0Z" fill="currentColor" />
  </svg>
);

/** Infinite scrolling ticker band. */
export const Marquee: React.FC<{ items: string[]; reverse?: boolean; className?: string }> = ({
  items,
  reverse,
  className = '',
}) => {
  const row = items.length ? items : ['Smart Move Marketing Agency'];
  // Two identical halves so the -50% translate loops seamlessly.
  const half = [...row, ...row, ...row];
  return (
    <div className={`relative overflow-hidden bg-sage border-y border-sage-deep py-4 sm:py-5 ${className}`} aria-label={row.join(', ')}>
      <div className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} hover:[animation-play-state:paused]`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {half.map((text, i) => (
              <div key={`${copy}-${i}`} className="flex items-center">
                <Asterisk className="mx-6 sm:mx-8 w-5 h-5 text-leaf" strokeWidth={2.5} />
                <span className="whitespace-nowrap text-base sm:text-lg font-semibold text-forest">{text}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Spinning circular "HIRE US" badge with an arrow in the middle. */
export const HireBadge: React.FC<{ onClick?: () => void; size?: number; className?: string; label?: string }> = ({
  onClick,
  size = 104,
  className = '',
  label = 'HIRE US • HIRE US • HIRE US • ',
}) => {
  const pathId = `hire-${useId().replace(/:/g, '')}`;
  return (
  <button
    type="button"
    onClick={onClick}
    aria-label="Hire Smart Move — book a call"
    className={`group/badge relative grid place-items-center rounded-full bg-forest shadow-[0_12px_30px_-10px_rgba(23,49,31,0.6)] cursor-pointer ${className}`}
    style={{ width: size, height: size }}
  >
    <span className="absolute inset-[5px] rounded-full border border-dashed border-lime/50" />
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow">
      <defs>
        <path id={pathId} d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" />
      </defs>
      <text className="fill-lime" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: 2.2 }}>
        <textPath href={`#${pathId}`}>{label}</textPath>
      </text>
    </svg>
    <span className="relative grid place-items-center w-[34%] h-[34%] rounded-full bg-lime text-forest-deep transition-transform duration-500 group-hover/badge:rotate-[-45deg]">
      <ArrowRight className="w-1/2 h-1/2" strokeWidth={2.5} />
    </span>
  </button>
  );
};

/** Accessible modal shell: overlay click + Escape close, body scroll lock. */
export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
  label?: string;
}> = ({ open, onClose, children, maxWidth = 'max-w-2xl', label }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-forest-deep/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <motion.div
            className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl`}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 grid place-items-center w-10 h-10 rounded-full bg-mist text-ink hover:bg-forest hover:text-lime transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/** Brand logo + wordmark. */
export const BrandMark: React.FC<{ name?: string; light?: boolean; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }> = ({
  name,
  light,
  onClick,
}) => {
  const words = (name || 'Smart Move Marketing Agency').split(' ');
  const first = words.slice(0, 2).join(' ');
  const rest = words.slice(2).join(' ');
  return (
    <a href="#hero" onClick={onClick} className="flex items-center gap-3 shrink-0" aria-label={`${name || 'Smart Move'} — home`}>
      <span className="w-11 h-11 rounded-xl overflow-hidden bg-white ring-1 ring-line shrink-0">
        <img src="/cf25f7b8-0d91-4ab0-b025-9920ebc651f3.jpg" alt="" className="w-full h-full object-cover" />
      </span>
      <span className="leading-tight">
        <span className={`block text-[15px] font-bold ${light ? 'text-white' : 'text-ink'}`}>{first}</span>
        {rest && <span className={`block text-[11px] font-medium tracking-wide ${light ? 'text-white/60' : 'text-body'}`}>{rest}</span>}
      </span>
    </a>
  );
};

export const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};
