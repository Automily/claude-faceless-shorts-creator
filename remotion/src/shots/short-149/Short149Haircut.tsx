import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #130: haircut every 4 vs 6 weeks (immersive, 61.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short149Haircut',
  durationInSeconds: 61.9,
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

// THE MATH: 13 cuts x $40 = $520 vs ~8.7 x $40 = $347 -> ~$175/yr x 10 = $1,750. Illustrative.

const FOUR = F(2.2); // "every four weeks" @ 2.25
const SIX = F(3.75); // "Stretch it to six" @ 3.79
const SETUP = F(7.6);
const BOOK = F(8.15); // "books you for four weeks out" @ 8.19
const SURE = F(10.05); // "You say sure" @ 10.06
const COST = F(13.5);
const THIRTEEN = F(14.55); // "thirteen cuts" @ 14.57
const NINE = F(15.9); // "Every six, about nine" @ 15.92
const YEAR = F(17.3); // "around one seventy five" @ 17.30
const PAUSE_FROM = F(20.15);
const PAUSE_DUR = F(5.9);
const REVEAL = F(26.1); // "Seventeen hundred fifty" @ 26.16
const ALT = F(30.5); // "Book six weeks out" @ 30.55
const GROW = F(33.1); // "a cut that grows out well" @ 33.13
const NECK = F(35.85); // "Tidy the neckline" @ 35.89
const PRINT = F(39.45); // "Here's the fine print" @ 39.46
const FADE = F(41.2); // "Short fades" @ 41.20
const TIP = F(45.2); // "Tip your barber well" @ 45.22
const ASK = F(48.2); // "Just ask if your style can stretch" @ 48.23
const ACTION = F(51.6); // "So at your next cut" @ 51.66
const BOOK6 = F(53.0); // "book the next one for six weeks" @ 53.03
const NOTICE = F(55.25); // "see if anyone notices" @ 55.27
const OUTRO = F(57.8); // loop line @ 57.83
const LOOP = F(60.5);
const END = F(61.9);

const Short149Haircut: React.FC = () => {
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
  const total = Math.round(1750 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
              { text: '$40 CUT', color: '#ffffff' },
              { text: 'EVERY 4 WEEKS?', color: RED },
            ]}
            subtitle="try six"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE CHAIR" color={TEAL} y={200} at={SETUP} until={F(19.9)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(39.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.6)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.6, hk(FOUR)) }}>
              <div style={{ fontSize: 110 }}>💈</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>every</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>4 wks</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(SIX)) }}>
              <div style={{ fontSize: 110 }}>📅</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>every</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>6 wks</div>
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 150, opacity: Math.max(0.3, r(BOOK)) }}>✂️</div>
            <div style={{ marginTop: 10, opacity: Math.max(0.3, r(BOOK)) }}>{chip('"see you in 4 weeks?"', GOLD, 1, 46)}</div>
            <div style={{ opacity: r(SURE) }}>{chip('"sure."', MUTED, 1, 46)}</div>
            <div style={{ opacity: r(SURE + 20) }}>{chip('$40 · booked', RED, 1, 50)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('every 4 wks: 13 cuts · $520', RED, Math.max(0.3, r(THIRTEEN)), 44)}
            {chip('every 6 wks: ~9 cuts · ~$345', TEAL, r(NINE), 44)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: TEAL, marginTop: 20, opacity: r(YEAR) }}>~$175/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>~$175 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>on two weeks of hair</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('book 6 weeks out', TEAL, 1, 46)}
              {chip('a cut that grows out well', TEAL, r(GROW), 44)}
              {chip('tidy the neckline at home', TEAL, r(NECK), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('fades + short styles need trims', GOLD, Math.max(0.3, r(FADE)), 42)}
            {chip('tip your barber well', TEAL, r(TIP), 44)}
            {chip('ask: can my style stretch?', TEAL, r(ASK), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('at your next cut:', GOLD, 1, 46)}
            {chip('book the next for 6 weeks', TEAL, r(BOOK6), 44)}
            {chip('see if anyone notices', TEAL, r(NOTICE), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$175 a year, for ten years. what does that extra trim really cost?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short149Haircut;
