// Per-client presentation details for testimonials, keyed by testimonial id.
// Screenshots in /public were verified against their real review content on 2026-08-20.
// 8.jpeg is a placeholder card for Nexus AI until the client sends a real screenshot.

interface ReviewMeta {
  screenshot: string;
  hook: string;
  tag: string;
}

const meta: Record<string, ReviewMeta> = {
  'test-future-tour': {
    screenshot: '/1.jpeg',
    tag: 'Lead Gen & Social Management',
    hook: 'Consistent social media management & page optimization generating a large volume of qualified travel leads.',
  },
  'test-haga-bagel': {
    screenshot: '/3.jpeg',
    tag: 'Content & Paid Social',
    hook: 'A complete transformation of social presence with high-quality content and Facebook ad campaigns.',
  },
  'test-ecomascendx': {
    screenshot: '/4.jpeg',
    tag: 'Meta Ads & Audience Growth',
    hook: 'Audience targeting and ad optimization that brought quality inquiries and expanded the client base.',
  },
  'test-easygo': {
    screenshot: '/5.jpeg',
    tag: 'Meta Ads & Quality Leads',
    hook: 'High-quality travel lead generation with optimized ad targeting that consistently converts.',
  },
  'test-sikis-salon': {
    screenshot: '/6.jpeg',
    tag: 'Aesthetics & Instagram Brand',
    hook: 'A transformed Instagram presence with creative posts and a noticeable surge in client inquiries.',
  },
  'test-dr-aniqa': {
    screenshot: '/7.jpeg',
    tag: 'Medical Personal Brand',
    hook: 'Professional Instagram management with consistent posting and a highly attractive visual style.',
  },
  'test-nexus-ai': {
    screenshot: '/8.jpeg',
    tag: 'Conversion Optimization',
    hook: 'High-impact campaigns that scaled brand authority and improved user acquisition.',
  },
};

export const reviewMeta = (id: string): ReviewMeta =>
  meta[id] || { screenshot: '', tag: 'Growth Marketing', hook: '' };
