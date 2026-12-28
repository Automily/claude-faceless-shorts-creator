import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #123: brand vs store-brand OTC medicine (immersive, 63.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short142Generic',
  durationInSeconds: 63.7,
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

// THE MATH: brand basket ~$40/mo vs store brand ~$15/mo = $25/mo x 120 months = $3,000. Illustrative.

const STORE = F(3.15); // "The store brand has the same active ingredient" @ 3.16
const HALF = F(5.8); // "for less than half" @ 5.82
const SETUP = F(8.0);
const PAIN = F(9.35); // "pain reliever" @ 9.39
const ALLERGY = F(10.3); // "allergy pills" @ 10.32
const COST = F(13.7);
const FLIP = F(14.0); // "flip them over" @ 14.02
const ACTIVE = F(15.45); // "Same active ingredient" @ 15.45
const STRENGTH = F(17.45); // "Same strength" @ 17.48
const FIFTEEN = F(19.0); // "Store brand, about fifteen" @ 19.04
const PAUSE_FROM = F(22.05);
const PAUSE_DUR = F(5.9);
const REVEAL = F(27.95); // "Three thousand dollars" @ 27.99
const NICER = F(31.05); // "in a nicer box" @ 31.07
const ALT = F(33.45); // "Read the active ingredient" @ 33.50
const MATCH = F(36.2); // "If they match, buy the store brand" @ 36.24
const SHELF = F(39.0); // "right next to the name brand" @ 39.03
const PHARM = F(42.2); // "Ask the pharmacist" @ 42.22
const PRINT = F(45.0); // "Here's the fine print" @ 45.05
const DYES = F(46.8); // "Dyes and fillers can differ" @ 46.81
const RX = F(50.85); // "for prescriptions" @ 50.88
const ACTION = F(55.25); // "So next time" @ 55.29
const FLIPBOX = F(56.95); // "flip the box over" @ 57.00
const OUTRO = F(59.75); // loop line @ 59.79
const LOOP = F(62.3);
const END = F(63.7);

const Short142Generic: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(3000 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const box = (label: string, price: string, c: string, plain: boolean, s = 1) => (
    <div style={{ width: 300 * s, height: 360 * s, borderRadius: 18 * s, background: plain ? '#e8eaee' : c, border: `${6 * s}px solid ${plain ? '#b8bcc4' : '#ffffff'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.45)' }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40 * s, color: plain ? '#3a3e48' : '#ffffff', textAlign: 'center', lineHeight: 1.1 }}>{label}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22 * s, color: plain ? '#6a6e78' : 'rgba(255,255,255,0.85)', marginTop: 10 * s }}>200 mg · 100 ct</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64 * s, color: plain ? '#1f8a5a' : '#ffffff', marginTop: 18 * s }}>{price}</div>
    </div>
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
              { text: 'SAME MEDICINE', color: '#ffffff' },
              { text: 'LESS THAN HALF', color: TEAL },
            ]}
            subtitle="brand name vs store brand"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE MEDICINE AISLE" color={TEAL} y={200} at={SETUP} until={F(21.9)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(44.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.6)} />

        {/* hook: two boxes */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 450, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50 }}>
            <div>{box('BRAND NAME', '$12', '#c83a5a', false, 1.15)}</div>
            <div style={{ opacity: Math.max(0.25, hk(STORE)) }}>{box('STORE BRAND', '$5', '#e8eaee', true, 1.15)}</div>
          </div>
        ) : null}

        {/* what: the basket, $40/month */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
              <div style={{ opacity: Math.max(0.3, r(PAIN)) }}>{box('PAIN', '', '#c83a5a', false, 0.8)}</div>
              <div style={{ opacity: Math.max(0.3, r(ALLERGY)) }}>{box('ALLERGY', '', '#3a6ac8', false, 0.8)}</div>
              <div style={{ opacity: Math.max(0.3, r(ALLERGY)) }}>{box('HEART-BURN', '', '#8a3ac8', false, 0.8)}</div>
            </div>
            <div style={{ marginTop: 30 }}>{chip('brand names: $40 a month', RED, 1, 46)}</div>
          </div>
        ) : null}

        {/* cost: the backs match */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 130, width: 820, top: 450, opacity: costOp }}>
            <div style={{ borderRadius: 20, background: '#f2efe8', padding: '26px 34px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', opacity: Math.max(0.3, r(FLIP)) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#1a1d24' }}>DRUG FACTS</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 36, color: '#3a3e48' }}><span>Active ingredient</span><span style={{ opacity: r(ACTIVE), color: '#1f8a5a' }}>MATCH ✓</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 36, color: '#3a3e48' }}><span>Strength</span><span style={{ opacity: r(STRENGTH), color: '#1f8a5a' }}>MATCH ✓</span></div>
            </div>
            <div style={{ marginTop: 34, textAlign: 'center', opacity: r(FIFTEEN) }}>
              {chip('brand $40 → store brand ~$15', TEAL, 1, 44)}
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$25 extra a month</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(NICER) }}>for a nicer box</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('read active ingredient + dose', TEAL, 1, 42)}
              {chip('match? buy the store brand', TEAL, r(MATCH), 42)}
              {chip('usually right next to it', TEAL, r(SHELF), 42)}
              {chip('unsure? ask the pharmacist', TEAL, r(PHARM), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('dyes & fillers can differ', GOLD, Math.max(0.3, r(DYES)), 44)}
            {chip('allergy? check those too', RED, r(DYES + 40), 44)}
            {chip('prescriptions: ask first', TEAL, r(RX), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('next time in that aisle:', GOLD, 1, 44)}
            {chip('flip the box over first', TEAL, r(FLIPBOX), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$25 extra a month for ten years. what does the brand name really cost?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not medical advice
      </div>
    </AbsoluteFill>
  );
};

export default Short142Generic;
