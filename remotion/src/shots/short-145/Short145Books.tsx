import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #126: buying every book vs the library (immersive, 63.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short145Books',
  durationInSeconds: 63.2,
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

// THE MATH: 2 books x $20 = $40/mo x 12 = $480/yr x 10 = $4,800; half from the library = $2,400. Illustrative.

const TWENTY = F(2.3); // "Twenty dollars each" @ 2.33
const FREE = F(3.7); // "Your library card ... free" @ 3.71
const SETUP = F(7.2);
const DROP = F(7.55); // "new release drops" @ 7.58
const BUY = F(8.75); // "tap buy" @ 8.78
const PAPER = F(9.75); // "Paperback or audiobook" @ 9.77
const COST = F(14.0);
const FORTY = F(15.75); // "forty dollars a month" @ 15.79
const YEAR = F(17.95); // "Four hundred eighty" @ 17.97
const PAUSE_FROM = F(20.4);
const PAUSE_DUR = F(5.9);
const REVEAL = F(26.3); // "Four thousand eight hundred" @ 26.37
const ALT = F(30.6); // "Get a library card" @ 30.63
const APP = F(32.45); // "Most libraries lend" @ 32.46
const HOLD = F(36.85); // "Put new releases on hold" @ 36.87
const PRINT = F(39.6); // "Here's the fine print" @ 39.62
const WAIT = F(41.35); // "Popular titles ... waitlist" @ 41.37
const LIC = F(43.8); // "Libraries pay for those licenses" @ 43.80
const REREAD = F(47.8); // "buy the ones you'll reread" @ 47.84
const HALF = F(50.15); // "Even half" @ 50.17
const ACTION = F(54.0); // "So tonight" @ 54.04
const SIGN = F(55.15); // "sign up" @ 55.16
const FIVE = F(57.3); // "Most take five minutes" @ 57.33
const OUTRO = F(59.55); // loop line @ 59.60
const LOOP = F(61.7);
const END = F(63.2);

const Short145Books: React.FC = () => {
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
  const total = Math.round(4800 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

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
              { text: '2 BOOKS × $20', color: '#ffffff' },
              { text: 'LIBRARY: $0', color: TEAL },
            ]}
            subtitle="every month"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="NEW RELEASE" color={TEAL} y={200} at={SETUP} until={F(20.2)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(39.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.4)} />

        {/* hook: bought vs borrowed */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.6, hk(TWENTY)) }}>
              <div style={{ fontSize: 110 }}>📚</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>bought</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>$40</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(FREE)) }}>
              <div style={{ fontSize: 110 }}>🏛️</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>library</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>$0</div>
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 150, opacity: Math.max(0.3, r(DROP)) }}>📖</div>
            <div style={{ marginTop: 10, opacity: Math.max(0.3, r(DROP)) }}>{chip('new release · out now', GOLD, 1, 46)}</div>
            <div style={{ opacity: r(BUY) }}>{chip('buy · $20.00', RED, 1, 50)}</div>
            <div style={{ opacity: r(PAPER) }}>{chip('paperback · ebook · audiobook', MUTED, 1, 40)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('2 books × $20', GOLD, 1, 50)}
            {chip('= $40 a month', RED, r(FORTY), 50)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, marginTop: 20, opacity: r(YEAR) }}>$480/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$480 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>on books</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('get a library card', TEAL, 1, 46)}
              {chip('free app: ebooks + audiobooks', TEAL, r(APP), 42)}
              {chip('put new releases on hold', TEAL, r(HOLD), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('popular titles: waitlist', GOLD, Math.max(0.3, r(WAIT)), 42)}
            {chip('libraries pay · authors get paid', GOLD, r(LIC), 40)}
            {chip("buy the ones you'll reread", TEAL, r(REREAD), 42)}
            {chip('half from the library:', TEAL, r(HALF), 42)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL, marginTop: 10, opacity: r(HALF + 40) }}>+$2,400</div>
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip('sign up for a library card online', TEAL, r(SIGN), 40)}
            {chip('most take five minutes', TEAL, r(FIVE), 42)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$480 a year, for ten years. what does buying every book really cost?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · availability varies by library · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short145Books;
