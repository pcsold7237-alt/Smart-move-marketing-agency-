// Stock photography (Unsplash, free licence) used for decorative imagery.
// Rendered in monochrome via the `.photo-mono` class to match the brand look.
const u = (id: string, w = 900, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`;

export const media = {
  heroMain: u('1600880292203-757bb62b4baf', 700, 820),
  heroTop: u('1551434678-e076c223a692', 600, 460),
  heroBottom: u('1521737604893-d14cc237f11d', 600, 460),
  aboutTop: u('1552664730-d307ca884978', 800, 520),
  aboutBottom: u('1522071820081-009f0129c71c', 900, 520),
  teamBackdrop: u('1517245386807-bb43f82c33c4', 1200, 700),
};

// One photo per service id; anything unmapped falls back by icon name, then a generic shot.
const serviceById: Record<string, string> = {
  'social-media-management': u('1563986768609-322da13575f3', 700, 480),
  'paid-ads': u('1460925895917-afdab827c52f', 700, 480),
  'web-development': u('1499750310107-5fef28a66643', 700, 480),
  'branding': u('1626785774573-4b799315345d', 700, 480),
  'video-editing': u('1574717024653-61fd2cf4d44d', 700, 480),
  'seo': u('1504868584819-f8e8b4b6d7e3', 700, 480),
  'funnel-optimization': u('1559136555-9303baea8ebd', 700, 480),
};

const serviceByIcon: Record<string, string> = {
  Share2: serviceById['social-media-management'],
  Target: serviceById['paid-ads'],
  Code2: serviceById['web-development'],
  Palette: serviceById['branding'],
  Video: serviceById['video-editing'],
  Search: serviceById['seo'],
  Zap: serviceById['funnel-optimization'],
};

export const serviceImage = (id: string, iconName?: string) =>
  serviceById[id] || (iconName && serviceByIcon[iconName]) || u('1556761175-5973dc0f32e7', 700, 480);

// 16:9 frames for the curved showcase band (full colour).
export const showcaseImages = [
  { id: '1600880292203-757bb62b4baf', alt: 'Team celebrating a campaign win' },
  { id: '1460925895917-afdab827c52f', alt: 'Ad performance dashboard on a laptop' },
  { id: '1552664730-d307ca884978', alt: 'Strategy session with sticky notes' },
  { id: '1563986768609-322da13575f3', alt: 'Managing social media on phone and laptop' },
  { id: '1626785774573-4b799315345d', alt: 'Design tools for brand identity work' },
  { id: '1574717024653-61fd2cf4d44d', alt: 'Video editing timeline' },
  { id: '1522071820081-009f0129c71c', alt: 'Creative team working together' },
  { id: '1504868584819-f8e8b4b6d7e3', alt: 'Analytics and SEO reports' },
  { id: '1559136555-9303baea8ebd', alt: 'Marketing strategy planning' },
  { id: '1551434678-e076c223a692', alt: 'Media buyers reviewing results' },
].map(({ id, alt }) => ({ src: u(id, 960, 540), alt }));
