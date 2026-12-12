import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #52: renters insurance (immersive, 62.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short71Renters',
  durationInSeconds: 62.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const BLUE = '#6aa8ff';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH (illustrative): $12,000 of belongings. Renters insurance ~ $15/mo = ~$180/yr. 12,000 / 180 = 66.7 years.

const LAPTOP = F(2.75);
const COUCH = F(3.85);
const CLOTHES = F(4.6);
const K12 = F(6.0); // "twelve thousand dollars" @ 6.04
const NOTHING = F(9.65); // "pays you nothing" @ 9.66
const BUILDING = F(11.5); // "covers the building" @ 11.53
const NOTYOURS = F(13.35); // "Not your things" @ 13.38
const SKIPPED = F(17.6); // "You skipped renters insurance" @ 17.65
const PAUSE_FROM = F(21.3);
const PAUSE_DUR = F(5.2);
const M15 = F(27.5); // "fifteen dollars a month" @ 27.51
const Y180 = F(29.9); // "one-eighty a year" @ 29.95
const Y66 = F(32.6); // "sixty-six years" @ 32.64
const HOTEL = F(37.55); // "hotel" @ 37.57
const HURT = F(40.1); // "someone gets hurt" @ 40.10
const PRINT = F(42.8); // "Now the fine print" @ 42.84
const REPL = F(44.55); // "replacement cost" @ 44.60
const ACV = F(46.0); // "actual cash value" @ 46.03
const WORTH = F(50.2); // "what it's worth today" @ 50.25
const COUPLE = F(51.65); // "a couple hundred bucks" @ 51.69
const FLOOD = F(53.8); // "flooding from outside" @ 53.83
const OUTRO = F(57.5); // "A burst pipe." @ 57.52
const LOOP = F(61.0);
const END = F(62.8);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const ITEMS = [
  { icon: '💻', name: 'laptop', val: 1800, at: LAPTOP },
  { icon: '🛋️', name: 'couch', val: 2200, at: COUCH },
  { icon: '👕', name: 'clothes', val: 3500, at: CLOTHES },
  { icon: '📺', name: 'TV, bed, everything else', val: 4500, at: K12 - 4 },
];

