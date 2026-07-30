'use client';

import { profile } from '@/data/profile';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const { scrolled } = useScrollProgress();

  return (
    <nav className={`site-nav gutter ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#top" className="site-nav__brand">
        {profile.name}
      </a>
      <div className="site-nav__links">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}
