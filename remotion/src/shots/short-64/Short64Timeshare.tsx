import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #45: the timeshare's real cost (immersive, 65.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short64Timeshare',
  durationInSeconds: 65.3,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH (industry averages, rounded): price ~$24,000 + ~$1,200/yr maintenance (usually rising).
// 10 years ≈ $36,000 (flat fees) → ≈ $3,600 per vacation week, before travel. Resale often a tiny fraction.

const TICKETS = F(2.6); // "free show tickets" @ 2.61
const OWN = F(4.75); // "owning a timeshare" @ 4.76
const PERWK = F(8.8); // "thirty-six hundred dollars a week" @ 8.81
const PRICE = F(12.6); // "twenty-four thousand" @ 12.62
const ONEWEEK = F(14.25); // "For one week a year" @ 14.27
const FEES = F(17.4); // "maintenance fees" @ 17.42
const UP = F(20.1); // "they usually go up" @ 20.14
const PAUSE_FROM = F(22.05);
const PAUSE_DUR = F(6.6);
const TOTAL = F(31.95); // "About thirty-six thousand" @ 31.96
const DIVIDE = F(34.7); // "Divide by ten weeks" @ 34.73
const P3600 = F(36.8); // "thirty-six hundred per week" @ 36.83
const BEFORE = F(38.95); // "Before flights. Before food." @ 38.98
const RESELL = F(43.55); // "many timeshares resell for a tiny fraction" @ 43.57
const NOTHING = F(47.45); // "Sometimes nothing" @ 47.48
const RENT = F(50.4); // "Renting a similar condo" @ 50.40
const ANYWHERE = F(54.4); // "go anywhere, any year" @ 54.41
const FREE = F(56.65); // "Free tickets are never free" @ 56.66
const OUTRO = F(60.1); // "Ninety minutes." @ 60.11
const LOOP = F(63.9);
const END = F(65.3);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short64Timeshare: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro);
  const hookOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, F(10.4), F(10.8)));
  const setupOp = prog(f, F(10.8), F(11.1)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const tenOp = prog(f, F(28.6), F(28.9)) * (1 - prog(f, RESELL - 8, RESELL));
  const fill = EASE_INOUT(prog(f, F(29.0), TOTAL + 10));
  const resellOp = prog(f, RESELL - 8, RESELL) * (1 - prog(f, RENT - 8, RENT));
  const crash = EASE_INOUT(prog(f, RESELL + 6, NOTHING + 10));
  const rentOp = prog(f, RENT, RENT + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 42 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 84 : 60, color }}>{v}</span>
    </div>
  );

  const BW = 760;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'FREE SHOW TICKETS', color: '#ffffff' },
              { text: 'COST: $36,000', color: RED },
            ]}
            subtitle="the timeshare presentation"
            y={110}
            size={90}
            warm
          />
        </div>

        <Kicker text="WHAT YOU BOUGHT" color={GOLD} y={200} at={F(10.8)} until={F(21.8)} />
        <Kicker text="TEN YEARS" color={RED} y={200} at={F(28.6)} until={F(43.3)} />
        <Kicker text="TRY TO SELL IT" color={RED} y={200} at={RESELL - 8} until={F(50.2)} />
        <Kicker text="THE ALTERNATIVE" color={TEAL} y={200} at={RENT} until={F(59.9)} />

        {/* frame 0 / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: payoffOp }}>
            {row('price', '≈ $24,000', '#ffffff', 1)}
            {row('10 yrs of fees', '≈ $12,000', GOLD, 1)}
            {row('per vacation week', '≈ $3,600', RED, 1, true)}
          </div>
        ) : null}

        {/* hook: the presentation */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 160, right: 200, top: 520, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ fontSize: 130 }}>🎟️</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: GOLD, opacity: r(TICKETS) }}>"FREE" show tickets</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>just sit through 90 minutes…</div>
            <div style={{ marginTop: 30, display: 'inline-block', padding: '16px 30px', borderRadius: 14, border: `4px solid ${RED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: r(OWN) }}>✍️ SOLD: 1 timeshare</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: RED, opacity: r(PERWK) }}>≈ $3,600 a week</div>
          </div>
        ) : null}

        {/* setup */}
        {setupOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: setupOp }}>
            <div style={{ textAlign: 'center', fontSize: 110 }}>🏖️</div>
            {row('average price', '≈ $24,000', '#ffffff', r(PRICE))}
            <div style={{ textAlign: 'right', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, padding: '6px 0', opacity: r(ONEWEEK) }}>for ONE week a year · same resort</div>
            {row('maintenance fees', '≈ $1,200/yr', GOLD, r(FEES))}
            <div style={{ textAlign: 'right', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: RED, padding: '6px 0', opacity: r(UP) }}>…and usually rising 📈</div>
          </div>
        ) : null}

        {/* ten years */}
        {tenOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 500, opacity: tenOp }}>
            <div style={{ width: BW, height: 100, borderRadius: 14, background: 'rgba(255,255,255,0.06)', display: 'flex', overflow: 'hidden' }}>
              <div style={{ width: (BW * 24000 * Math.min(1, fill * 1.5)) / 36000, background: '#3a4350' }} />
              <div style={{ width: (BW * 12000 * Math.max(0, fill * 1.5 - 0.5) / 1) / 36000, background: GOLD }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 8 }}>
              <span>price</span><span style={{ color: GOLD }}>+ 10 years of fees</span>
            </div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: '#ffffff', opacity: r(TOTAL) }}>{fmt(36000 * fill)}</div>
            <div style={{ width: BW, marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8, opacity: r(DIVIDE) }}>
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} style={{ height: 80, borderRadius: 8, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34 }}>🏖️</div>
              ))}
            </div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED, opacity: r(P3600) }}>≈ $3,600 / week</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee', opacity: r(BEFORE) }}>before flights ✈️ before food 🍽️</div>
          </div>
        ) : null}

        {/* resale crash */}
        {resellOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: resellOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>you paid</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: '#ffffff', textDecoration: crash > 0.4 ? 'line-through' : 'none' }}>$24,000</div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>resale listings, as low as</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED }}>{fmt(24000 * (1 - crash) + 1 * crash)}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(NOTHING) }}>sometimes: nobody wants it</div>
          </div>
        ) : null}

        {/* rent instead */}
        {rentOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: rentOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ width: 360, padding: '26px 10px', borderRadius: 22, border: `5px solid ${RED}` }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>TIMESHARE</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: RED }}>same week</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: RED }}>same place</div>
              </div>
              <div style={{ width: 360, padding: '26px 10px', borderRadius: 22, border: `5px solid ${TEAL}` }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>RENT A CONDO</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: TEAL }}>often less</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: TEAL, opacity: r(ANYWHERE) }}>anywhere</div>
              </div>
            </div>
            <div style={{ marginTop: 50, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: GOLD, opacity: r(FREE) }}>free tickets are never free 🎟️</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$24K + fees, one week a year. cost per week over 10 years?" durSec={6.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        rounded industry averages · varies by resort · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short64Timeshare;
