import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #43: the annual-fee card break-even (immersive, 66.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short62AnnualFee',
  durationInSeconds: 66.4,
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

// THE MATH: fee card $95/yr, 2% flat; free card 1.5% flat. Break-even = 95 / 0.005 = $19,000/yr (~$1,583/mo).
// At $12,000/yr: fee card 240 − 95 = $145; free card $180 → fee card loses $35.

const FEE = F(1.6); // "ninety-five dollar annual fee" @ 1.63
const TWO = F(3.95); // "two percent cash back" @ 3.98
const ONEHALF = F(6.85); // "one and a half" @ 6.88
const BREAK = F(9.05); // "nineteen thousand dollars" @ 9.07
const BETTER = F(13.3); // "sounds way better" @ 13.33
const HALF = F(14.75); // "Half a percent more" @ 14.77
const PAYBACK = F(19.6); // "has to pay back the ninety-five dollar fee" @ 19.63
const PAUSE_FROM = F(25.55);
const PAUSE_DUR = F(5.8);
const DIV = F(31.9); // "Ninety-five, divided by half a percent" @ 31.92
const N19 = F(34.65); // "Nineteen thousand dollars" @ 34.67
const MONTH = F(37.6); // "about sixteen hundred a month" @ 37.60
const K1 = F(41.4); // "Spend a thousand a month" @ 41.39
const NET145 = F(44.15); // "a hundred forty-five" @ 44.18
const NET180 = F(46.15); // "The free card nets one-eighty" @ 46.16
const LOSE = F(47.3); // "You lose thirty-five" @ 47.35
const TWIST = F(51.6); // "Fee cards can win" @ 51.65
const PERKS = F(54.25); // "or perks you'll truly use" @ 54.26
const YEARLY = F(56.6); // "Do this math once a year" @ 56.64
const OUTRO = F(61.2); // "A ninety-five dollar fee." @ 61.20
const LOOP = F(65.0);
const END = F(66.4);

const Card: React.FC<{ name: string; rate: string; fee: string; color: string; op?: number; glow?: number }> = ({ name, rate, fee, color, op = 1, glow = 0 }) => (
  <div style={{ width: 360, height: 230, opacity: op, borderRadius: 24, padding: '22px 26px', background: `linear-gradient(135deg, ${color} 0%, #1d232b 120%)`, boxShadow: glow > 0.05 ? `0 0 ${50 * glow}px ${color}` : '0 10px 30px rgba(0,0,0,0.4)', color: '#fff', position: 'relative' }}>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.85 }}>{name}</div>
    <div style={{ width: 60, height: 44, borderRadius: 8, background: '#e8d08a', marginTop: 14 }} />
    <div style={{ position: 'absolute', right: 24, top: 70, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72 }}>{rate}</div>
    <div style={{ position: 'absolute', left: 26, bottom: 20, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28 }}>{fee}</div>
  </div>
);

const Short62AnnualFee: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const cardsOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)));
  const inHook = f < F(12.6);
  const payoffOp = Math.max(early, outro, inHook ? r(BREAK) : 0);

  const mathOp = prog(f, DIV - 10, DIV) * (1 - prog(f, K1 - 8, K1));
  const fill = EASE_INOUT(prog(f, DIV + 10, N19 + 10));
  const exOp = prog(f, K1, K1 + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 760;
  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 42 : 36, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 80 : 56, color }}>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$95 FEE · 2% BACK', color: '#ffffff' },
              { text: 'BREAK EVEN: $19,000/YR', color: RED },
            ]}
            subtitle="the annual-fee credit card"
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="THE PITCH" color={GOLD} y={200} at={F(12.6)} until={F(25.3)} />
        <Kicker text="THE BREAK-EVEN" color={RED} y={200} at={DIV - 10} until={F(41.2)} />
        <Kicker text="AT $1,000 A MONTH" color={GOLD} y={200} at={K1} until={F(51.4)} />
        <Kicker text="WHEN IT WINS" color={TEAL} y={200} at={TWIST} until={F(61.0)} />

        {/* the two cards */}
        {cardsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, display: 'flex', justifyContent: 'space-between', opacity: cardsOp }}>
            <Card name="PREMIUM" rate="2%" fee="$95 / year" color="#7a4ad4" op={Math.max(early, outro, inHook ? r(FEE) : 1)} glow={r(BETTER) * (1 - r(PAYBACK))} />
            <Card name="NO-FEE" rate="1.5%" fee="$0 / year" color="#2a7a6a" op={Math.max(early, outro, inHook ? r(ONEHALF) : 1)} />
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 800, textAlign: 'center', opacity: Math.max(early, outro, inHook ? r(TWO) : 0) * (1 - payoffOp * 0) }} />
        <div style={{ position: 'absolute', left: 0, right: 40, top: 820, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>spend needed just to break even</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: RED }}>$19,000/yr</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 820, textAlign: 'center', opacity: inHook ? 0 : r(HALF) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)) }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD }}>+0.5% on everything ✨</div>
          <div style={{ marginTop: 14, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: RED, opacity: r(PAYBACK) }}>…after it pays back $95</div>
        </div>

        {/* the break-even */}
        {mathOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: mathOp }}>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#ffffff' }}>$95 ÷ 0.5%</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: r(N19) }}>${Math.round(19000 * fill).toLocaleString('en-US')}</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(N19) }}>per year, just to tie</div>
            <div style={{ width: BW, marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 8, opacity: r(MONTH) }}>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{ height: 120, borderRadius: 8, background: GOLD, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 18, color: INK }}>{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</div>
              ))}
            </div>
            <div style={{ width: BW, textAlign: 'center', marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(MONTH) }}>≈ $1,583 every month</div>
          </div>
        ) : null}

        {/* the example */}
        {exOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: exOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>you spend $12,000 a year</div>
            {row('premium: 2% − $95', '$145', '#b08aff', r(NET145))}
            {row('no-fee: 1.5%', '$180', TEAL, r(NET180))}
            {row('the fee card costs you', '−$35/yr', RED, r(LOSE), true)}
          </div>
        ) : null}

        {/* twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 540, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ padding: '22px 28px', borderRadius: 18, border: `3px solid ${TEAL}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: TEAL }}>wins with: big spending ($19K+)</div>
            <div style={{ marginTop: 22, padding: '22px 28px', borderRadius: 18, border: `3px solid ${TEAL}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: TEAL, opacity: r(PERKS) }}>…or perks you'll truly use</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(YEARLY) }}>📅 check before the fee hits</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$95 fee, +0.5%. spend needed to break even?" durSec={5.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        flat-rate example · ignores bonuses & categories · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short62AnnualFee;
