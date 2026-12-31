import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #125: the 3,000-mile oil change (immersive, 64.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short144Oil',
  durationInSeconds: 64.1,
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

// THE MATH: 12,000 mi/yr -> 4 changes x $80 = $320 vs ~1.5 x $80 = $120 -> $200/yr x 10 = $2,000. Illustrative.

const THREE = F(2.75); // "three thousand miles" @ 2.77
const SEVENTY = F(6.0); // "seventy five hundred" @ 6.02
const SETUP = F(8.45);
const DUE = F(8.9); // "says it's due" @ 8.93
const EIGHTY = F(10.05); // "Eighty dollars" @ 10.07
const SAFE = F(11.1); // "Better safe" @ 11.12
const COST = F(13.3);
const FOURX = F(14.8); // "four changes" @ 14.83
const HALF = F(16.9); // "about one and a half" @ 16.92
const YEAR = F(18.3); // "Two hundred dollars a year" @ 18.35
const PAUSE_FROM = F(21.3);
const PAUSE_DUR = F(5.9);
const REVEAL = F(27.2); // "Two thousand dollars" @ 27.26
const ALT = F(32.4); // "Open your owner's manual" @ 32.41
const SCHED = F(34.4); // "Find the maintenance schedule" @ 34.43
const MONITOR = F(36.55); // "oil life monitor" @ 36.59
const PRINT = F(41.7); // "Here's the fine print" @ 41.76
const TOW = F(43.5); // "Towing, short trips" @ 43.54
const OLDER = F(48.85); // "Older cars" @ 48.90
const CHECK = F(50.85); // "Check your oil level" @ 50.87
const ACTION = F(53.8); // "So tonight" @ 53.86
const LOOK = F(54.75); // "look up" @ 54.77
const TWO = F(57.45); // "It takes two minutes" @ 57.46
const OUTRO = F(59.5); // loop line @ 59.55
const LOOP = F(62.6);
const END = F(64.1);

const Short144Oil: React.FC = () => {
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
              { text: 'STICKER: 3,000 MI', color: '#ffffff' },
              { text: 'MANUAL: 7,500', color: TEAL },
            ]}
            subtitle="the oil change"
            y={110}
            size={62}
            warm
          />
        </div>

        <Kicker text="THE SHOP" color={TEAL} y={200} at={SETUP} until={F(21.1)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.3)} />

        {/* hook: sticker vs manual */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.6, hk(THREE)) }}>
              <div style={{ fontSize: 110 }}>🏷️</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>sticker</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: RED }}>3,000</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(SEVENTY)) }}>
              <div style={{ fontSize: 110 }}>📘</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>manual</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: TEAL }}>7,500</div>
            </div>
          </div>
        ) : null}

        {/* what: the shop says it's due */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 150, opacity: Math.max(0.3, r(DUE)) }}>🛢️</div>
            <div style={{ marginTop: 10, opacity: Math.max(0.3, r(DUE)) }}>{chip('oil change due', GOLD, 1, 48)}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, marginTop: 10, opacity: r(EIGHTY) }}>$80</div>
            <div style={{ opacity: r(SAFE) }}>{chip('"better safe than sorry"', MUTED, 1, 40)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('12,000 miles a year', GOLD, 1, 46)}
            {chip('every 3,000: 4 changes · $320', RED, r(FOURX), 44)}
            {chip('manual: ~1.5 changes · $120', TEAL, r(HALF), 44)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: RED, marginTop: 20, opacity: r(YEAR) }}>+$200/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$200 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: MUTED, marginTop: 16 }}>for oil you didn't need yet</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip("open your owner's manual", TEAL, 1, 44)}
              {chip('find the maintenance schedule', TEAL, r(SCHED), 42)}
              {chip('trust the oil life monitor', TEAL, r(MONITOR), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('towing · short trips · extreme heat', GOLD, Math.max(0.3, r(TOW)), 38)}
            {chip('= shorter "severe" schedule', GOLD, r(TOW + 60), 40)}
            {chip('older cars may need more', GOLD, r(OLDER), 42)}
            {chip('check oil level monthly', TEAL, r(CHECK), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip("look up your car's real interval", TEAL, r(LOOK), 42)}
            {chip('it takes two minutes', TEAL, r(TWO), 42)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$200 a year, for ten years. what does the 3,000-mile habit cost?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · follow your manual · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short144Oil;
