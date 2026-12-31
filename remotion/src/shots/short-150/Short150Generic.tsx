import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #131: brand vs store-brand medicine (immersive, 64.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short150Generic',
  durationInSeconds: 64.3,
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

// THE MATH: illustrative household OTC (pain, allergy, heartburn): brand ~$300/yr vs store ~$100/yr -> $200/yr x 10 = $2,000.

const STORE = F(2.6); // "The store brand right next to it" @ 2.62
const HALF = F(5.5); // "for less than half" @ 5.53
const SETUP = F(7.7);
const SAME = F(7.7); // "Same ibuprofen" @ 7.72
const STRENGTH = F(8.9); // "same strength" @ 8.92
const PRICE = F(10.4); // "Different box, bigger price" @ 10.40
const COST = F(13.6);
const BRAND = F(15.95); // "brand runs about three hundred" @ 15.98
const STOREC = F(18.6); // "Store brand, one hundred" @ 18.62
const PAUSE_FROM = F(21.5);
const PAUSE_DUR = F(4.6);
const REVEAL = F(26.1); // "Two thousand dollars" @ 26.16
const ALT = F(30.0); // "Flip the box over" @ 30.00
const MATCH = F(31.4); // "Match the active ingredient" @ 31.45
const CHEAP = F(34.0); // "pick the cheaper one" @ 34.04
const CLUB = F(35.55); // "Club stores" @ 35.57
const PRINT = F(38.55); // "Here's the fine print" @ 38.57
const RULE = F(40.2); // "generics must have the same" @ 40.22
const DYES = F(45.55); // "Inactive ingredients" @ 45.59
const PHARM = F(51.1); // "ask the pharmacist" @ 51.14
const ACTION = F(54.3); // "So next time" @ 54.35
const BACK = F(55.4); // "read the back of the box" @ 55.41
const MED = F(57.6); // "The back is where the medicine is" @ 57.61
const OUTRO = F(60.45); // loop line @ 60.47
const LOOP = F(62.9);
const END = F(64.3);

const Short150Generic: React.FC = () => {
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
  const total = Math.round(2000 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const box = (label: string, price: string, color: string, op: number) => (
    <div style={{ width: 360, padding: '28px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${color}`, opacity: op }}>
      <div style={{ fontSize: 100 }}>💊</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 30, color: '#e6e9ee' }}>ibuprofen 200mg</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color }}>{price}</div>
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
              { text: 'DOUBLE PRICE', color: RED },
            ]}
            subtitle="read the back"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE SHELF" color={TEAL} y={200} at={SETUP} until={F(21.2)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(38.3)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.2)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            {box('BRAND', '$$', RED, 1)}
            {box('STORE', '$', TEAL, Math.max(0.25, hk(STORE)))}
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            {chip('same ingredient: ibuprofen', TEAL, Math.max(0.3, r(SAME)), 44)}
            {chip('same strength: 200 mg', TEAL, r(STRENGTH), 44)}
            {chip('different box', MUTED, r(PRICE), 44)}
            {chip('bigger price', RED, r(PRICE + 18), 48)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('pain · allergy · heartburn', GOLD, 1, 44)}
            {chip('brand: ~$300/yr', RED, r(BRAND), 48)}
            {chip('store brand: ~$100/yr', TEAL, r(STOREC), 48)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: TEAL, marginTop: 16, opacity: r(STOREC + 20) }}>$200/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$200 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the logo: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>for the same medicine</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('flip the box over', TEAL, 1, 46)}
              {chip('match ingredient + strength', TEAL, r(MATCH), 44)}
              {chip('pick the cheaper one', TEAL, r(CHEAP), 44)}
              {chip('club stores: bigger bottles', GOLD, r(CLUB), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('US generics: same active ingredient,', TEAL, Math.max(0.3, r(RULE)), 38)}
            {chip('strength + form', TEAL, Math.max(0.3, r(RULE)), 40)}
            {chip('inactive ingredients (dyes) can differ', GOLD, r(DYES), 38)}
            {chip('allergy or question? ask the pharmacist', TEAL, r(PHARM), 36)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('next time:', GOLD, 1, 46)}
            {chip('read the BACK of the box', TEAL, r(BACK), 46)}
            {chip("that's where the medicine is", TEAL, r(MED), 42)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$200 a year, for ten years. what is that logo really costing you?" durSec={4.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not medical advice
      </div>
    </AbsoluteFill>
  );
};

export default Short150Generic;
