import React from 'react';
import { Linkedin, Twitter, Instagram, Facebook, Check } from 'lucide-react';
import { TeamMember, SiteSettings } from '../types';
import { Eyebrow, Reveal, Sparkle } from './ui';

interface TeamProps {
  team: TeamMember[];
  heading?: string;
  settings?: SiteSettings;
}

const socialLinks = (m: TeamMember) =>
  [
    { href: m.socials?.linkedin, Icon: Linkedin, label: 'LinkedIn' },
    { href: m.socials?.instagram, Icon: Instagram, label: 'Instagram' },
    // The "twitter" field is sometimes used for a Facebook URL — show the right icon.
    m.socials?.twitter?.includes('facebook.com')
      ? { href: m.socials.twitter, Icon: Facebook, label: 'Facebook' }
      : { href: m.socials?.twitter, Icon: Twitter, label: 'Twitter / X' },
  ].filter((s) => s.href);

const Socials: React.FC<{ member: TeamMember }> = ({ member }) => (
  <div className="flex gap-2">
    {socialLinks(member).map(({ href, Icon, label }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${member.name} on ${label}`}
        className="grid place-items-center w-10 h-10 rounded-full bg-forest text-lime transition-transform hover:-translate-y-0.5 hover:bg-forest-deep"
      >
        <Icon className="w-4 h-4" />
      </a>
    ))}
  </div>
);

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

  return (
    <section id="team" className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {members.length === 1 ? (
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5" y={40}>
              <div className="relative mx-auto max-w-[420px]">
                <div className="absolute -inset-3 rounded-[34px] border border-dashed border-forest/20" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
                  <img
                    src={members[0].image}
                    alt={members[0].name}
                    loading="lazy"
                    className="w-full h-full object-contain p-8"
                  />
                </div>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-lime px-5 py-2.5 text-[13px] font-semibold text-forest-deep shadow-lg">
                  {members[0].specialization}
                </div>
                <Sparkle className="absolute -top-4 -right-3 w-10 h-10 text-lime animate-twinkle" />
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Our Team</Eyebrow>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
                  {heading || 'Meet The Minds Behind Your Growth'}
                </h2>
              </Reveal>
              <Reveal delay={0.1} className="mt-8">
                <h3 className="text-2xl font-bold">{members[0].name}</h3>
                <p className="mt-1 text-sm font-semibold text-forest">{members[0].role}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-body">{members[0].bio}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <ul className="mt-6 space-y-3">
                  {[
                    'Scaled eCommerce & SaaS brands through paid social & Google Ads',
                    'Architect of high-converting landing funnels & CRO optimization',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3 text-[14px] text-ink">
                      <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-lime">
                        <Check className="w-3 h-3 text-forest-deep" strokeWidth={3} />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.2} className="mt-8">
                <Socials member={members[0]} />
              </Reveal>
            </div>
          </div>
        ) : (
          <>
            <Reveal className="text-center max-w-2xl mx-auto">
              <Eyebrow>Our Team</Eyebrow>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15]">
                {heading || 'Meet The Minds Behind Your Growth'}
              </h2>
            </Reveal>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map((m, i) => (
                <Reveal key={m.id} delay={(i % 3) * 0.08}>
                  <article className="group rounded-[26px] bg-mist p-3">
                    <div className="aspect-[4/4.2] overflow-hidden rounded-[20px] bg-white">
                      <img src={m.image} alt={m.name} loading="lazy" className="photo-mono w-full h-full object-cover group-hover:scale-105" />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold">{m.name}</h3>
                      <p className="text-[13px] font-medium text-forest">{m.role}</p>
                      <p className="mt-3 text-[13px] leading-relaxed text-body line-clamp-3">{m.bio}</p>
                      <div className="mt-4"><Socials member={m} /></div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
