import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #124: buying lunch at work (immersive, 63.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short143Lunch',
  durationInSeconds: 63.4,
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

// THE MATH: ($14 - $4) = $10/day x 5 x 50 weeks = $2,500/yr x 10 = $25,000; half the days = $12,500. Illustrative.

const FOURTEEN = F(2.25); // "Fourteen dollars" @ 2.27
const FOUR = F(5.45); // "costs about four" @ 5.47
const SETUP = F(7.0);
const NOON = F(7.05); // "Noon hits" @ 7.06
const TAP = F(9.65); // "Tap your card" @ 9.68
const COST = F(13.0);
const TEN = F(13.5); // "ten dollars a day more" @ 13.53
const WEEK = F(16.05); // "Five days a week" @ 16.07
const FIFTY = F(17.15); // "fifty weeks a year" @ 17.16
const YEAR = F(18.7); // "Twenty five hundred dollars" @ 18.70
const PAUSE_FROM = F(21.35);
const PAUSE_DUR = F(6.4);
const REVEAL = F(27.75); // "Twenty five thousand" @ 27.81
const ALT = F(31.5); // "Pack lunch three days" @ 31.55
const SUNDAY = F(34.95); // "Cook once on Sunday" @ 34.99
const LEFT = F(37.7); // "Leftovers count" @ 37.72
const PRINT = F(39.95); // "Here's the fine print" @ 39.98
const COWORK = F(41.9); // "Lunch with coworkers" @ 41.94
const QUIT = F(46.5); // "You don't have to quit" @ 46.56
const HALF = F(48.05); // "Even packing half the time" @ 48.09
const ACTION = F(52.55); // "So tonight" @ 52.60
const PACK = F(54.3); // "pack tomorrow's lunch" @ 54.37
const ONE = F(56.55); // "Just one day" @ 56.59
const OUTRO = F(59.25); // loop line @ 59.32
const LOOP = F(62.0);
const END = F(63.4);

const Short143Lunch: React.FC = () => {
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
  const total = Math.round(25000 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
              { text: '$14 LUNCH', color: '#ffffff' },
              { text: 'PACKED: $4', color: TEAL },
            ]}
            subtitle="every workday"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="NOON" color={TEAL} y={200} at={SETUP} until={F(21.2)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(39.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.1)} />

        {/* hook: bought vs packed */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.6, hk(FOURTEEN)) }}>
              <div style={{ fontSize: 110 }}>🥡</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>bought</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>$14</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(FOUR)) }}>
              <div style={{ fontSize: 110 }}>🥪</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>packed</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>~$4</div>
            </div>
          </div>
        ) : null}

        {/* what: noon, tap your card */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: '#e6e9ee', lineHeight: 1, opacity: Math.max(0.3, r(NOON)) }}>12:00</div>
            <div style={{ fontSize: 120, marginTop: 20, opacity: Math.max(0.3, r(TAP)) }}>💳</div>
            <div style={{ marginTop: 10, opacity: r(TAP) }}>{chip('tap · $14.00 · approved', RED, 1, 44)}</div>
          </div>
        ) : null}

        {/* cost: $10/day -> $2,500/yr */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('+$10 a day vs packing', RED, Math.max(0.3, r(TEN)), 48)}
            {chip('× 5 days a week', GOLD, r(WEEK), 48)}
            {chip('× 50 weeks a year', GOLD, r(FIFTY), 48)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, marginTop: 20, opacity: r(YEAR) }}>$2,500/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$2,500 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>on lunch</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('pack 3 days, buy 2', TEAL, 1, 46)}
              {chip('cook once on Sunday', TEAL, r(SUNDAY), 46)}
              {chip('leftovers count', TEAL, r(LEFT), 46)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('coworker lunches have value too', GOLD, Math.max(0.3, r(COWORK)), 40)}
            {chip("you don't have to quit", TEAL, r(QUIT), 44)}
            {chip('pack half the time:', TEAL, r(HALF), 44)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL, marginTop: 10, opacity: r(HALF + 30) }}>+$12,500</div>
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip("pack tomorrow's lunch", TEAL, r(PACK), 46)}
            {chip('just one day, to start', TEAL, r(ONE), 42)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$2,500 a year, for ten years. what does buying lunch really cost?" durSec={6.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short143Lunch;
