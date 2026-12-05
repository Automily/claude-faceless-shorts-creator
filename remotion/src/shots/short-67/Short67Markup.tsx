import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #48: the dealer's rate markup (immersive, 65.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short67Markup',
  durationInSeconds: 65.8,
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

// THE MATH: $30,000, 60 months. 6% → $579.98/mo; 8% → $608.29/mo. +$28.31/mo × 60 = $1,698.

const BANK6 = F(1.95); // "at six percent" @ 1.98
const DEALER8 = F(4.0); // "The dealer told you eight" @ 4.05
const GAP = F(6.35); // "about seventeen hundred dollars" @ 6.36
const DEALERSHIP = F(8.7); // "it goes to the dealership" @ 8.75
const LENDER = F(11.85); // "The lender gives the dealer a rate" @ 11.89
const MARK = F(14.85); // "mark it up" @ 14.87
const KEEP = F(15.6); // "keep part of the difference" @ 15.61
const HIDDEN = F(17.5); // "You don't see the lender's rate" @ 17.53
const LOOKS = F(19.6); // "monthly payment, and it looks fine" @ 19.64
const PAUSE_FROM = F(21.9);
const PAUSE_DUR = F(6.8);
const P580 = F(30.75); // "five eighty a month" @ 30.77
const P608 = F(33.45); // "six oh eight" @ 33.50
const MORE28 = F(35.4); // "Twenty-eight dollars more" @ 35.42
const K17 = F(38.5); // "about seventeen hundred" @ 38.54
const ADDONS = F(42.6); // "Add-ons like extended warranties" @ 42.66
const INTEREST = F(47.3); // "you pay interest on them" @ 47.34
const TWIST = F(50.0); // "walk in with a pre-approval" @ 50.04
const BEAT = F(54.0); // "ask the dealer to beat it" @ 54.06
const DROPS = F(55.7); // "Suddenly the rate drops" @ 55.74
const OUTRO = F(58.8); // "Six percent from the bank." @ 58.82
const LOOP = F(64.4);
const END = F(65.8);

const Short67Markup: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const rateOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, F(9.6), F(10.0))));
  const flowOp = prog(f, F(9.9), F(10.2)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const payOp = prog(f, F(29.5), F(29.8)) * (1 - prog(f, TWIST - 8, TWIST));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const drop = EASE_INOUT(prog(f, DROPS, DROPS + 20));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const RateCard: React.FC<{ who: string; rate: string; color: string; op: number; emoji: string }> = ({ who, rate, color, op, emoji }) => (
    <div style={{ width: 360, opacity: op, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '22px 10px' }}>
      <div style={{ fontSize: 70 }}>{emoji}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>{who}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color }}>{rate}</div>
    </div>
  );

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
              { text: 'BANK: 6% · DEALER: 8%', color: '#ffffff' },
              { text: 'THE GAP: ~$1,700', color: RED },
            ]}
            subtitle="the car-loan rate markup"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="HOW IT WORKS" color={GOLD} y={200} at={F(9.9)} until={F(21.7)} />
        <Kicker text="$30,000 · 5 YEARS" color={RED} y={200} at={F(29.5)} until={F(49.8)} />
        <Kicker text="THE MOVE" color={TEAL} y={200} at={TWIST} until={F(58.6)} />

        {/* the two rates */}
        {rateOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: rateOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <RateCard who="YOUR BANK" rate="6%" color={TEAL} op={Math.max(early, outro, r(BANK6))} emoji="🏦" />
              <RateCard who="THE DEALER" rate="8%" color={RED} op={Math.max(early, outro, r(DEALER8))} emoji="🚗" />
            </div>
            <div style={{ marginTop: 40, textAlign: 'center', opacity: Math.max(early, outro, r(GAP)) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>2 points on $30K over 5 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED }}>≈ $1,700</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: GOLD, opacity: early > 0.5 || outro > 0.5 ? 0 : r(DEALERSHIP) }}>…to the dealership</div>
            </div>
          </div>
        ) : null}

        {/* how it works */}
        {flowOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: flowOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ opacity: r(LENDER), padding: '20px 24px', borderRadius: 16, border: `3px solid ${TEAL}` }}>
                <div style={{ fontSize: 60 }}>🏦</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL }}>6%</div>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: MUTED, opacity: r(LENDER) }}>→</div>
              <div style={{ opacity: r(LENDER), padding: '20px 24px', borderRadius: 16, border: `3px solid ${GOLD}` }}>
                <div style={{ fontSize: 60 }}>🧑‍💼</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(MARK) }}>+2%</div>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: MUTED, opacity: r(MARK) }}>→</div>
              <div style={{ opacity: r(MARK), padding: '20px 24px', borderRadius: 16, border: `3px solid ${RED}` }}>
                <div style={{ fontSize: 60 }}>🙂</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED }}>8%</div>
              </div>
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: GOLD, opacity: r(KEEP) }}>dealer keeps part of the gap 💰</div>
            <div style={{ marginTop: 40, padding: '22px 28px', borderRadius: 16, background: '#1d232b', display: 'inline-block', opacity: r(HIDDEN) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>what you see</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: '#ffffff' }}>$608/mo</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 34, color: TEAL, opacity: r(LOOKS) }}>looks fine 👍</div>
            </div>
          </div>
        ) : null}

        {/* the payments */}
        {payOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: payOp }}>
            {row('bank rate · 6%', '$580/mo', TEAL, r(P580))}
            {row('dealer rate · 8%', '$608/mo', RED, r(P608))}
            {row('extra per month', '+$28', GOLD, r(MORE28))}
            {row('× 60 months', '≈ $1,700', RED, r(K17), true)}
            <div style={{ marginTop: 34, padding: '22px 28px', borderRadius: 16, border: `3px solid ${GOLD}`, opacity: r(ADDONS) }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: '#e6e9ee' }}>+ add-ons rolled into the loan</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>extended warranty · paint protection</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: RED, opacity: r(INTEREST) }}>…and you pay interest on them</div>
            </div>
          </div>
        ) : null}

        {/* the move */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ padding: '24px 30px', borderRadius: 18, border: `3px solid ${TEAL}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>1 · bring a pre-approval</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL }}>🏦 bank or credit union</div>
            </div>
            <div style={{ marginTop: 24, padding: '24px 30px', borderRadius: 18, border: `3px solid ${GOLD}`, opacity: r(BEAT) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>2 · "can you beat this?"</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD }}>{(8 - 2 * drop).toFixed(1)}%</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$30K, 5 years, 2 extra points. what does it cost?" durSec={6.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · not every dealer marks up · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short67Markup;
