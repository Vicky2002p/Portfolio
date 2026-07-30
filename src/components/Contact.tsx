'use client';

import { profile, socials } from '@/data/profile';
import CopyEmail from './CopyEmail';
import Reveal from './Reveal';
import SocialIcon from './SocialIcon';

export default function Contact() {
  return (
    <footer id="contact" className="contact gutter">
      <Reveal as="h2" className="contact__title">
        Let&apos;s <span className="display-italic">talk</span>.
      </Reveal>

      <Reveal>
        {/* The address rolls up to "say hello" on hover — the site's one flourish. */}
        <a className="mail" href={`mailto:${profile.email}`}>
          <span className="mail__stack">
            <span data-email-text>{profile.email}</span>
            <span aria-hidden="true">say hello ↗</span>
          </span>
        </a>
        {/* Escape hatch for visitors with no mail client wired up. */}
        <CopyEmail email={profile.email} />
      </Reveal>

      <Reveal as="p" className="contact__invite soft">
        {profile.invite}
      </Reveal>

      <div className="contact__fineprint soft">
        <div className="socials">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
            >
              <SocialIcon label={social.label} />
            </a>
          ))}
        </div>
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.colophon}
        </span>
      </div>
    </footer>
  );
}
