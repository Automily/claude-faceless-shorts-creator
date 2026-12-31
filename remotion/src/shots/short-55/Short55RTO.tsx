import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #36: rent-to-own (immersive, 66.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short55RTO',
  durationInSeconds: 66.2,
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

// THE MATH: $25/wk × 78 wk = $1,950 for a $500 TV (3.9×). Extra $1,450. Weekly IRR 4.88% → ~254% APR.
// Save $25/wk: 20 weeks = $500 → buy outright; remaining 58 weeks × $25 = $1,450 kept.

const FOURX = F(6.7); // "almost four times the price" @ 6.75
const STORE = F(10.3); // "five hundred dollars" @ 10.33
const BROKE = F(12.7); // "But you don't have" @ 12.73
const SIGN = F(15.35); // "The rent-to-own sign" @ 15.39
const OWN = F(18.45); // "Own it in seventy-eight weeks" @ 18.47
const DOABLE = F(20.7); // "sounds doable" @ 20.73
const PAUSE_FROM = F(22.7);
const PAUSE_DUR = F(6.2);
const TOTAL = F(30.2); // "Nineteen hundred and fifty" @ 30.24
const SPLIT = F(34.25); // "plus fourteen hundred and fifty" @ 34.26
const APR = F(40.7); // "two hundred and fifty percent" @ 40.75
const TWIST = F(44.45); // "Now save that same twenty-five" @ 44.47
const TWENTY = F(47.95); // "In twenty weeks" @ 47.97
const BUY = F(51.2); // "You buy the TV outright" @ 51.20
const KEEP = F(54.3); // "Keep it up for the other fifty-eight" @ 54.34
const POCKET = F(56.8); // "fourteen hundred and fifty dollars in your pocket" @ 56.80
const NOT = F(59.05); // "Not theirs" @ 59.09
const OUTRO = F(61.4); // "Twenty-five a week." @ 61.44
const LOOP = F(64.9);
const END = F(66.2);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Tag: React.FC<{ label: string; price: string; color: string; op?: number; sub?: string }> = ({ label, price, color, op = 1, sub }) => (
  <div style={{ width: 360, opacity: op, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '22px 10px' }}>
    <div style={{ fontSize: 80 }}>📺</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>{label}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 92, color }}>{price}</div>
    {sub ? <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>{sub}</div> : null}
  </div>
);

const Short55RTO: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro);
  const hookOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, STORE - 30, STORE - 22));
  const storeOp = prog(f, STORE - 22, STORE - 14) * (1 - prog(f, SIGN - 8, SIGN));
  const signOp = prog(f, SIGN, SIGN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));

  // grid of 78 weeks
  const gridOp = Math.max(prog(f, TOTAL, TOTAL + 8) * (1 - prog(f, TWIST - 8, TWIST)), prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO)));
  const twist = f >= TWIST;
  const fillRTO = EASE_INOUT(prog(f, TOTAL, TOTAL + 30));
  const splitOn = r(SPLIT);
  const fillSave = EASE_INOUT(prog(f, TWIST + 10, TWENTY + 20));
  const fillKeep = EASE_INOUT(prog(f, KEEP, POCKET + 10));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const cell = (i: number) => {
    if (!twist) {
      const on = i < 78 * fillRTO;
      const color = splitOn > 0.5 ? (i < 20 ? TEAL : RED) : RED;
      return on ? color : 'rgba(255,255,255,0.06)';
    }
    if (i < 20) return i < 20 * fillSave ? TEAL : 'rgba(255,255,255,0.06)';
    return i - 20 < 58 * fillKeep ? GOLD : 'rgba(255,255,255,0.06)';
  };

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$25 A WEEK', color: '#ffffff' },
              { text: 'PAID $1,950', color: RED },
            ]}
            subtitle="the rent-to-own TV"
            y={110}
            size={92}
            warm
          />
        </div>

        <Kicker text="THE STORE DOWN THE STREET" color={TEAL} y={200} at={STORE - 22} until={F(15.2)} />
        <Kicker text="THE SIGN" color={GOLD} y={200} at={SIGN} until={F(22.5)} />
        <Kicker text="78 WEEKS LATER" color={RED} y={200} at={TOTAL} until={F(44.2)} />
        <Kicker text="PAY YOURSELF FIRST" color={TEAL} y={200} at={TWIST} until={F(61.2)} />

        {/* frame 0 / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, display: 'flex', justifyContent: 'space-between', opacity: payoffOp }}>
            <Tag label="STORE PRICE" price="$500" color={TEAL} />
            <Tag label="RENT-TO-OWN" price="$1,950" color={RED} sub="$25 × 78 weeks" />
          </div>
        ) : null}

        {/* hook: the sign */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 160, right: 200, top: 520, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ background: GOLD, borderRadius: 18, padding: '30px 20px', color: INK }}>
              <div style={{ fontSize: 110 }}>📺</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 88 }}>$25/WEEK</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34 }}>NO CREDIT CHECK!</div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: RED, opacity: r(FOURX) }}>≈ 4× the price</div>
          </div>
        ) : null}

        {/* the store */}
        {storeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 40, top: 520, opacity: storeOp, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Tag label="STORE PRICE" price="$500" color={TEAL} op={r(STORE)} />
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(BROKE) }}>your account: $0 💸</div>
          </div>
        ) : null}

        {/* the sign, again */}
        {signOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 160, right: 200, top: 520, opacity: signOp, textAlign: 'center' }}>
            <div style={{ background: GOLD, borderRadius: 18, padding: '30px 20px', color: INK }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 88 }}>$25/WEEK</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, opacity: r(OWN) }}>OWN IT IN 78 WEEKS</div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(DOABLE) }}>sounds doable 👍</div>
          </div>
        ) : null}

        {/* the 78-week grid */}
        {gridOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 470, opacity: gridOp }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(13, 1fr)', gap: 7 }}>
              {Array.from({ length: 78 }, (_, i) => (
                <div key={i} style={{ height: 46, borderRadius: 6, background: cell(i) }} />
              ))}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, marginTop: 10, textAlign: 'center' }}>78 weeks × $25</div>
            {!twist ? (
              <div style={{ textAlign: 'center', marginTop: 20 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED }}>{fmt(1950 * fillRTO)}</div>
                <div style={{ opacity: splitOn, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee' }}>
                  <span style={{ color: TEAL }}>$500 TV</span> + <span style={{ color: RED }}>$1,450 extra</span>
                </div>
                <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(APR) }}>≈ 250% APR</div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', marginTop: 24 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(TWENTY) }}>20 weeks → $500 saved</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(BUY) }}>📺 bought outright ✓</div>
                <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: GOLD, opacity: r(POCKET) }}>+$1,450 yours</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(NOT) }}>not theirs</div>
              </div>
            )}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$25 a week for 78 weeks. what does the TV cost?" durSec={6.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rent-to-own terms vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short55RTO;
