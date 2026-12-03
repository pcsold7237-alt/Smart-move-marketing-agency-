import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { ServiceItem } from '../types';
import { Eyebrow, Modal, PillButton, Reveal } from './ui';
import { serviceImage } from '../data/media';

interface ServicesProps {
  services: ServiceItem[];
  onSelectServiceForAudit: (serviceName: string) => void;
  heading?: string;
}

const INITIAL_COUNT = 6;

export const Services: React.FC<ServicesProps> = ({ services, onSelectServiceForAudit, heading }) => {
  const [active, setActive] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  const visible = showAll ? services : services.slice(0, INITIAL_COUNT);

  return (
    <section id="services" className="relative bg-mist overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
              {heading || 'Boost Your Brand With Our Expertise'}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-body">
              Everything you need to grow online — pick one service or combine them into a complete growth system.
            </p>
          </Reveal>
          {services.length > INITIAL_COUNT && (
            <Reveal>
              <PillButton variant="outline" onClick={() => setShowAll((v) => !v)}>
                {showAll ? 'Show Fewer Services' : 'View All Services'}
              </PillButton>
            </Reveal>
          )}
        </div>

        <motion.div layout className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence initial={false}>
            {visible.map((s, i) => {
              const isActive = active === i;
              return (
                <motion.article
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group relative flex flex-col rounded-[26px] p-3 transition-all duration-500 ${
                    isActive
                      ? 'bg-lime shadow-[0_24px_50px_-30px_rgba(79,138,42,0.7)]'
                      : 'bg-white ring-1 ring-line hover:shadow-[0_24px_50px_-32px_rgba(15,25,19,0.35)]'
                  }`}
                >
                  <div className="relative h-52 overflow-hidden rounded-[20px]">
                    <img
                      src={serviceImage(s.id, s.iconName)}
                      alt={s.title}
                      loading="lazy"
                      className="photo-mono w-full h-full object-cover group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-forest-deep">
                      {s.startingPrice}
                    </span>
                  </div>

                  <div className="mt-1 flex-1 flex flex-col p-4 pt-4">
                    <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${isActive ? 'text-forest/70' : 'text-leaf'}`}>
                      {s.tagline}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold">{s.title}</h3>
                    <p className={`mt-2 flex-1 text-[13.5px] leading-relaxed line-clamp-3 ${isActive ? 'text-forest-deep/80' : 'text-body'}`}>
                      {s.shortDesc}
                    </p>

                    <button
                      onClick={() => setSelected(s)}
                      className="mt-4 self-start inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest transition-colors cursor-pointer"
                      aria-label={`Learn more about ${s.title}`}
                    >
                      View details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} label={selected?.title}>
        {selected && (
          <div>
            <div className="relative h-52 sm:h-60 overflow-hidden rounded-t-3xl">
              <img src={serviceImage(selected.id, selected.iconName)} alt="" className="photo-mono w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-lime">{selected.tagline}</p>
                <h3 className="mt-1 text-2xl sm:text-3xl font-bold !text-white">{selected.title}</h3>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="inline-flex rounded-full bg-mist px-4 py-1.5 text-sm font-semibold text-forest">
                Starting at {selected.startingPrice}
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-body">{selected.fullDesc || selected.shortDesc}</p>
              <h4 className="mt-7 text-sm font-bold uppercase tracking-wider">What you get</h4>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {selected.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 rounded-2xl bg-mist p-3.5 text-[13px] text-ink">
                    <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-lime">
                      <Check className="w-3 h-3 text-forest-deep" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <PillButton variant="outline" icon={false} onClick={() => setSelected(null)}>
                  Close
                </PillButton>
                <PillButton
                  onClick={() => {
                    const name = selected.title;
                    setSelected(null);
                    onSelectServiceForAudit(name);
                  }}
                >
                  Book This Service
                </PillButton>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
