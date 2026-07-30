import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

// The card people see when the site is shared on LinkedIn, Slack, iMessage.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name} — ${profile.role}`;

const CREAM = '#F7F2E4';
const INK = '#101E23';
const ACCENT = '#147D8F';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: CREAM,
          color: INK,
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Satori needs an explicit display on any node with several children. */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            fontSize: 26,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: ACCENT,
            marginBottom: 28,
          }}
        >
          <span>{profile.role}</span>
          <span>·</span>
          <span>{profile.company}</span>
          <span>·</span>
          <span>{profile.location}</span>
        </div>

        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -3,
            maxWidth: 900,
          }}
        >
          I build useful software, end to end.
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginTop: 48,
            fontSize: 30,
          }}
        >
          <span style={{ fontWeight: 700 }}>{profile.name}</span>
          <span style={{ color: ACCENT }}>·</span>
          <span style={{ opacity: 0.65 }}>{profile.email}</span>
        </div>

        {/* Accent rule, echoing the site's underlines. */}
        <div style={{ width: 180, height: 6, background: ACCENT, marginTop: 44 }} />
      </div>
    ),
    size,
  );
}
