import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #27: three digits = $72,500 (immersive, 61.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short46Score',
  durationInSeconds: 61.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const ORANGE = '#f0a040';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const PAPER = '#ece6d8';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH: $300,000, 30y. 760 → 6.5% → $1,896/mo; 640 → 7.5% → $2,098/mo (illustrative 1-point spread).
// Δ $201/mo × 360 = $72,518. FICO weights (myFICO): payment history ~35%, amounts owed ~30%.

// =============================================================================
// CUES — global frames from the real voice
// =============================================================================
const HOUSES_IN = F(2.2); // "three hundred thousand dollar house" @ 2.20
const MORE_IN = F(4.5); // "seventy-two thousand dollars more" @ 4.53
const DIGITS_IN = F(7.0); // "three digits" @ 7.01
const HOOK_OUT = F(8.5);
const SETUP = F(8.7); // "You're both at the mortgage desk" @ 8.74
const SCORES = F(13.3); // "Your friend's credit score" @ 13.34
const S760 = F(14.7);
const S640 = F(16.9);
const RATES = F(18.95); // "Lower scores often get a rate" @ 18.95
const R65 = F(22.75);
const R75 = F(24.55);
const PAUSE_FROM = F(27.1); // "Pause." @ 27.1
const PAUSE_DUR = F(4.6);
const REVEAL = F(32.15); // "Your friend pays eighteen ninety-six" @ 32.2
const P1 = F(33.0);
const P2 = F(35.35);
const DIFF_IN = F(37.75); // "That's two hundred and one dollars more" @ 37.79
const TOTAL_IN = F(43.15); // "Seventy-two thousand, five hundred" @ 43.19
const TWIST = F(48.9); // "And the biggest pieces of that score" @ 48.92
const PAY_IN = F(52.25); // "paying on time" @ 52.28
const USE_IN = F(53.5); // "how much of your credit you use" @ 53.51
const OUTRO = F(56.9); // "Same house." @ 56.93
const LOOP = F(60.1);
const END = F(61.8);

const House: React.FC<{ color: string; label: string; score: string; scoreColor: string; pay: string; payOp: number; scoreOp: number; rate: string; rateOp: number }> = ({ color, label, score, scoreColor, pay, payOp, scoreOp, rate, rateOp }) => (
  <div style={{ width: 370, textAlign: 'center' }}>
    <svg width={370} height={260} viewBox="0 0 370 260">
      <path d="M 30 120 L 185 20 L 340 120 Z" fill="#8a3a2a" />
      <rect x={60} y={120} width={250} height={140} fill={color} />
      <rect x={90} y={150} width={60} height={50} fill="#ffd36a" />
      <rect x={220} y={150} width={60} height={50} fill="#ffd36a" />
      <rect x={160} y={190} width={50} height={70} fill="#5a3a24" />
    </svg>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>{label}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: scoreColor, opacity: scoreOp }}>{score}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#ffffff', opacity: rateOp }}>{rate}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: scoreColor, opacity: payOp }}>{pay}<span style={{ fontFamily: FONT_MONO, fontSize: 26, color: MUTED }}>/mo</span></div>
  </div>
);

