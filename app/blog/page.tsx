import type { Metadata } from 'next';
import { pageMeta } from '../../components/seo';
import Link from 'next/link';
import { NAP, POSTS } from '../../components/content';
import { DESK_NOTEBOOK, serviceImage } from '../../components/unsplash';
import { PhoneIcon, ArrowRightIcon } from '../../components/Icons';
import { PageHero } from '../../components/PageHero';
import { heroPrimaryBtn, heroGhostBtn } from '../../components/buttons';
import { CtaBand } from '../../components/CtaBand';
import { TopicGrid, type TopicCard } from '../../components/pages/blog/TopicGrid';
import { TopicTicker } from '../../components/pages/blog/TopicTicker';

// Target keywords (profile.ts targetKeywords['/blog']): "hypnotherapy blog los angeles".
export const metadata: Metadata = pageMeta({
  title: 'Insights',
  description: 'Explore Pasadena Hypnosis articles on quitting smoking and depression, with practical questions to ask before booking a session.',
  path: '/blog',
});

const PLANNED_TOPICS: { title: string; slug?: string; related?: { label: string; href: string } }[] = [
  {
    title: 'Living with stress and anxiety: getting your mind in order',
    slug: 'stress-and-anxiety',
    related: { label: 'Stress and Anxiety', href: '/services/stress-and-anxiety' },
  },
  {
    title: 'Hypnotherapy for IBS and fibromyalgia: working toward relief',
    slug: 'ibs',
    related: { label: 'IBS & Fibromyalgia', href: '/services/ibs' },
  },
  {
    title: 'What chronic pain patients wish their doctor understood about the "pain alarm"',
    slug: 'chronic-pain',
    related: { label: 'Chronic and Acute Pain', href: '/services/chronic-pain' },
  },
  {
    title: 'Grief after loss: when it doesn’t get better on its own',
    slug: 'grief-and-loss',
    related: { label: 'Grief & Loss', href: '/services/grief-and-loss' },
  },
  {
    title: 'How much does hypnotherapy cost?',
    slug: 'discovery-call',
    related: { label: 'Pricing', href: '/pricing' },
  },
  {
    title: 'What makes clinical hypnotherapy different from stage hypnosis',
    slug: 'hypnotherapy-sessions',
    related: { label: 'All services', href: '/services' },
  },
];

export default function BlogIndexPage() {
  const published: TopicCard[] = POSTS.map((p) => {
    const img = serviceImage(p.service);
    return { title: p.title, href: `/blog/${p.slug}`, excerpt: p.paras[0], img: { src: img.src, alt: img.alt } };
  });
  const planned: TopicCard[] = PLANNED_TOPICS.map((t) => {
    const img = t.slug ? serviceImage(t.slug) : null;
    return { title: t.title, related: t.related, img: img ? { src: img.src, alt: img.alt } : null };
  });
  const cards = [...published, ...planned];

  // The ticker's display row names only the subjects that point at a
  // specific service page ("Pricing" and "All services" read oddly as
  // display words); the second row carries every planned title.
  const tickerLabels = PLANNED_TOPICS.flatMap((t) =>
    t.related && t.related.href.startsWith('/services/') ? [t.related.label] : [],
  );
  const tickerTitles = PLANNED_TOPICS.map((t) => t.title);

  return (
    <div>
      <PageHero
        eyebrow="Insights"
        title="Hypnotherapy insights"
        image={DESK_NOTEBOOK}
        scene="ribbon"
        intro="mask"
        lede={
          <p>
            Read about quitting smoking and living with depression. For upcoming topics, explore the related services below.
          </p>
        }
      >
        <Link href="/faq" className={heroPrimaryBtn}>
          Read the FAQ
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <a href={NAP.phoneHref} className={heroGhostBtn}>
          <PhoneIcon className="h-4 w-4" />
          {NAP.phone}
        </a>
      </PageHero>

      <TopicGrid topics={cards} />

      <TopicTicker labels={tickerLabels} titles={tickerTitles} />

      <CtaBand
        title="Have a question now?"
        body="You do not have to wait for an article. The discovery call is free and Jason will answer it directly."
        secondary={{ href: '/faq', label: 'View FAQ' }}
      />
    </div>
  );
}