const Short71Renters: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const roomOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, BUILDING - 8, BUILDING)));
  const itemOp = (at: number) => Math.max(loopState, f < BUILDING ? r(at) : 0);
  const total = loopState > 0.5 ? 12000 : ITEMS.reduce((s, it) => s + (r(it.at) > 0.5 ? it.val : 0), 0);
  const zeroOp = Math.max(loopState, f < BUILDING ? r(NOTHING) : 0);

  const bldOp = prog(f, BUILDING, BUILDING + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const costOp = prog(f, F(26.6), F(26.9)) * (1 - prog(f, F(36.3), F(36.5)));
  const years = 66.7 * EASE_INOUT(prog(f, Y66, F(34.9)));
  const extrasOp = prog(f, F(36.5), F(36.8)) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, FLOOD - 8, FLOOD));
  const floodOp = prog(f, FLOOD, FLOOD + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const drips = Array.from({ length: 10 }, (_, i) => {
    const y = (i * 61 + (loopState > 0.5 ? 0 : f) * 9) % 260;
    return <div key={i} style={{ position: 'absolute', left: 120 + i * 70, top: y, width: 10, height: 26, borderRadius: 5, background: BLUE, opacity: 0.7 }} />;
  });

  const chip = (text: string, at: number, color: string, size = 46) => (
    <div style={{ opacity: r(at), marginTop: 26, padding: '22px 26px', borderRadius: 18, border: `3px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color, textAlign: 'center', transform: `scale(${1.1 - 0.1 * r(at)})` }}>{text}</div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#16243a" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'A BURST PIPE', color: '#ffffff' },
              { text: 'LANDLORD PAYS $0', color: RED },
            ]}
            subtitle="renters insurance math"
            y={110}
            size={84}
            warm
          />
        </div>

        <Kicker text="WHO COVERS WHAT" color={GOLD} y={200} at={BUILDING} until={F(21.0)} />
        <Kicker text="THE COST" color={TEAL} y={200} at={F(26.6)} until={F(42.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.2)} />

        {/* the ruined room */}
        {roomOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 450, opacity: roomOp }}>
            <div style={{ position: 'relative', height: 120, overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 22, borderRadius: 8, background: '#3a4250' }} />
              <div style={{ position: 'absolute', left: 0, right: 0, top: 22, height: 98, overflow: 'hidden' }}>{drips}</div>
            </div>
            <div style={{ background: '#171c23', borderRadius: 24, padding: '10px 0' }}>
              {ITEMS.map((it) => (
                <div key={it.name} style={{ opacity: itemOp(it.at), display: 'flex', alignItems: 'center', padding: '14px 28px', borderBottom: '2px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ fontSize: 50, width: 80 }}>{it.icon}</div>
                  <div style={{ flex: 1, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: '#e6e9ee' }}>{it.name}</div>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 38, color: BLUE }}>{fmt(it.val)}</div>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 28px 8px', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60 }}>
                <span style={{ color: MUTED }}>ruined</span>
                <span style={{ color: '#ffffff' }}>{fmt(total)}</span>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', opacity: zeroOp }}>
              <div style={{ display: 'inline-block', padding: '16px 36px', border: `6px solid ${RED}`, borderRadius: 14, transform: 'rotate(-4deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: RED }}>landlord's insurance: $0</div>
            </div>
          </div>
        ) : null}

        {/* who covers what */}
        {bldOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: bldOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>LANDLORD'S POLICY</div>
            {chip('🏢 the building ✓', BUILDING, TEAL, 56)}
            {chip('🛋️ your things ✗', NOTYOURS, RED, 56)}
            <div style={{ marginTop: 50, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: r(SKIPPED) }}>
              renters insurance: <span style={{ color: RED }}>skipped ✗</span>
            </div>
          </div>
        ) : null}

        {/* the cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL, opacity: r(M15) }}>~$15<span style={{ fontSize: 60 }}>/mo</span></div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, color: MUTED, opacity: r(Y180) }}>≈ $180 a year</div>
            <div style={{ marginTop: 50, opacity: r(Y66) }}>
              <div style={{ width: 800, height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                <div style={{ width: (800 * years) / 66.7, height: 70, borderRadius: 12, background: TEAL }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>
                <span>{Math.floor(years)} years paid</span>
                <span>{fmt(180 * years)}</span>
              </div>
              <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: GOLD, opacity: prog(f, F(34.8), F(35.1)) }}>66 years to reach $12,000</div>
            </div>
          </div>
        ) : null}

        {/* extras */}
        {extrasOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 580, opacity: extrasOp }}>
            {chip("🏨 a hotel while you can't live there", HOTEL, TEAL)}
            {chip('🩹 if someone gets hurt at your place', HURT, GOLD)}
          </div>
        ) : null}

        {/* replacement cost vs ACV */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, display: 'flex', justifyContent: 'space-between' }}>
            {[
              { head: 'REPLACEMENT COST', pay: '$1,800', note: 'a new laptop', color: TEAL, at: REPL, glow: r(REPL) * (1 - r(ACV)) + r(COUPLE) },
              { head: 'ACTUAL CASH VALUE', pay: r(COUPLE) > 0.5 ? '~$200' : '…', note: 'what a 4-yr-old one is worth', color: RED, at: ACV, glow: r(WORTH) * (1 - r(COUPLE)) },
            ].map((c) => (
              <div key={c.head} style={{ width: 380, opacity: r(c.at), textAlign: 'center', background: '#1d232b', border: `6px solid ${c.color}`, borderRadius: 22, padding: '26px 12px', boxShadow: c.glow > 0.05 ? `0 0 ${40 * Math.min(1, c.glow)}px ${c.color}` : 'none' }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>{c.head}</div>
                <div style={{ fontSize: 80, marginTop: 10 }}>💻</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: c.color }}>{c.pay}</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 28, color: '#e6e9ee' }}>{c.note}</div>
              </div>
            ))}
          </div>
        ) : null}

        {/* flood */}
        {floodOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 600, opacity: floodOp, textAlign: 'center' }}>
            <div style={{ fontSize: 170 }}>🌊</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: BLUE }}>flooding from outside?</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, marginTop: 14, opacity: r(F(55.5)) }}>usually a separate policy</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="what would covering all $12,000 have cost?" durSec={5.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        prices vary by state & coverage · illustrative · read your policy · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short71Renters;
