import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlixPrime IPTV Features: 4K, EPG Guide & 3 Screens';
const description =
  'FlixPrime packs the best IPTV subscription features into every plan: 50,000+ channels, 200,000+ VOD titles, 4K and Full HD, an EPG guide and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV that comes with a readable guide',
    text: 'Channels sit in groups by type and country, each showing its logo and what is airing. Hop between sport, news and entertainment with the remote and pin the ones you love to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/fp-cap-03.webp',
    alt: 'FlixPrime player listing regional network stations by city with a local news report on air and the player bar underneath',
    w: 1920,
    h: 955,
  },
  {
    eyebrow: 'On demand',
    title: 'A 200,000+ title VOD library for quiet evenings',
    text: 'Movies and series live in their own sections with posters and ratings. Episodes follow season order, and most players pick up at the minute you paused.',
    points: ['Films and complete box sets', 'Posters, ratings and plot summaries', 'Resume where you stopped in most apps'],
    image: '/images/player/fp-cap-01.webp',
    alt: 'FlixPrime movie shelf with rows of posters that show the year and rating',
    w: 1920,
    h: 953,
  },
  {
    eyebrow: 'Live sport',
    title: 'Every game, found in seconds',
    text: 'Basketball, hockey, baseball, football and motorsport each get their own groups, and many fixtures have a dedicated channel, so the match you want is never buried.',
    points: ['Sports networks plus single-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/fp-cap-10.webp',
    alt: 'FlixPrime player with a football match on its own channel beside the sports channel list',
    w: 1920,
    h: 974,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with a FlixPrime subscription"
        lead="A FlixPrime IPTV plan bundles live TV, an on-demand library, a TV guide and three login types. Below is what each of them means on an ordinary evening, so you know exactly what is inside before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every FlixPrime plan includes" id="all-features-title">
            Each one is part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Pick the login your device likes" id="login-title">
            We send the login that suits your device. The [login types help article](/support/getting-started/#login-types) goes through all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address with a username and password. It brings in the groups, the EPG and the VOD library in one go, so most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, even <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own screen"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Request a trial"
      />
    </>
  );
}
