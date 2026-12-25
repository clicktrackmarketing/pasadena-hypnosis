import type { Metadata } from 'next';
import { pageMeta } from '../../../components/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICE_AREAS, NAP } from '../../../components/content';
import { FOOTHILL_RANGE } from '../../../components/unsplash';
import { OFFICE_INTERIOR, OFFICE_INTERIOR_ALT } from '../../../components/assets';
import { ArrowRightIcon, PhoneIcon } from '../../../components/Icons';
import { PageHero } from '../../../components/PageHero';
import { heroPrimaryBtn, heroGhostBtn } from '../../../components/buttons';
import { CtaBand } from '../../../components/CtaBand';
import { Magnetic } from '../../../components/Motion';
import { RollText } from '../../../components/MotionFx';
import { areaSlug, areaCity, findArea } from '../../../components/pages/service-areas/areas';
import { AreaServices, VisitBand, AlsoServing } from '../../../components/pages/service-areas/AreaSections';

/*
 * Programmatic template. The Call 2 brief confirms these 5 cities as real
 * targets (§3). Glendale and Pasadena have distinct introductions. All
 * cities share one South Pasadena office, practitioner and service catalog.
 *
 * REDESIGNED 2026-09-28. The hero's particle figure is a terrain — the San
 * Gabriel foothills that sit behind every one of the five cities — over the
 * foothill photograph, whose alt text names no place. The city's own frame
 * (areaImage) moved down the page into a ZoomFrame, where it is seen at full
 * strength instead of dimmed behind a scrim. South Pasadena keeps the
 * practice's own office in its hero, because the office genuinely is there.
 */
type Params = { slug: string };

const localCopy: Partial<Record<string, {
  description: string;
  heading: string;
  intro: React.ReactNode;
  online: { k: string; v: string };
  cta: string;
  body: React.ReactNode;
}>> = {
  glendale: {
    description: 'Explore hypnotherapy for Glendale residents with Jason Meissner. Meet online or visit his South Pasadena office. Free discovery call available.',
    heading: 'Hypnotherapy for Glendale, CA Residents',
    intro: <>
      If you live in Glendale and are looking for a hypnotherapist, <Link className="underline" href="/meet-jason">Jason Meissner</Link> offers{' '}
      <Link className="underline" href="/services/online-hypnotherapy">online appointments</Link> and{' '}
      <Link className="underline" href="/services/hypnotherapy-sessions">in-person sessions</Link> at his South Pasadena office.
      Start with a free discovery call to discuss your goals and decide which appointment format would suit you.
    </>,
    online: { k: 'Online sessions', v: 'Available by video' },
    cta: 'Discuss Your Hypnotherapy Options With Jason',
    body: <>Speak directly with Jason about arranging an online appointment from Glendale or visiting his <Link className="underline" href="/contact">South Pasadena office</Link>. Your discovery call is free.</>,
  },
  pasadena: {
    description: 'Looking for hypnotherapy near Pasadena? Meet Jason Meissner at his South Pasadena office or online. Learn what to expect and book a free call.',
    heading: 'Hypnotherapy for Pasadena Residents',
    intro: <>
      Pasadena Hypnosis welcomes Pasadena residents at its office at {NAP.street} in South Pasadena.{' '}
      <Link className="underline" href="/meet-jason">Jason Meissner, Certified Clinical Hypnotherapist</Link>, personally conducts each appointment.
      If you are considering <Link className="underline" href="/services/hypnotherapy-sessions">your first hypnotherapy session</Link>, you can begin with a free discovery call to discuss your goals and questions.
    </>,
    online: { k: 'Online appointments', v: 'Available' },
    cta: 'Discuss Your First Hypnotherapy Appointment',
    body: <>Have questions about <Link className="underline" href="/services/online-hypnotherapy">online appointments</Link>, <Link className="underline" href="/pricing">session fees</Link> or visiting the <Link className="underline" href="/contact">South Pasadena office</Link>? Speak directly with Jason during a free discovery call.</>,
  },
};

export function generateStaticParams(): Params[] {
  return SERVICE_AREAS.map((a) => ({ slug: areaSlug(a) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const area = findArea(slug);
  if (!area) return {};
  const city = areaCity(area);
  return pageMeta({
    title: localCopy[slug] ? `Hypnotherapy for ${city}, CA` : `Hypnotherapy in ${city}, CA`,
    description: localCopy[slug]?.description ?? `Certified hypnotherapy for ${city}, CA clients: in person at ${NAP.street} in ${NAP.city}, or online. Stress, anxiety, depression, pain, smoking and grief.`,
    path: `/service-areas/${slug}`,
  });
}

export default async function ServiceAreaDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const area = findArea(slug);
  if (!area) notFound();
  const city = areaCity(area);
  /* The one city that gets the practice's own photograph rather than a stock
     landmark, because the office genuinely is in this one. */
  const isHome = slug === 'south-pasadena';
  const copy = localCopy[slug];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pasadenahypnosis.com/' },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://www.pasadenahypnosis.com/service-areas' },
          { '@type': 'ListItem', position: 3, name: city, item: `https://www.pasadenahypnosis.com/service-areas/${slug}` },
        ],
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Service area"
        title={copy?.heading ?? `Hypnotherapy in ${city}, CA`}
        image={isHome ? { src: OFFICE_INTERIOR, alt: OFFICE_INTERIOR_ALT, credit: 'Pasadena Hypnosis' } : FOOTHILL_RANGE}
        media={
          isHome
            ? {
                src: OFFICE_INTERIOR,
                alt: OFFICE_INTERIOR_ALT,
                aspect: '3/4' as const,
                caption: `The office at ${NAP.street}, South Pasadena.`,
              }
            : undefined
        }
        size="lg"
        scene="terrain"
        intro="blur"
        breadcrumb={{ label: 'All service areas', href: '/service-areas' }}
        facts={[
          { k: 'Office', v: copy ? 'South Pasadena, CA' : 'South Pasadena' },
          { k: 'Standard session', v: '$200' },
          copy?.online ?? { k: 'Also available', v: 'Online, anywhere' },
          { k: copy ? 'Discovery call' : 'First call', v: 'Free' },
        ]}
        lede={
          <p id="answer-first" className="border-l-2 border-[#A9C4EE]/45 pl-5">
            {copy?.intro ?? <>
              Pasadena Hypnosis serves {city} clients in person at {NAP.street} in {NAP.city}, and by video anywhere.
              The same work either way, led by Jason Meissner, a Hypnosis Motivation Institute graduate with 10 years
              in practice.
            </>}
          </p>
        }
      >
        <Magnetic>
          <Link href="/book" className={`${heroPrimaryBtn} ph-glow-border`}>
            <RollText>Book a Free Discovery Call</RollText>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Magnetic>
        <a href={NAP.phoneHref} className={`group ${heroGhostBtn}`}>
          <PhoneIcon className="h-4 w-4" />
          <RollText>{NAP.phone}</RollText>
        </a>
      </PageHero>

      <AreaServices slug={slug} city={city} />

      <VisitBand city={city} />

      <AlsoServing slug={slug} />

      <CtaBand
        title={copy?.cta ?? `Talk it through from ${city}`}
        body={copy?.body ?? 'A free discovery call first. Let us know how we can help.'}
      />
    </div>
  );
}