const Short46Score: React.FC = () => {
  const f = useCurrentFrame();

  const punch =
    f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));

  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const full = (on: number) => Math.max(early, on, outro);

  // the two houses persist from the hook through the reveal (and in the outro)
  const housesOp = Math.max(early, prog(f, HOUSES_IN - 6, HOUSES_IN + 6) * (1 - prog(f, DIFF_IN - 8, DIFF_IN)), outro);
  const scoreOp1 = full(prog(f, S760, S760 + 6));
  const scoreOp2 = full(prog(f, S640, S640 + 6));
  const rateOp1 = full(prog(f, R65, R65 + 6));
  const rateOp2 = full(prog(f, R75, R75 + 6));
  const payOp1 = full(prog(f, P1, P1 + 6));
  const payOp2 = full(prog(f, P2, P2 + 6));
  const moreOp = prog(f, MORE_IN, MORE_IN + 6) * (1 - prog(f, SETUP - 6, SETUP));
  const digitsOp = prog(f, DIGITS_IN, DIGITS_IN + 6) * (1 - prog(f, SETUP - 6, SETUP));
  const deskOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, SCORES - 6, SCORES));

  // the climb to $72,518
  const climbOp = prog(f, DIFF_IN, DIFF_IN + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const climb = EASE_INOUT(prog(f, DIFF_IN + 30, TOTAL_IN + 6));
  const months = Math.round(360 * climb);
  const total = (72518 / 360) * months;
  const totalPop = 1 + 0.1 * (1 - EASE_INOUT(prog(f, TOTAL_IN, TOTAL_IN + 10)));

  // twist: the score's biggest pieces
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const payPie = EASE_INOUT(prog(f, PAY_IN, PAY_IN + 12));
  const usePie = EASE_INOUT(prog(f, USE_IN, USE_IN + 12));

  const payoffLine = Math.max(early, outro);
  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const arc = (from: number, frac: number, r = 170) => {
    const a0 = from * Math.PI * 2;
    const a1 = (from + frac) * Math.PI * 2;
    const p = (a: number) => `${Math.sin(a) * r} ${-Math.cos(a) * r}`;
    return `M 0 0 L ${p(a0)} A ${r} ${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${p(a1)} Z`;
  };

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'SAME HOUSE', color: '#ffffff' },
              { text: '+$72,500', color: RED },
            ]}
            subtitle="the cost of three digits"
            y={110}
            size={88}
            warm
          />
        </div>

        <Kicker text="THE MORTGAGE DESK" color={TEAL} y={200} at={SETUP} until={F(26.9)} />
        <Kicker text="EVERY MONTH" color={RED} y={200} at={REVEAL} until={F(48.7)} />
        <Kicker text="WHAT MAKES THE SCORE" color={TEAL} y={200} at={TWIST} until={F(56.7)} />

        {/* the two houses */}
        {housesOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 500, display: 'flex', justifyContent: 'space-between', opacity: housesOp }}>
            <House color="#d8c4a0" label="your friend" score="760" scoreColor={TEAL} scoreOp={scoreOp1} rate="6.5%" rateOp={rateOp1} pay="$1,896" payOp={payOp1} />
            <House color="#d8c4a0" label="you" score="640" scoreColor={ORANGE} scoreOp={scoreOp2} rate="7.5%" rateOp={rateOp2} pay="$2,098" payOp={payOp2} />
          </div>
        ) : null}
        {/* hook overlays */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1100, textAlign: 'center', opacity: Math.max(moreOp, payoffLine) }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED }}>+$72,518</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: Math.max(digitsOp, payoffLine) }}>over 30 years · same house</div>
        </div>
        {/* the loan paper */}
        {deskOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 250, right: 290, top: 1010, padding: '18px 26px', background: PAPER, borderRadius: 8, opacity: deskOp, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: INK }}>
            LOAN: $300,000 · 30 YR
          </div>
        ) : null}

        {/* the climb */}
        {climbOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 520, opacity: climbOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: '#ffffff' }}>+$201<span style={{ fontFamily: FONT_MONO, fontSize: 36, color: MUTED }}>/month</span></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(30, 1fr)', gap: 3, margin: '40px 0' }}>
              {Array.from({ length: 360 }, (_, i) => (
                <div key={i} style={{ height: 14, borderRadius: 2, background: i < months ? RED : 'rgba(255,255,255,0.08)' }} />
              ))}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>{months} of 360 months</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, transform: `scale(${f >= TOTAL_IN ? totalPop : 1})` }}>${Math.round(total).toLocaleString('en-US')}</div>
          </div>
        ) : null}

        {/* the score's biggest pieces */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 520, opacity: twistOp, textAlign: 'center' }}>
            <svg width={420} height={420} viewBox="-210 -210 420 420">
              <circle r={170} fill="rgba(255,255,255,0.08)" />
              {payPie > 0.01 ? <path d={arc(0, 0.35 * payPie)} fill={TEAL} /> : null}
              {usePie > 0.01 ? <path d={arc(0.35, 0.3 * usePie)} fill={GOLD} /> : null}
            </svg>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: payPie }}>~35% paying on time</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: usePie }}>~30% credit you use</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 10 }}>FICO score weights (myFICO)</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="one rate point on $300K. what does it cost?" durSec={4.6} accent={GOLD} y={1260} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        rate gap by score varies by lender · illustrative, not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short46Score;
