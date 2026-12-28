import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'FlixPrime – Best IPTV Service 2027, 4K & Free Trial';
const description =
  'FlixPrime brings 50,000+ live channels and 200,000+ VOD movies and series to every TV at home in 4K. The best IPTV subscription for sport: try it free.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: lifestyle photo on the left fading into the page, copy on the right */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-flixprime-sofa.webp"
          alt="A smiling couple on a grey sofa with a bowl of popcorn and the remote, watching TV together with a FlixPrime IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <div className="lu-hero__copy">
            <p className="mi-hero__pill">
              <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The FlixPrime IPTV service'}
            </p>
            <h1 id="hero-title">
              FlixPrime IPTV: every match, film and series on one subscription
            </h1>
            <p className="lead">
              With Flix Prime you open <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title VOD library on <Link href="/devices/">the TV, stick or phone you already own</Link>, in up to 4K. Pick your device in the <Link href="/installation/">setup guides</Link> and test the picture with a free trial before you pay.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Choose a plan <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="hero-facts" aria-label="Quick facts">
              <li><Icon name="check" /> EPG guide included</li>
              <li><Icon name="check" /> 1, 2 or 3 screens</li>
              <li><Icon name="check" /> Help on WhatsApp 24/7</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Pick the FlixPrime IPTV plan for your household" id="plans-title">
            Each plan opens the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [24/7 support](/support/). Choose 3, 6 or 12 months and the monthly cost drops as the plan gets longer.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you can watch */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is inside" title="Live TV and on-demand shelves, sorted for quick finding" id="cats-title">
            Football, hockey, films, news, kids and TV from other countries each sit in their own group, so tonight’s game or the next episode is two taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Posters */}
      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="VOD library" title="New releases and box sets, ready when you are" id="vod-title">
            Over 200,000 movies and series wait on demand beside the live channels. A small taste of the covers you will scroll past:
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real app screens" title="Inside the player: what FlixPrime looks like on a TV" id="gallery-title">
            Captures taken from a real player app: live games beside the schedule, regional stations, premium drama and series shelves. Everything shown comes with a single [FlixPrime plan](/pricing/), and the [channels page](/channels/) explains how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Missing a channel you follow?</p>
              <p>Check the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link> or ask us whether a particular channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Three steps between you and the first channel" id="how-title">
            There is no installer visit, no dish and no set-top box to rent. A [supported device](/devices/) and your home internet are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens you already have" id="devices-title">
            FlixPrime IPTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each has its own walkthrough.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start your own IPTV business with FlixPrime</h2>
              <p className="lead">
                Buy credits in bulk, add clients in your own panel and set your own prices. A credit covers one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to add, renew and follow every client line</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} up to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the FlixPrime team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Answers before you subscribe" id="faq-title">
              The questions we hear most, answered briefly. The [full FAQ](/faq/) and the [support centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Still unsure about something?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Read first" title="Two long guides for anyone about to buy IPTV" id="blog-title">
            Practical reading from the FlixPrime team. The whole archive lives on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Kick-off is closer than you think"
        text="Pick a plan today, or [request a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See FlixPrime plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
