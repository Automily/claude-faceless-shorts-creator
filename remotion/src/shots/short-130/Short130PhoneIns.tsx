import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #111: phone insurance (immersive, 64.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short130PhoneIns',
  durationInSeconds: 64.7,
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

// THE MATH: $15/mo x 24 = $360 premium + $200 deductible = $560 for one cracked screen (illustrative).
// Out-of-pocket screen repair often ~$150-$300; case + protector ~$40.

const FIFTEEN = F(4.25); // "Fifteen dollars a month" @ 4.28
const SIXTY = F(5.85); // "Three sixty over two years" @ 5.86
const SETUP = F(9.6);
const CRACK = F(10.4); // "crack the screen" @ 10.45
const DEDUCT = F(12.15); // "deductible" @ 12.19
const COST = F(16.0);
const TWICE = F(18.5); // "You pay for it twice" @ 18.51
const PAUSE_FROM = F(20.95);
const PAUSE_DUR = F(8.2);
const REVEAL = F(29.25); // "Five hundred sixty" @ 29.30
const REPAIR = F(31.15); // "A screen repair out of pocket" @ 31.17
const ALT = F(36.15); // "A good case" @ 36.19
const PREVENT = F(39.35); // "and prevent most cracks" @ 39.37
const PRINT = F(42.6); // "Here's the fine print" @ 42.67
const CARDS = F(44.6); // "Some credit cards" @ 44.61
const SENSE = F(48.6); // "And if your phone is expensive" @ 48.65
const ACTION = F(54.4); // "So before you say yes" @ 54.46
const CHECK = F(56.65); // "check what your card" @ 56.67
const OUTRO = F(59.4); // loop line @ 59.45
const LOOP = F(63.3);
const END = F(64.7);

const Short130PhoneIns: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(560 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const crack = r(CRACK);

  // phone with optional crack
  const phone = (cracked: number, w = 300) => (
    <svg width={w} height={w * 1.9} viewBox="0 0 300 570" style={{ display: 'block', margin: '0 auto' }}>
      <rect x={10} y={10} width={280} height={550} rx={44} fill="#1a1d24" stroke="#8a96a8" strokeWidth={6} />
      <rect x={28} y={40} width={244} height={490} rx={26} fill="#2a5a8a" />
      <rect x={110} y={22} width={80} height={12} rx={6} fill="#0a0c10" />
      <g opacity={cracked} stroke="#ffffff" strokeWidth={4} fill="none">
        <path d="M 170 200 L 120 120 L 90 60" />
        <path d="M 170 200 L 250 150" />
        <path d="M 170 200 L 230 320 L 260 420" />
        <path d="M 170 200 L 80 260 L 40 330" />
        <path d="M 170 200 L 150 340 L 120 500" />
        <circle cx={170} cy={200} r={10} />
      </g>
    </svg>
  );

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color }}>
      <span style={{ color: color === '#1a1d24' ? '#6a6458' : color }}>{k}</span>
      <span>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18)) }}>
          <BigTitle
            lines={[
              { text: 'PHONE INSURANCE', color: '#ffffff' },
              { text: '$360 BEFORE ANY CLAIM', color: RED },
            ]}
            subtitle="$15 a month, 2 years"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="THE DEDUCTIBLE" color={TEAL} y={200} at={SETUP} until={F(20.8)} />
        <Kicker text="ONE CRACKED SCREEN" color={TEAL} y={200} at={REVEAL} until={F(42.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.2)} />

        {/* hook: phone bill add-on */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>PHONE BILL · ADD-ONS</div>
              {row('new phone', 'gift 🎁', '#1a1d24')}
              {row('device protection', '$15 / mo', '#c0303a', Math.max(0.3, hk(FIFTEEN)))}
              {row('over 24 months', '$360', '#c0303a', Math.max(0.3, hk(SIXTY)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: cracked phone + deductible */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 420, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
              {phone(crack, 240)}
              <div style={{ textAlign: 'left', opacity: r(DEDUCT) }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>deductible</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: RED }}>~$200</div>
              </div>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, marginTop: 20, opacity: r(TWICE) }}>you pay twice</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>$15/mo × 24 mo</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>+ $200 deductible</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>1 screen = $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 430, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total}</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 50, alignItems: 'flex-end', height: 300, marginTop: 30 }}>
              <div style={{ width: 220 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: RED }}>$560</div>
                <div style={{ height: 230, background: RED, borderRadius: '14px 14px 0 0', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 360, borderBottom: '3px solid #0b0e14' }} />
                  <div style={{ flex: 200 }} />
                </div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>insured</div>
              </div>
              <div style={{ width: 220, opacity: r(REPAIR) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: TEAL }}>$150-300</div>
                <div style={{ height: 70 + 53 * r(REPAIR), background: TEAL, borderRadius: '14px 14px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>repair, no plan</div>
              </div>
            </div>
            <div style={{ marginTop: 30, opacity: r(ALT) }}>
              {chip('case + screen protector: ~$40', TEAL, 1, 42)}
              {chip('prevents most cracks', TEAL, r(PREVENT), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('some credit cards cover your phone', TEAL, Math.max(0.3, r(CARDS)), 40)}
            {chip('pricey phone? can make sense', GOLD, r(SENSE), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('before you say yes at the counter', GOLD, 1, 44)}
            {chip('check what your card covers', TEAL, r(CHECK), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$15 a month for two years, plus a $200 deductible. what did one cracked screen really cost?" durSec={8.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · plans vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short130PhoneIns;
