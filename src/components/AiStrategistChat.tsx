import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';

interface AiChatProps {
  onOpenAudit: () => void;
  contactPhone?: string;
}

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const suggestedPrompts = [
  'How do I scale Meta ads profitably?',
  "What is Smart Move's average ROAS?",
  'How do I improve landing page CVR?',
  'Which plan fits a $20k ad spend?',
];

export const AiStrategistChat: React.FC<AiChatProps> = ({ onOpenAudit, contactPhone = '+92 320 2479323' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: "👋 Hi! I'm AURA, Smart Move's AI growth strategist. Ask me anything about Meta ads, video hooks, web conversion, or our services.",
      timestamp: now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 300);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const handleSend = async (preset?: string) => {
    const query = (preset || input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { id: `msg-${Date.now()}`, sender: 'user', text: query, timestamp: now() }]);
    if (!preset) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, history: messages.slice(-6) }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text:
            data.text ||
            data.fallbackText ||
            "I'd love to analyze your marketing strategy! Book a free 1-on-1 growth audit with our team.",
          timestamp: now(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: "I'm a little busy right now. You can claim your free growth audit directly using the contact form!",
          timestamp: now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const wa = contactPhone.replace(/[^\d]/g, '');

  return (
    <>
      {/* Floating launchers */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-40 flex flex-col items-end gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35 }}
          >
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with us on WhatsApp: ${contactPhone}`}
              title={`WhatsApp: ${contactPhone}`}
              className="grid place-items-center w-[52px] h-[52px] rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,0.8)] transition-transform hover:scale-110"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
            </a>
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open AI growth strategist chat"
              className="group inline-flex items-center gap-2.5 rounded-full bg-forest pl-2 pr-5 py-2 text-[13px] font-semibold text-white shadow-[0_16px_36px_-12px_rgba(23,49,31,0.7)] transition-all hover:bg-forest-deep hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="relative grid place-items-center w-9 h-9 rounded-full bg-lime text-forest-deep">
                <Bot className="w-5 h-5 transition-transform group-hover:rotate-12" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-white ring-2 ring-forest" />
              </span>
              <span className="hidden sm:inline">Ask AI Strategist</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="AURA AI strategist chat"
            className="fixed z-50 inset-x-3 bottom-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px] h-[min(580px,calc(100dvh-24px))] flex flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_30px_80px_-24px_rgba(15,25,19,0.55)] ring-1 ring-line"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between bg-sage border-b border-sage-deep px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-lime text-forest-deep">
                  <Bot className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-[15px] font-semibold text-ink">AURA · AI Strategist</div>
                  <div className="flex items-center gap-1.5 text-[11px] text-leaf">
                    <span className="w-1.5 h-1.5 rounded-full bg-leaf animate-pulse" /> Online now
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="grid place-items-center w-9 h-9 rounded-full text-body hover:bg-white hover:text-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-mist p-4 space-y-3" aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[84%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-forest text-white rounded-br-md'
                        : 'bg-white text-ink rounded-bl-md shadow-[0_1px_0_rgba(15,25,19,0.05)]'
                    }`}
                  >
                    {m.text}
                    <div className={`mt-1 text-[10px] ${m.sender === 'user' ? 'text-white/60' : 'text-body'} text-right`}>
                      {m.timestamp}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-[13px] text-forest">
                  <Loader2 className="w-4 h-4 animate-spin" /> AURA is thinking…
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-line bg-white px-3 py-2.5">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  className="shrink-0 inline-flex items-center gap-1 rounded-full bg-mist px-3 py-1.5 text-[12px] text-body hover:bg-lime hover:text-forest-deep transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" /> {p}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-line bg-white px-4 py-2.5">
              <span className="text-[12px] text-body">Prefer a human strategist?</span>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenAudit();
                }}
                className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1.5 text-[12px] font-semibold text-forest-deep cursor-pointer"
              >
                Book audit <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 border-t border-line bg-white p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Meta ads, CVR, or pricing…"
                aria-label="Message"
                className="min-w-0 flex-1 rounded-full bg-mist px-4 py-2.5 text-[13.5px] text-ink outline-none focus:ring-2 focus:ring-lime/60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="grid place-items-center w-10 h-10 shrink-0 rounded-full bg-forest text-lime disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
