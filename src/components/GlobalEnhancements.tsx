import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Cookie } from 'lucide-react';

/** Thin lime reading-progress line pinned to the very top of the viewport. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[55] h-[3px] origin-left bg-lime"
      style={{ scaleX }}
    />
  );
}

const COOKIE_KEY = 'smartmove_cookie_accepted';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) {
        const t = setTimeout(() => setVisible(true), 1800);
        return () => clearTimeout(t);
      }
    } catch {
      /* storage unavailable — skip the banner */
    }
  }, []);

  const choose = (value: 'true' | 'essential') => {
    try {
      localStorage.setItem(COOKIE_KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-40 rounded-3xl bg-white p-5 shadow-[0_24px_60px_-20px_rgba(15,25,19,0.45)] ring-1 ring-line"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-start gap-3">
            <span className="grid place-items-center w-10 h-10 shrink-0 rounded-full bg-lime text-forest-deep">
              <Cookie className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-[15px] font-semibold">We value your privacy</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-body">
                We use essential cookies and anonymized analytics to improve your experience.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => choose('true')}
                  className="rounded-full bg-forest px-4 py-2 text-[13px] font-semibold text-lime hover:bg-forest-deep transition-colors cursor-pointer"
                >
                  Accept all
                </button>
                <button
                  onClick={() => choose('essential')}
                  className="rounded-full px-4 py-2 text-[13px] font-semibold text-body hover:text-ink hover:bg-mist transition-colors cursor-pointer"
                >
                  Essential only
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Floating WhatsApp shortcut, bottom-right. */
export function WhatsAppButton({ phone = '+92 320 2479323' }: { phone?: string }) {
  const wa = phone.replace(/[^\d]/g, '');
  return (
    <motion.a
      href={`https://wa.me/${wa}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp: ${phone}`}
      title={`WhatsApp: ${phone}`}
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.8)] transition-transform hover:scale-110"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
    </motion.a>
  );
}
