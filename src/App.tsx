/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Marquee, Modal } from './components/ui';
import { ScrollProgressBar, CookieBanner } from './components/GlobalEnhancements';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteSettings, ServiceItem, CaseStudy, Testimonial, TeamMember, PricingPackage, BlogPost, TrustedCompany, FAQItem } from './types';
import { initialSiteSettings, initialServices, initialCaseStudies, initialTestimonials, initialTeam, initialPricing, initialBlogPosts, initialTrustedCompanies, initialFaqs } from './data/initialData';

const Services = lazy(() => import('./components/Services').then((m) => ({ default: m.Services })));
const Portfolio = lazy(() => import('./components/Portfolio').then((m) => ({ default: m.Portfolio })));
const ProcessTimeline = lazy(() => import('./components/ProcessTimeline').then((m) => ({ default: m.ProcessTimeline })));
const Testimonials = lazy(() => import('./components/Testimonials').then((m) => ({ default: m.Testimonials })));
const Team = lazy(() => import('./components/Team').then((m) => ({ default: m.Team })));
const Pricing = lazy(() => import('./components/Pricing').then((m) => ({ default: m.Pricing })));
const Faqs = lazy(() => import('./components/Faqs').then((m) => ({ default: m.Faqs })));
const Blog = lazy(() => import('./components/Blog').then((m) => ({ default: m.Blog })));
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.Contact })));
const AiStrategistChat = lazy(() => import('./components/AiStrategistChat').then((m) => ({ default: m.AiStrategistChat })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));

const capabilityTicker = [
  'Digital Marketing',
  'Graphics Design',
  'Web Design & Development',
  '360° Marketing Solutions',
  'Logo & Branding',
  'Performance Paid Ads',
];

const SectionFallback = () => <div className="h-40" aria-hidden="true" />;

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(initialCaseStudies);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [pricing, setPricing] = useState<PricingPackage[]>(initialPricing);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [, setTrustedCompanies] = useState<TrustedCompany[]>(initialTrustedCompanies);
  const [faqs, setFaqs] = useState<FAQItem[]>(initialFaqs);

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [prefilledPackage, setPrefilledPackage] = useState<string | undefined>(undefined);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  let isAdminLoggedIn = false;
  try {
    isAdminLoggedIn = !!localStorage.getItem('smartmove_admin_token');
  } catch {
    /* storage unavailable */
  }

  useEffect(() => {
    fetchSiteData();
    logVisitor();

    // /admin, #admin or ?admin=true opens the CMS
    const params = new URLSearchParams(window.location.search);
    if (window.location.hash === '#admin' || window.location.pathname === '/admin' || params.get('admin') === 'true') {
      setIsAdminOpen(true);
    }
  }, []);

  const fetchSiteData = async () => {
    try {
      const res = await fetch('/api/site-settings');
      if (res.ok) {
        const data = await res.json();
        if (data.settings) setSettings(data.settings);
        if (data.services) setServices(data.services);
        if (data.caseStudies) setCaseStudies(data.caseStudies);
        if (data.testimonials) setTestimonials(data.testimonials);
        if (data.team) setTeam(data.team);
        if (data.pricing) setPricing(data.pricing);
        if (data.trustedCompanies) setTrustedCompanies(data.trustedCompanies);
        if (data.faqs) setFaqs(data.faqs);
      }
      const blogRes = await fetch('/api/blog');
      if (blogRes.ok) {
        const blogData = await blogRes.json();
        if (blogData.blogPosts) setBlogPosts(blogData.blogPosts);
      }
    } catch (e) {
      console.warn('Using client fallback data:', e);
    }
  };

  const logVisitor = async () => {
    try {
      await fetch('/api/analytics/log-visitor', { method: 'POST' });
    } catch {
      /* ignore transient logging errors */
    }
  };

  const scrollToContact = useCallback((pkg?: string) => {
    if (typeof pkg === 'string' && pkg) setPrefilledPackage(pkg);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Hooks are declared unconditionally at the top level (see git history: conditional
  // useCallback inside JSX previously crashed the app with React error #310).
  const openAdmin = useCallback(() => setIsAdminOpen(true), []);
  const closeAdmin = useCallback(() => setIsAdminOpen(false), []);
  const openVideoModal = useCallback((url: string) => setActiveVideoUrl(url), []);
  const closeVideoModal = useCallback(() => setActiveVideoUrl(null), []);
  const openAudit = useCallback(() => scrollToContact(), [scrollToContact]);
  const noop = useCallback(() => {}, []);
  const onSelectServiceForAudit = useCallback((title: string) => scrollToContact(`Service: ${title}`), [scrollToContact]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-body">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-lime"
        >
          Skip to content
        </a>
        <ScrollProgressBar />
        <CookieBanner />

        <Navbar settings={settings} onOpenAdmin={openAdmin} isAdminLoggedIn={isAdminLoggedIn} onOpenAudit={scrollToContact} />

        <main id="main">
          <Hero settings={settings} onOpenAudit={openAudit} onOpenVideoModal={openVideoModal} reviewCount={testimonials.length} />
          <Marquee items={services.map((s) => s.title)} />
          <About settings={settings} onOpenAudit={openAudit} servicesCount={services.length} />

          <Suspense fallback={<SectionFallback />}>
            <Services services={services} onSelectServiceForAudit={onSelectServiceForAudit} heading={settings.servicesHeading} />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <ProcessTimeline onOpenAudit={openAudit} />
          </Suspense>

          <Marquee items={capabilityTicker} reverse />

          <Suspense fallback={<SectionFallback />}>
            <Portfolio
              caseStudies={caseStudies}
              testimonials={testimonials}
              onOpenVideoModal={openVideoModal}
              onOpenAudit={openAudit}
              heading={settings.portfolioHeading}
              settings={settings}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Testimonials testimonials={testimonials} onOpenVideoModal={openVideoModal} heading={settings.testimonialsHeading} />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Team team={team} heading={settings.teamHeading} settings={settings} />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Pricing packages={pricing} onSelectPackage={scrollToContact} heading={settings.pricingHeading} />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Faqs faqs={faqs} heading={settings.faqHeading} onOpenAudit={openAudit} />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Blog posts={blogPosts} heading={settings.blogHeading} />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <Contact
              prefilledPackage={prefilledPackage}
              onLeadSubmitted={noop}
              settings={settings}
              packages={pricing}
              contactPhone={settings.contactPhone}
            />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <AiStrategistChat onOpenAudit={openAudit} contactPhone={settings.contactPhone} />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Footer settings={settings} services={services} onOpenAdmin={openAdmin} onOpenAudit={openAudit} />
        </Suspense>

        {isAdminOpen && (
          <ErrorBoundary label="Admin CMS" compact>
            <Suspense
              fallback={
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/90 text-lime">Loading…</div>
              }
            >
              <AdminDashboard onClose={closeAdmin} onRefreshSiteData={fetchSiteData} />
            </Suspense>
          </ErrorBoundary>
        )}

        <Modal open={!!activeVideoUrl} onClose={closeVideoModal} maxWidth="max-w-4xl" label="Case study video">
          {activeVideoUrl && (
            <div className="aspect-video w-full overflow-hidden rounded-3xl bg-black">
              <iframe
                src={activeVideoUrl}
                title="Smart Move case study video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </Modal>
      </div>
    </MotionConfig>
  );
}
