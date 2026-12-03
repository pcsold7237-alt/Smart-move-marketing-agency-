import React, { useState } from 'react';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { BlogPost } from '../types';
import { Eyebrow, Modal, PillButton, Reveal } from './ui';

interface BlogProps {
  posts: BlogPost[];
  heading?: string;
}

const FALLBACK_BLOG_IMAGE =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80';

const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  if (e.currentTarget.src !== FALLBACK_BLOG_IMAGE) e.currentTarget.src = FALLBACK_BLOG_IMAGE;
};

export const Blog: React.FC<BlogProps> = ({ posts, heading }) => {
  const published = posts.filter((p) => p.published !== false);
  const categories = ['All', ...Array.from(new Set(published.map((p) => p.category).filter(Boolean)))];
  const [active, setActive] = useState('All');
  const [reading, setReading] = useState<BlogPost | null>(null);

  const shown = active === 'All' ? published : published.filter((p) => p.category === active);
  if (published.length === 0) return null;

  return (
    <section id="blog" className="relative bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-xl">
            <Eyebrow>Our Blog</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
              {heading || 'Latest Growth Insights & Strategies'}
            </h2>
          </Reveal>
          {categories.length > 2 && (
            <Reveal className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  aria-pressed={active === c}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    active === c ? 'bg-forest text-lime' : 'bg-mist ring-1 ring-line text-body hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
            </Reveal>
          )}
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 0.08} className="h-full">
              <article className="group h-full flex flex-col rounded-[26px] bg-mist ring-1 ring-line p-3 transition-shadow duration-500 hover:shadow-[0_24px_50px_-32px_rgba(15,25,19,0.35)]">
                <button
                  onClick={() => setReading(post)}
                  className="relative block h-56 overflow-hidden rounded-[20px] cursor-pointer"
                  aria-label={`Read: ${post.title}`}
                >
                  <img
                    src={post.image || FALLBACK_BLOG_IMAGE}
                    alt=""
                    loading="lazy"
                    onError={onImgError}
                    className="photo-mono w-full h-full object-cover group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-forest-deep">
                    {post.category}
                  </span>
                </button>
                <div className="flex-1 flex flex-col p-4 pt-5">
                  <div className="flex items-center gap-4 text-[12px] text-body">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-forest" />{post.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-forest" />{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-semibold leading-snug line-clamp-2">{post.title}</h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-body line-clamp-3">{post.excerpt}</p>
                  <button
                    onClick={() => setReading(post)}
                    className="mt-5 inline-flex items-center gap-2 self-start text-[13px] font-semibold text-forest cursor-pointer"
                  >
                    Read Article
                    <span className="grid place-items-center w-8 h-8 rounded-full bg-lime text-forest-deep transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={!!reading} onClose={() => setReading(null)} maxWidth="max-w-3xl" label={reading?.title}>
        {reading && (
          <article>
            <div className="relative h-60 sm:h-72 overflow-hidden rounded-t-3xl">
              <img src={reading.image || FALLBACK_BLOG_IMAGE} alt="" onError={onImgError} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 to-transparent" />
              <span className="absolute bottom-5 left-6 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-forest-deep">
                {reading.category}
              </span>
            </div>
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-4 text-[12px] text-body">
                <span>{reading.date}</span>
                <span>{reading.readTime}</span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-snug">{reading.title}</h2>
              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-mist p-3">
                <img
                  src={reading.author?.avatar || '/cf25f7b8-0d91-4ab0-b025-9920ebc651f3.jpg'}
                  alt=""
                  className="w-10 h-10 rounded-xl object-cover bg-white"
                />
                <div>
                  <div className="text-sm font-semibold text-ink">{reading.author?.name || 'Smart Move Team'}</div>
                  <div className="text-[12px] text-forest">{reading.author?.role || 'Growth Strategist'}</div>
                </div>
              </div>
              <div className="mt-8 whitespace-pre-line text-[15px] leading-[1.8] text-ink/85">{reading.content}</div>
              <div className="mt-10 pt-6 border-t border-line flex justify-end">
                <PillButton variant="outline" icon={false} onClick={() => setReading(null)}>
                  Close Article
                </PillButton>
              </div>
            </div>
          </article>
        )}
      </Modal>
    </section>
  );
};
