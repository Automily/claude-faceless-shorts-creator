import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #38: the yearly phone upgrade (immersive, 67.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short57Phone',
  durationInSeconds: 67.2,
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

// THE MATH (illustrative): $1,000 phone. Yearly: trade-in ~$400 → $600 × 9 = $5,400.
// Every 3 years: trade-in ~$150 → $850 × 3 = $2,550. Difference $2,850 over 9 years.

const FREE = F(4.8); // "basically free" @ 4.81
const COST = F(7.3); // "costs you almost three thousand" @ 7.35
const NEW = F(10.85); // "a thousand dollars" @ 10.87
const TRADE = F(13.3); // "about four hundred" @ 13.34
const SIX = F(15.8); // "six hundred" @ 15.85
const FRIEND = F(16.85); // "Your friend keeps her phone three years" @ 16.85
const T150 = F(19.9); // "a hundred and fifty" @ 19.91
const E850 = F(22.35); // "eight fifty" @ 22.39
const PAUSE_FROM = F(24.1);
const PAUSE_DUR = F(5.6);
const YOU = F(30.25); // "You upgrade nine times" @ 30.28
const Y5400 = F(34.3); // "five thousand, four hundred" @ 34.35
const SHE = F(37.1); // "She upgrades three times" @ 37.11
const S2550 = F(41.5); // "two thousand, five hundred fifty" @ 41.51
const DIFF = F(45.1); // "two thousand, eight hundred fifty" @ 45.11
const CAMERA = F(47.85); // "a slightly better camera" @ 47.86
const TWIST = F(50.7); // "And basically free" @ 50.72
const PAYMENTS = F(53.9); // "Thirty-six payments" @ 53.90
const KEEP = F(57.15); // "Keep your phone one more year" @ 57.18
const OUTRO = F(62.15); // "Your phone works fine." @ 62.15
const LOOP = F(65.8);
const END = F(67.2);

const Phone: React.FC<{ color: string; label: string; op?: number; size?: number }> = ({ color, label, op = 1, size = 1 }) => (
  <div style={{ opacity: op, textAlign: 'center' }}>
    <div style={{ width: 64 * size, height: 110 * size, borderRadius: 14 * size, border: `${5 * size}px solid ${color}`, background: '#1d232b', margin: '0 auto' }} />
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22 * size, color, marginTop: 6 }}>{label}</div>
  </div>
);

const Short57Phone: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro);
  const hookOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, NEW - 20, NEW - 12));
  const mathOp = prog(f, NEW - 12, NEW - 4) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const timeOp = prog(f, YOU, YOU + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const youFill = EASE_INOUT(prog(f, YOU + 4, Y5400));
  const sheFill = EASE_INOUT(prog(f, SHE + 4, S2550));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const bill = EASE_INOUT(prog(f, PAYMENTS, PAYMENTS + 40));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 42 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 84 : 60, color }}>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOUR PHONE WORKS FINE', color: '#ffffff' },
              { text: 'UPGRADE HABIT: −$2,850', color: RED },
            ]}
            subtitle="the yearly upgrade, over 9 years"
            y={110}
            size={76}
            warm
          />
        </div>

        <Kicker text="EACH UPGRADE" color={GOLD} y={200} at={NEW - 12} until={F(23.9)} />
        <Kicker text="NINE YEARS" color={RED} y={200} at={YOU} until={F(50.5)} />
        <Kicker text="'BASICALLY FREE'" color={TEAL} y={200} at={TWIST} until={F(61.9)} />

        {/* frame 0 / outro: you vs friend */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: payoffOp }}>
            {row('upgrade every year', '$5,400', RED, 1)}
            {row('keep it 3 years', '$2,550', TEAL, 1)}
            {row('the habit costs', '$2,850', GOLD, 1, true)}
          </div>
        ) : null}

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 80 }}>
              <Phone color={MUTED} label="yours: works fine" size={1.6} />
              <Phone color={GOLD} label="NEW ✨" size={1.6} op={r(F(2.2))} />
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(FREE) }}>"basically free!"</div>
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED, opacity: r(COST) }}>9 years: ≈ −$3,000</div>
          </div>
        ) : null}

        {/* per-upgrade math */}
        {mathOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: mathOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>YOU · every year</div>
            {row('new phone', '$1,000', '#ffffff', r(NEW))}
            {row('trade-in', '−$400', TEAL, r(TRADE))}
            {row('each upgrade', '$600', RED, r(SIX))}
            <div style={{ height: 30 }} />
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(FRIEND) }}>YOUR FRIEND · every 3 years</div>
            {row('trade-in', '−$150', TEAL, r(T150))}
            {row('each upgrade', '$850', GOLD, r(E850))}
          </div>
        ) : null}

        {/* nine-year timeline */}
        {timeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 480, opacity: timeOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: RED }}>YOU · 9 upgrades</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
              {Array.from({ length: 9 }, (_, i) => <Phone key={i} color={RED} label="$600" op={youFill * 9 > i ? 1 : 0.12} />)}
            </div>
            <div style={{ textAlign: 'right', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(Y5400) }}>$5,400</div>
            <div style={{ marginTop: 20, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: TEAL, opacity: r(SHE) }}>HER · 3 upgrades</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, opacity: r(SHE) }}>
              {Array.from({ length: 9 }, (_, i) => (
                <Phone key={i} color={TEAL} label={i % 3 === 0 ? '$850' : ''} op={i % 3 === 0 ? (sheFill * 3 > i / 3 ? 1 : 0.12) : 0} />
              ))}
            </div>
            <div style={{ textAlign: 'right', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: r(S2550) }}>$2,550</div>
            <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD, opacity: r(DIFF) }}>+$2,850</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee', opacity: r(CAMERA) }}>for a slightly better camera 📸</div>
          </div>
        ) : null}

        {/* twist: the bill */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: twistOp }}>
            <div style={{ background: '#e9e4d6', borderRadius: 16, padding: '26px 34px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>YOUR PHONE BILL</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 34, marginTop: 10 }}><span>Plan</span><b>$65.00</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 34, background: '#ffe9a8', padding: '4px 8px', borderRadius: 8 }}><span>Device (12 of 36)</span><b>$27.78</b></div>
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(PAYMENTS) }}>36 payments × $27.78</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED, opacity: r(PAYMENTS) }}>{'$' + Math.round(1000 * bill).toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(PAYMENTS + 40) }}>still the full price</div>
            <div style={{ marginTop: 34, padding: '22px 30px', borderRadius: 18, border: `3px solid ${TEAL}`, opacity: r(KEEP), textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL }}>keep it one more year 📱</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="you upgrade yearly, she keeps 3 years. 9-year gap?" durSec={5.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        prices & trade-ins illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short57Phone;
