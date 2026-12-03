import React from 'react';
import { Check } from 'lucide-react';
import { TeamMember, SiteSettings } from '../types';
import { Eyebrow, Reveal } from './ui';
import { TestimonialCarousel, type Testimonial } from '@/components/ui/profile-card-testimonial-carousel';

interface TeamProps {
  team: TeamMember[];
  heading?: string;
  settings?: SiteSettings;
}

// Highlights shown under the founder's bio (from the original team section copy).
const founderHighlights = [
  'Scaled eCommerce & SaaS brands through paid social & Google Ads',
  'Architect of high-converting landing funnels & CRO optimization',
];

export const Team: React.FC<TeamProps> = ({ team = [], heading, settings }) => {
  const brandName = settings?.logoText || 'Smart Move Marketing Agency';
  const members: TeamMember[] =
    team.length > 0
      ? team
      : [
          {
            id: 'team-muniba',
            name: 'Muniba Inam',
            role: 'Lead Growth Engineer & Founder',
            image: '/cf25f7b8-0d91-4ab0-b025-9920ebc651f3.jpg',
            bio: `Visionary Growth Strategist and Lead Engineer at ${brandName}. Specialist in 360° performance marketing, high-converting funnel architecture, brand scaling, and data-driven revenue optimization.`,
            specialization: '360° Digital Growth Engine',
            socials: {},
          },
        ];

  // The CMS "twitter" field is sometimes a Facebook URL — route it to the right icon.
  const items: Testimonial[] = members.map((m) => {
    const tw = m.socials?.twitter;
    const isFacebook = !!tw && tw.includes('facebook.com');
    return {
      name: m.name,
      title: [m.role, m.specialization].filter(Boolean).join(' · '),
      description: m.bio,
      imageUrl: m.image,
      linkedinUrl: m.socials?.linkedin,
      instagramUrl: m.socials?.instagram,
      facebookUrl: isFacebook ? tw : undefined,
      twitterUrl: isFacebook ? undefined : tw,
    };
  });

  return (
    <section id="team" className="section-full relative bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="site-container">
        <Reveal className="text-center max-w-2xl mx-auto">
          <Eyebrow>Our Team</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
            {heading || 'Meet The Minds Behind Your Growth'}
          </h2>
        </Reveal>

        <Reveal className="mt-12 sm:mt-14" y={40}>
          <TestimonialCarousel
            items={items}
            // The founder image is the brand logo: keep it whole and clear of the card that overlaps its right edge.
            imageClassName="!object-contain bg-white py-12 pl-10 pr-[110px]"
            renderExtra={(item) =>
              item.name === members[0]?.name ? (
                <ul className="space-y-2.5">
                  {founderHighlights.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-[14px] text-ink">
                      <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-lime">
                        <Check className="w-3 h-3 text-forest-deep" strokeWidth={3} />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              ) : null
            }
          />
        </Reveal>
      </div>
    </section>
  );
};
