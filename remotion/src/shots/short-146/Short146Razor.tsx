import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #127: razor cartridges vs safety razor (immersive, 63.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short146Razor',
  durationInSeconds: 63.1,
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

// THE MATH: $4 x 52 = $208/yr vs $0.25 x 52 = $13 -> ~$195/yr x 10 = $1,950. Illustrative.

const FOUR = F(2.7); // "Four dollars a pop" @ 2.71
const QUARTER = F(4.05); // "safety razor blade ... quarter" @ 4.06
const SETUP = F(7.25);
const LOCKED = F(8.55); // "locked case" @ 8.60
const FLAG = F(10.1); // "flag someone down" @ 10.13
const TAP = F(11.25); // "Tap your card" @ 11.28
const COST = F(14.2);
const WEEK = F(15.45); // "every week" @ 15.47
const YEAR = F(16.3); // "two hundred dollars a year" @ 16.34
const SAFE = F(18.3); // "Safety razor blades, about thirteen" @ 18.31
const PAUSE_FROM = F(21.5);
const PAUSE_DUR = F(5.9);
const REVEAL = F(27.45); // "About nineteen hundred fifty" @ 27.49
const ALT = F(32.2); // "Buy a safety razor once" @ 32.22
const PACK = F(35.85); // "Blades come in packs of a hundred" @ 35.90
const PRINT = F(39.45); // "Here's the fine print" @ 39.46
const CURVE = F(41.2); // "learning curve" @ 41.23
const SKIN = F(44.75); // "Sensitive skin" @ 44.79
const TWO = F(47.1); // "make each cartridge last two weeks" @ 47.12
const ACTION = F(51.95); // "So tonight" @ 51.98
const CHECK = F(52.9); // "check what your last refill pack" @ 52.93
const DIVIDE = F(56.0); // "Divide the price" @ 56.05
const OUTRO = F(59.0); // loop line @ 59.06
const LOOP = F(61.7);
const END = F(63.1);

const Short146Razor: React.FC = () => {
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
  const total = Math.round(1950 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
              { text: 'CARTRIDGE: $4', color: '#ffffff' },
              { text: 'BLADE: ~25¢', color: TEAL },
            ]}
            subtitle="every week"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE LOCKED CASE" color={TEAL} y={200} at={SETUP} until={F(21.3)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(39.3)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.9)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.6, hk(FOUR)) }}>
              <div style={{ fontSize: 110 }}>🛒</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>cartridge</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>$4</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(QUARTER)) }}>
              <div style={{ fontSize: 110 }}>🪒</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>safety blade</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>~25¢</div>
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 150, opacity: Math.max(0.3, r(LOCKED)) }}>🔒</div>
            <div style={{ marginTop: 10, opacity: Math.max(0.3, r(LOCKED)) }}>{chip('locked case · ask for help', GOLD, 1, 46)}</div>
            <div style={{ opacity: r(FLAG) }}>{chip('"can someone open this?"', MUTED, 1, 40)}</div>
            <div style={{ opacity: r(TAP) }}>{chip('4-pack · $16.00', RED, 1, 50)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('$4 × 52 weeks', GOLD, Math.max(0.3, r(WEEK)), 50)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: RED, marginTop: 14, opacity: r(YEAR) }}>~$208/yr</div>
            <div style={{ marginTop: 20, opacity: r(SAFE) }}>{chip('safety blades: ~$13/yr', TEAL, 1, 48)}</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>~$195 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>~${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>on blades</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('safety razor once: ~$30', TEAL, 1, 46)}
              {chip('100 blades: ~$15', TEAL, r(PACK), 46)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('learning curve · early nicks', GOLD, Math.max(0.3, r(CURVE)), 42)}
            {chip('sensitive skin may disagree', GOLD, r(SKIN), 42)}
            {chip('or: 1 cartridge = 2 weeks', TEAL, r(TWO), 44)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL, marginTop: 10, opacity: r(TWO + 70) }}>cost ÷ 2</div>
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip('check your last refill pack', TEAL, r(CHECK), 44)}
            {chip('price ÷ blades = real cost', TEAL, r(DIVIDE), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="close to $200 a year, for ten years. what do cartridges really cost?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short146Razor;
