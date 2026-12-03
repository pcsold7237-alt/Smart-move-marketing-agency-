"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Twitter,
  Youtube,
  Linkedin,
  Instagram,
  Facebook,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Adapted for this Vite app: next/image → <img>, next/link → <a>, items come in
// through props (the demo data stays as the default), brand colours replace the
// grey palette, social icons only render when a URL exists, and the arrows/dots
// hide when there is a single person.

export interface Testimonial {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  githubUrl?: string;
  twitterUrl?: string;
  youtubeUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

const demoTestimonials: Testimonial[] = [
  {
    name: "Michael Chen",
    title: "Senior Software Engineer, Cloud Infrastructure",
    description:
      "Working with this team completely changed our infrastructure game. The support and expertise were incredible. They delivered beyond our expectations and helped us scale to millions of users.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/f1/f1bf5c5716232cdbf63ebb8a9a82982cfec27f321b2ad8de52aa91156f70c3b7.jpg",
    githubUrl: "#",
    twitterUrl: "#",
    youtubeUrl: "#",
    linkedinUrl: "#",
  },
  {
    name: "Jessica Roberts",
    title: "Lead Data Scientist, InsightX",
    description:
      "The data analytics platform they built gave our team the confidence and tools needed for true data-driven decisions. Their dashboarding capabilities went above and beyond our expectations.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/59/59e866a812d7cee1c9bc3380f1aedd63239a9f84458ecf8e1b0d12676cf09bad.jpg",
    githubUrl: "#",
    twitterUrl: "#",
    youtubeUrl: "#",
    linkedinUrl: "#",
  },
  {
    name: "William Carter",
    title: "VP Product, NovaLabs",
    description:
      "NovaLabs helped our products find the perfect market fit. Their engineering team exceeded every delivery milestone and provided exceptional technical leadership.",
    imageUrl:
      "https://cdn.21st.dev/assets/mirror/7e/7ed8d0dc48aef7713e449fcd1159048d87f8eb7501aa8ad54a131be9a9f13659.jpg",
    githubUrl: "#",
    twitterUrl: "#",
    youtubeUrl: "#",
    linkedinUrl: "#",
  },
];

export interface TestimonialCarouselProps {
  className?: string;
  items?: Testimonial[];
  /** Optional extra content under the description (e.g. highlights). */
  renderExtra?: (item: Testimonial) => ReactNode;
  /** Extra classes for the desktop avatar image (e.g. to keep a logo clear of the overlapping card). */
  imageClassName?: string;
}

export function TestimonialCarousel({ className, items = demoTestimonials, renderExtra, imageClassName }: TestimonialCarouselProps) {
  const testimonials = items.length ? items : demoTestimonials;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () =>
    setCurrentIndex((index) => (index + 1) % testimonials.length);
  const handlePrevious = () =>
    setCurrentIndex(
      (index) => (index - 1 + testimonials.length) % testimonials.length
    );

  const currentTestimonial = testimonials[currentIndex] ?? testimonials[0];

  const socialIcons = [
    { icon: Linkedin, url: currentTestimonial.linkedinUrl, label: "LinkedIn" },
    { icon: Instagram, url: currentTestimonial.instagramUrl, label: "Instagram" },
    { icon: Facebook, url: currentTestimonial.facebookUrl, label: "Facebook" },
    { icon: Twitter, url: currentTestimonial.twitterUrl, label: "Twitter" },
    { icon: Youtube, url: currentTestimonial.youtubeUrl, label: "YouTube" },
    { icon: Github, url: currentTestimonial.githubUrl, label: "GitHub" },
  ].filter((s) => s.url);

  const socials = (
    <>
      {socialIcons.map(({ icon: IconComponent, url, label }) => (
        <a
          key={label}
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          className='w-12 h-12 bg-forest rounded-full flex items-center justify-center transition-all hover:bg-forest-deep hover:scale-105 cursor-pointer'
          aria-label={`${currentTestimonial.name} on ${label}`}
        >
          <IconComponent className='w-5 h-5 text-lime' />
        </a>
      ))}
    </>
  );

  return (
    <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>
      {/* Desktop layout */}
      <div className='hidden md:flex relative items-center'>
        {/* Avatar */}
        <div className='w-[470px] h-[470px] rounded-3xl overflow-hidden bg-mist ring-1 ring-line flex-shrink-0'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentTestimonial.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className='w-full h-full'
            >
              <img
                src={currentTestimonial.imageUrl}
                alt={currentTestimonial.name}
                width={470}
                height={470}
                className={cn('w-full h-full object-cover', imageClassName)}
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Card */}
        <div className='bg-white rounded-3xl shadow-2xl p-8 ml-[-80px] z-10 max-w-xl flex-1'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentTestimonial.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <div className='mb-6'>
                <h2 className='text-2xl font-bold text-ink mb-2'>
                  {currentTestimonial.name}
                </h2>

                <p className='text-sm font-semibold text-leaf'>
                  {currentTestimonial.title}
                </p>
              </div>

              <p className='text-ink/80 text-base leading-relaxed mb-6'>
                {currentTestimonial.description}
              </p>

              {renderExtra?.(currentTestimonial)}

              <div className='flex space-x-4 mt-8'>{socials}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile layout */}
      <div className='md:hidden max-w-sm mx-auto text-center bg-transparent'>
        {/* Avatar */}
        <div className='w-full aspect-square bg-mist ring-1 ring-line rounded-3xl overflow-hidden mb-6'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentTestimonial.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className='w-full h-full'
            >
              <img
                src={currentTestimonial.imageUrl}
                alt={currentTestimonial.name}
                width={400}
                height={400}
                className='w-full h-full object-cover'
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Card content */}
        <div className='px-4'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentTestimonial.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <h2 className='text-xl font-bold text-ink mb-2'>
                {currentTestimonial.name}
              </h2>

              <p className='text-sm font-semibold text-leaf mb-4'>
                {currentTestimonial.title}
              </p>

              <p className='text-ink/80 text-sm leading-relaxed mb-6'>
                {currentTestimonial.description}
              </p>

              <div className='flex justify-center space-x-4'>{socials}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom navigation (only when there is more than one person) */}
      {testimonials.length > 1 && (
        <div className='flex justify-center items-center gap-6 mt-8'>
          <button
            onClick={handlePrevious}
            aria-label='Previous'
            className='w-12 h-12 rounded-full bg-white border border-line shadow-md flex items-center justify-center hover:bg-mist transition-colors cursor-pointer'
          >
            <ChevronLeft className='w-6 h-6 text-ink' />
          </button>

          <div className='flex gap-2'>
            {testimonials.map((_, testimonialIndex) => (
              <button
                key={testimonialIndex}
                onClick={() => setCurrentIndex(testimonialIndex)}
                className={cn(
                  "w-3 h-3 rounded-full transition-colors cursor-pointer",
                  testimonialIndex === currentIndex ? "bg-forest" : "bg-line"
                )}
                aria-label={`Go to ${testimonialIndex + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label='Next'
            className='w-12 h-12 rounded-full bg-white border border-line shadow-md flex items-center justify-center hover:bg-mist transition-colors cursor-pointer'
          >
            <ChevronRight className='w-6 h-6 text-ink' />
          </button>
        </div>
      )}
    </div>
  );
}

export default TestimonialCarousel;
