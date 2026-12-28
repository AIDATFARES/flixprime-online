import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'FlixPrime | About Us: Who Runs the IPTV Service';
const description =
  'FlixPrime: meet the team behind the IPTV service, with 50,000+ live channels, 200,000+ VOD titles in 4K and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you decide with the facts in front of you.' },
  { icon: 'devices', title: 'Hardware you already own', text: 'FlixPrime runs on [devices you have today](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Every [install guide](/installation/) covers a single device, so you read only the steps that apply.' },
  { icon: 'chat', title: 'Real people replying', text: 'Your message lands with a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="The people behind FlixPrime"
        lead="FlixPrime is a [4K IPTV service](/features/) for viewers who want live TV, sport and films on their own schedule, with no cable contract, no dish and no technical know-how required."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-flixprime-sofa.webp" alt="A happy couple sharing popcorn on the sofa while they watch TV, the sort of evening FlixPrime IPTV is made for" width={3000} height={1688} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we provide</h2>
            <p>
              We bring live channels and an on-demand library to your home internet line, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type the login we send, and the full line-up appears sorted by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              We write it as one word, FlixPrime, but plenty of viewers say Flix Prime out loud and look for Flix Prime IPTV online. Both lead to this website.
            </p>
            <h2>Why we started FlixPrime</h2>
            <p>
              Few homes watch on one screen any more. A match fills the lounge, someone follows a series on a tablet and the news runs on a phone. FlixPrime is built around that habit: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="FlixPrime in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="How we try to work" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            FlixPrime is meant for viewers in the USA, Canada and Europe. The line-up holds national and regional channels from those areas plus packages from the rest of the world. After something specific? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For independent resellers</h2>
          <p>
            Sellers can offer FlixPrime to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs they price themselves.
          </p>
          <h2>Rights holders are heard</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Rather speak to a person first?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
