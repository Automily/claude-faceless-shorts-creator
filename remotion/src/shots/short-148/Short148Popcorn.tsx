import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #129: movie theater snacks (immersive, 65.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short148Popcorn',
  durationInSeconds: 65.1,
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

// THE MATH: $18 snacks x 2 movies/mo = $36 x 12 = $432/yr x 10 = $4,320. Illustrative.

const TICKET = F(0.9); // "ticket is fifteen dollars" @ 0.93
const SNACK = F(4.65); // "add eighteen more" @ 4.68
const SETUP = F(7.8);
const LOBBY = F(7.85); // "The lobby smells like butter" @ 7.87
const LARGE = F(11.1); // "A large popcorn" @ 11.10
const SODA = F(12.2); // "a large soda" @ 12.23
const COST = F(15.9);
const EACH = F(17.15); // "eighteen dollars each time" @ 17.15
const YEAR = F(18.6); // "That's four hundred thirty two a year" @ 18.63
const PAUSE_FROM = F(21.2);
const PAUSE_DUR = F(6.4);
const REVEAL = F(27.7); // "Four thousand three hundred twenty" @ 27.73
const ALT = F(32.45); // "Eat a real meal" @ 32.49
const DISC = F(34.55); // "Many theaters have a discount night" @ 34.57
const REFILL = F(36.6); // "some refill large popcorn" @ 36.62
const SPLIT = F(39.4); // "Split one bucket" @ 39.40
const PRINT = F(41.2); // "Here's the fine print" @ 41.24
const BAN = F(42.95); // "Most theaters ban outside food" @ 42.98
const KEEP = F(46.6); // "Concessions keep theaters open" @ 46.65
const SMALL = F(51.7); // "make it a small" @ 51.73
const ACTION = F(55.0); // "So next movie night" @ 55.06
const EAT = F(56.6); // "eat dinner first" @ 56.65
const SEE = F(58.35); // "Then see if you still want" @ 58.39
const OUTRO = F(61.2); // loop line @ 61.22
const LOOP = F(63.7);
const END = F(65.1);

const Short148Popcorn: React.FC = () => {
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
  const total = Math.round(4320 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
              { text: 'TICKET: $15', color: '#ffffff' },
              { text: 'SNACKS: +$18', color: RED },
            ]}
            subtitle="every movie"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE LOBBY" color={TEAL} y={200} at={SETUP} until={F(21.0)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.0)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.6, hk(TICKET)) }}>
              <div style={{ fontSize: 110 }}>🎟️</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>ticket</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee' }}>$15</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.25, hk(SNACK)) }}>
              <div style={{ fontSize: 110 }}>🍿</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>popcorn + drink</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>+$18</div>
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 150, opacity: Math.max(0.3, r(LOBBY)) }}>🎬</div>
            <div style={{ marginTop: 10, opacity: Math.max(0.3, r(LOBBY)) }}>{chip('the lobby smells like butter', GOLD, 1, 44)}</div>
            <div style={{ opacity: r(LARGE) }}>{chip('large popcorn · $11', RED, 1, 48)}</div>
            <div style={{ opacity: r(SODA) }}>{chip('large soda · $7', RED, 1, 48)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('2 movies a month', GOLD, 1, 50)}
            {chip('× $18 in snacks', RED, r(EACH), 50)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, marginTop: 20, opacity: r(YEAR) }}>$432/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$432 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>on popcorn</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('eat a real meal first', TEAL, 1, 46)}
              {chip('discount night', TEAL, r(DISC), 46)}
              {chip('cheap large refills', TEAL, r(REFILL), 46)}
              {chip('split one bucket', TEAL, r(SPLIT), 46)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip("outside food usually banned: don't sneak", GOLD, Math.max(0.3, r(BAN)), 36)}
            {chip('concessions keep theaters open', GOLD, r(KEEP), 40)}
            {chip('love popcorn? get a small', TEAL, r(SMALL), 44)}
            {chip('skip the soda', TEAL, r(SMALL + 30), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('next movie night:', GOLD, 1, 46)}
            {chip('eat dinner first', TEAL, r(EAT), 46)}
            {chip('still want it? then decide', TEAL, r(SEE), 42)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$432 a year, for ten years. what does movie popcorn really cost?" durSec={6.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · follow your theater's rules · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short148Popcorn;
