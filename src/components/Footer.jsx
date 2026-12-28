import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Need help picking a plan?</p>
            <p>Send us your device and the channels you follow, and a team member replies on WhatsApp at any hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Message the team</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">FlixPrime</Link> is an IPTV service that brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series to the TV, stick, phone or computer you already have. <Link href="/pricing/">Plans from $35</Link>, with a <Link href="/support/">support team</Link> awake day and night.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} FlixPrime. All rights reserved.</p>
          <p>All device, app and channel names are the property of their owners and appear only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
