import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #28: Cyber Monday thresholds (immersive, 62.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short47Threshold',
  durationInSeconds: 62.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const PAPER = '#ece6d8';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH: no banners: $29 + $6 shipping = $35.
// With banners: $29 + $12 case = $41 (free shipping) → + $14 stuff = $55 − $10 = $45. +$10, plus things you didn't need.

// =============================================================================
// CUES — global frames from the real voice
// =============================================================================
const CART_IN = F(1.6); // "Your cart is twenty-nine dollars" @ 1.62
const BANNER1 = F(4.5); // "free shipping over thirty-five" @ 4.56
const SHIP_IN = F(7.85); // "six dollars" @ 7.86
const CASE_IN = F(9.9); // "add a twelve dollar phone case" @ 9.95
const UNLOCK = F(13.2); // "Free shipping!" @ 13.21
const SAVED_IN = F(14.8); // "saved six dollars" @ 14.81
const PAUSE_FROM = F(16.9); // "Pause." @ 16.9
const PAUSE_DUR = F(3.8);
const SPENT_IN = F(20.8); // "You spent twelve dollars to avoid paying six" @ 20.8
const BANNER2 = F(26.4); // "spend fifty, get ten off" @ 26.43
const C41 = F(29.45); // "Your cart is forty-one" @ 29.47
const ADD14 = F(31.4); // "add fourteen more dollars" @ 31.43
const MINUS_IN = F(35.75); // "minus ten" @ 35.76
const PAY45 = F(37.3); // "You pay forty-five dollars" @ 37.33
const COMPARE = F(40.15); // "Without the banners" @ 40.19
const C35 = F(43.5); // "Thirty-five." @ 43.51
const C10 = F(45.75); // "ten dollars more" @ 45.76
const TWIST = F(48.25); // "Stores use thresholds" @ 48.29
const EXTRA_IN = F(52.4); // "It's the extra stuff" @ 52.45
const OUTRO = F(56.3); // "So before you add one more thing" @ 56.36
const LOOP = F(60.5);
const END = F(62.1);

