import type { Metadata } from 'next';
import { pageMeta } from '../components/seo';
import Link from 'next/link';
import { NAP } from '../components/content';
import { ArrowRightIcon } from '../components/Icons';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal, SplitHeading } from '../components/Motion';
import { WaveSeam } from '../components/MotionFx';
import { HomeHero } from '../components/home/HomeHero';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { SessionJourney } from '../components/home/SessionJourney';
import { Practitioner } from '../components/home/Practitioner';
import { Reviews } from '../components/home/Reviews';
import { FinalCta } from '../components/home/FinalCta';

/* ---------------------------------------------------------------------------
   HOMEPAGE.

   REDESIGNED 2026-09-16. This file used to hold every section inline; it is
   now an assembly of section components under ../components/home, one file
   each, because each section owns a different piece of scroll-linked motion
   and eight animation concerns in one file is not maintainable.

   THIS FILE IS STILL A SERVER COMPONENT and must stay one — the metadata
   export below is why. Server components may import client components freely,
   so every animated section is a 'use client' leaf and the page itself ships
   no JS of its own.

   WHAT THE REDESIGN DELIBERATELY DID NOT DO, since a future editor comparing
   against git history will wonder:
     - No copy was rewritten. H1, the answer block, the specialties argument,
       the steps, the bio, the scope note, the quote, the FAQs and the service
       summaries are all still read from content.ts and still verbatim.
     - No claim was added. Nothing counts up that is not a site-verified
       figure, no review was retyped as a quote, and no stock photograph
       stands in for the practitioner, the office or a client.
     - The palette is the approved "Field & Frame" token set, unchanged.
   This was a staging and motion pass, not an editorial one.

   The answer-first paragraph lives inside <HomeHero> and keeps its
   id="answer-first" anchor.

   SHORTENED 2026-10-20 (Jason's pre-launch review: "too long and
   repetitive"). Thirteen sections became seven:
     hero → services → how it works → Meet Jason → reviews → FAQ → CTA.
   Cut, and why:
     - Specialties: a second list of the same services as the grid.
     - Gallery: six stock interiors plus a disclaimer. The one real office
       photograph is in the Meet Jason section, so the page shows exactly one
       room, and it is his.
     - BreathSection and QuoteBand: atmosphere, no information.
     - WhyPeopleCome: illustrative photos and a disclaimer, repeating the
       reviews section that follows it.
     - AreasStrip: the service-area pages stay linked from the header,
       footer and /service-areas.
   The component files are kept in components/home for reference (as
   HowItWorks already was); nothing imports them.
   The page also speaks in one voice now: Jason's first person, with "we"
   meaning Jason and the client.
--------------------------------------------------------------------------- */

// Target keywords (profile.ts targetKeywords['/']): "hypnotherapy pasadena",
// "hypnotherapy south pasadena", "hypnosis pasadena".
// Absolute: the root page is not covered by its own layout's title template,
// so without the brand here the homepage title had no brand at all.
export const metadata: Metadata = pageMeta({
  title: 'Pasadena Hypnosis | Certified Hypnotherapy in South Pasadena, CA',
  description:
    'Meet Jason Meissner, a certified clinical hypnotherapist in South Pasadena, CA. Explore in-person and online sessions and book a free discovery call.',
  path: '/',
  absoluteTitle: true,
});

const homeFaqs = [
  {
    q: 'How much does hypnotherapy cost in South Pasadena?',
    a: <>Standard hypnotherapy sessions at Pasadena Hypnosis are $200, whether you attend in person or online. Smoking cessation has a separate fee. Review the <Link className="underline" href="/pricing">session fees</Link> or book a free discovery call to discuss your options.</>,
  },
  {
    q: 'Who provides the hypnotherapy sessions at Pasadena Hypnosis?',
    a: 'Jason Meissner is the owner and Certified Clinical Hypnotherapist at Pasadena Hypnosis. He graduated with honors from the Hypnosis Motivation Institute in 2016 and personally conducts the discovery calls and hypnotherapy sessions.',
  },
  {
    q: 'What hypnotherapy services does Pasadena Hypnosis offer?',
    a: <>Jason offers hypnotherapy sessions focused on stress and anxiety, smoking cessation, grief, personal challenges, academic and athletic performance, and other areas listed on the <Link className="underline" href="/services">services page</Link>. You can discuss your individual goals with him during a free discovery call.</>,
  },
  {
    q: 'Where is Pasadena Hypnosis located, and are online appointments available?',
    a: <>Pasadena Hypnosis is located at {NAP.street}, {NAP.city}, {NAP.state} {NAP.zip}. Jason offers appointments at the <Link className="underline" href="/contact">South Pasadena office</Link> and online. For online sessions, you’ll need a quiet, private space where you can participate without interruption.</>,
  },
];

export default function HomePage() {
  return (
    <div>
      <HomeHero />
      <ServicesGrid />
      <SessionJourney />
      <Practitioner />
      <Reviews />

      {/* FAQ TEASER — the accordion leaf is shared with /faq and the service
          pages, so the height animation added to it there arrives here too. */}
      <section className="relative bg-[#E6EFFF] py-16 sm:py-28">
        <WaveSeam color="#E6EFFF" className="absolute bottom-full left-0" />
        <div className="mx-auto max-w-[800px] px-4 sm:px-6">
          <div className="mb-10 text-center sm:mb-12">
            <Reveal>
              <p className="mb-3 font-body text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#46699F] sm:text-xs">
                Before you call
              </p>
            </Reveal>
            <SplitHeading
              text="Common Questions About Hypnotherapy"
              className="font-heading text-[2.2rem] sm:text-[2.9rem] lg:text-[3.3rem] leading-[1.08] tracking-[-0.018em] text-[#2E2F3D]"
            />
          </div>
          <Reveal delay={0.1}>
            <FaqAccordion items={homeFaqs} autoOpenOnScroll />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 text-center">
              <Link
                href="/faq"
                className="ph-tap ph-underline inline-flex items-center gap-2 text-[15px] font-semibold text-[#46699F] transition-colors hover:text-[#2E2F3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#454659] focus-visible:ring-offset-2"
              >
                View all frequently asked questions
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
