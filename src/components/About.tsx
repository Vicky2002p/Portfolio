'use client';

import { facts, profile } from '@/data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section aria-labelledby="about">
      <SectionHeading number="02" id="about">
        About <span className="display-italic">me</span>
      </SectionHeading>

      <div className="about gutter">
        <Reveal className="about__prose">
          {profile.about.map((paragraph, i) => (
            <p key={i} className={i > 0 ? 'soft' : undefined}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal className="about__facts">
          {facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <b>{fact.label}</b>
              <span className="soft">{fact.value}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
