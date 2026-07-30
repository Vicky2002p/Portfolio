'use client';

import { jobs, skills } from '@/data/experience';
import { Job } from '@/types';
import { useReveal } from '@/hooks/useReveal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

/** Wraps the highlighted phrase in the sweep marker, if the job defines one. */
function Achievement({ text, highlight }: { text: string; highlight?: string }) {
  const markRef = useReveal<HTMLSpanElement>(0.9);
  if (!highlight || !text.includes(highlight)) return <>{text}</>;

  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <span className="hl" ref={markRef}>
        <span>{highlight}</span>
      </span>
      {after}
    </>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <div className="job">
      <Reveal className="job__when">
        <b>{job.company}</b>
        <span className="soft">{job.duration}</span>
        <span className="soft job__location">{job.location}</span>
      </Reveal>

      <Reveal className="job__body">
        <h3 className="job__role">{job.role}</h3>
        <ul className="job__list soft">
          {job.achievements.map((achievement, i) => (
            <li key={i}>
              {i === 0 ? (
                <Achievement text={achievement} highlight={job.highlight} />
              ) : (
                achievement
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export default function Experience() {
  return (
    <section aria-labelledby="experience">
      <SectionHeading number="03" id="experience">
        Experience
      </SectionHeading>

      <div className="exp gutter">
        {jobs.map((job) => (
          <JobEntry key={`${job.company}-${job.duration}`} job={job} />
        ))}

        <Reveal className="exp__skills">
          <span className="soft">Working with</span>{' '}
          {skills.map((skill, i) => (
            <span key={skill}>
              {i > 0 && <i className="exp__dot">·</i>} {skill}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