const Short47Threshold: React.FC = () => {
  const f = useCurrentFrame();

  const punch =
    f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));

  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const receiptsOp = Math.max(early, prog(f, COMPARE, COMPARE + 8) * (1 - prog(f, TWIST - 8, TWIST)), outro);
  const r35 = Math.max(early, prog(f, C35, C35 + 6), outro);
  const r10 = Math.max(early, prog(f, C10, C10 + 6), outro);

  // the cart phone (hook → pay 45)
  const cartOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, COMPARE - 8, COMPARE));
  const items: { n: string; p: number; at: number; extra?: boolean }[] = [
    { n: 'sweater', p: 29, at: CART_IN },
    { n: 'phone case', p: 12, at: CASE_IN, extra: true },
    { n: 'socks 3-pack', p: 8, at: ADD14, extra: true },
    { n: 'mystery cable', p: 6, at: ADD14 + 8, extra: true },
  ];
  const shown = items.filter((it) => f >= it.at);
  const subtotal = shown.reduce((s, it) => s + it.p, 0);
  const banner1Op = prog(f, BANNER1, BANNER1 + 6) * (1 - prog(f, BANNER2 - 6, BANNER2));
  const banner2Op = prog(f, BANNER2, BANNER2 + 6);
  const shipOp = prog(f, SHIP_IN, SHIP_IN + 6);
  const unlocked = f >= UNLOCK;
  const toward = Math.min(1, subtotal / (f >= BANNER2 ? 50 : 35));
  const minusOp = prog(f, MINUS_IN, MINUS_IN + 6);
  const pay45 = prog(f, PAY45, PAY45 + 6);
  const savedOp = prog(f, SAVED_IN, SAVED_IN + 6) * (1 - prog(f, PAUSE_FROM - 6, PAUSE_FROM));
  const spentOp = prog(f, SPENT_IN, SPENT_IN + 6) * (1 - prog(f, BANNER2 - 30, BANNER2 - 20));

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const extraOp = prog(f, EXTRA_IN, EXTRA_IN + 6);

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const receipt = (title: string, lines: [string, string][], total: string, color: string, op: number) => (
    <div style={{ width: 380, background: PAPER, borderRadius: 8, padding: '24px 26px', opacity: op, transform: `translateY(${(1 - op) * 30}px)` }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: '#6b6f76', letterSpacing: 3 }}>{title}</div>
      {lines.map(([k, v]) => (
        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: INK, marginTop: 6 }}><span>{k}</span><span>{v}</span></div>
      ))}
      <div style={{ borderTop: '2px dashed #8a8a8a', marginTop: 10, paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color }}><span>total</span><span>{total}</span></div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'FREE SHIPPING', color: '#ffffff' },
              { text: 'COST YOU $10', color: RED },
            ]}
            subtitle="Cyber Monday thresholds, in real math"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="YOUR CART" color={TEAL} y={200} at={F(1.0)} until={F(40.0)} />
        <Kicker text="SIDE BY SIDE" color={GOLD} y={200} at={COMPARE} until={F(48.0)} />
        <Kicker text="WHY IT WORKS" color={RED} y={200} at={TWIST} until={F(56.1)} />

        {/* receipts (f0 + compare + outro) */}
        {receiptsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 560, opacity: receiptsOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {receipt('NO BANNERS', [['sweater', '$29'], ['shipping', '$6']], '$35', TEAL, r35)}
              {receipt('WITH BANNERS', [['sweater', '$29'], ['+ 3 extras', '$26'], ['$10 off', '−$10']], '$45', RED, 1)}
            </div>
            <div style={{ marginTop: 40, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED, opacity: r10 }}>+$10 spent</div>
          </div>
        ) : null}

        {/* the shopping cart */}
        {cartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, right: 210, top: 480, height: 820, borderRadius: 50, border: '10px solid #2b3038', background: '#151a20', padding: '40px 30px', opacity: cartOp }}>
            {banner1Op > 0.01 ? (
              <div style={{ padding: '14px 18px', borderRadius: 12, background: unlocked ? '#1f5a3a' : '#5a3a14', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: '#ffffff', textAlign: 'center', opacity: banner1Op }}>
                {unlocked ? '🎉 FREE SHIPPING UNLOCKED' : '🚚 FREE SHIPPING OVER $35'}
              </div>
            ) : null}
            {banner2Op > 0.01 ? (
              <div style={{ padding: '14px 18px', borderRadius: 12, background: '#6a1a2a', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: '#ffffff', textAlign: 'center', opacity: banner2Op, transform: `scale(${1 + 0.05 * Math.sin(f * 0.4)})` }}>
                ⚡ SPEND $50, GET $10 OFF
              </div>
            ) : null}
            <div style={{ height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.1)', marginTop: 16, overflow: 'hidden' }}>
              <div style={{ width: `${toward * 100}%`, height: '100%', background: toward >= 1 ? TEAL : GOLD }} />
            </div>
            <div style={{ marginTop: 24 }}>
              {shown.map((it) => (
                <div key={it.n} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 4px', borderBottom: '2px solid #23282f', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 36, color: it.extra ? GOLD : '#e6e9ee', opacity: prog(f, it.at, it.at + 6) }}>
                  <span>{it.extra ? '+ ' : ''}{it.n}</span><span>${it.p}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 4px', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 32, color: MUTED, opacity: shipOp }}>
                <span>shipping</span><span style={{ textDecoration: unlocked ? 'line-through' : 'none' }}>$6</span>
              </div>
              {minusOp > 0.01 ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 4px', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: TEAL, opacity: minusOp }}><span>discount</span><span>−$10</span></div>
              ) : null}
            </div>
            <div style={{ position: 'absolute', left: 30, right: 30, bottom: 34, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>TOTAL</span>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: pay45 > 0.5 ? RED : '#ffffff' }}>${subtotal - (minusOp > 0.5 ? 10 : 0) + (shipOp > 0.5 && !unlocked ? 6 : 0)}</span>
            </div>
          </div>
        ) : null}
        {/* "saved $6" / "spent $12 to avoid $6" callouts */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: savedOp }}>you saved $6! 🎉</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: spentOp }}>spent $12 to dodge $6</div>

        {/* twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 620, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 48, color: MUTED }}>the deal isn't</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: '#ffffff' }}>the discount</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 48, color: MUTED, marginTop: 40, opacity: extraOp }}>it's the</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD, opacity: extraOp }}>extra stuff</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="free shipping, $12 case. did you save $6?" durSec={3.8} accent={GOLD} y={1220} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short47Threshold;
