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
