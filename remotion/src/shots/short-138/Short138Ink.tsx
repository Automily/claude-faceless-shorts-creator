import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #119: printer ink (immersive, 63.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short138Ink',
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

// THE MATH: 2 cartridges x $35 = $70 per refill x 4 per year = $280/yr x 5 = $1,400. Illustrative.

const INKLINE = F(2.5); // "The ink to feed it" @ 2.54
const EVERY = F(6.0); // "Every single year" @ 6.01
const SETUP = F(8.0);
const BLACK = F(10.05); // "A black cartridge" @ 10.10
const COLOR = F(11.15); // "a color one" @ 11.19
const EACH = F(12.45); // "thirty five dollars each" @ 12.48
const COST = F(14.85);
const DRY = F(15.45); // "run dry" @ 15.48
const SIT = F(18.75); // "Ink can dry out just sitting there" @ 18.78
const PAUSE_FROM = F(21.7);
const PAUSE_DUR = F(6.7);
const REVEAL = F(28.4); // "Fourteen hundred dollars in ink" @ 28.46
const SIXTY = F(31.0); // "For a sixty dollar printer" @ 31.06
const ALT = F(33.9); // "Look at ink tank printers" @ 33.92
const BOTTLE = F(37.45); // "a bottle refill can last a year" @ 37.48
const LIBRARY = F(40.25); // "print the rare stuff at the library" @ 40.28
const PRINT = F(43.1); // "Here's the fine print" @ 43.14
const OWN = F(44.8); // "push you toward their own cartridges" @ 44.81
const OFF = F(47.25); // "off-brand ink can be hit or miss" @ 47.27
const PERPAGE = F(51.3); // "cost per page matters" @ 51.35
const ACTION = F(54.7); // "So before you buy" @ 54.74
const LOOKUP = F(56.8); // "look up the cost per page" @ 56.83
const OUTRO = F(59.25); // loop line @ 59.32
const LOOP = F(62.0);
const END = F(63.4);

const Short138Ink: React.FC = () => {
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
  const total = Math.round(1400 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const level = 1 - 0.9 * EASE_INOUT(prog(f, DRY, SIT + 20));

  const cart = (c: string, lvl: number, w = 150) => (
    <svg width={w} height={w * 1.3} viewBox="0 0 150 195" style={{ display: 'inline-block' }}>
      <rect x={10} y={10} width={130} height={175} rx={14} fill="#2a2e38" stroke="#4a5060" strokeWidth={5} />
      <rect x={24} y={24 + 140 * (1 - lvl)} width={102} height={140 * lvl} rx={6} fill={c} />
      <rect x={50} y={176} width={50} height={14} fill="#1a1d24" />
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
              { text: 'A $60 PRINTER', color: '#ffffff' },
              { text: '$280 A YEAR IN INK', color: RED },
            ]}
            subtitle="the cartridge trap"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE CARTRIDGES" color={TEAL} y={200} at={SETUP} until={F(21.5)} />
        <Kicker text="FIVE YEARS" color={TEAL} y={200} at={REVEAL} until={F(43.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.1)} />

        {/* hook: printer vs ink per year */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}` }}>
              <div style={{ fontSize: 100 }}>🖨️</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>printer</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: TEAL }}>$60</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.25, hk(INKLINE)) }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, height: 112 }}>{cart('#1a1d24', 1, 70)}{cart('#e05aa0', 1, 70)}</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>ink, per year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: RED }}>~$280</div>
            </div>
          </div>
        ) : null}

        {/* what + cost: two cartridges, $35 each, draining */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 450, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 60 }}>
              <div style={{ opacity: Math.max(0.25, r(BLACK)) }}>
                {cart('#e6e9ee', level, 190)}
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: RED, opacity: r(EACH) }}>$35</div>
              </div>
              <div style={{ opacity: Math.max(0.25, r(COLOR)) }}>
                {cart('#e05aa0', level, 190)}
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: RED, opacity: r(EACH) }}>$35</div>
              </div>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, marginTop: 24, opacity: r(DRY) }}>dry every few months</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: MUTED, opacity: r(SIT) }}>even if you barely print</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>2 × $35, 4 times a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 5 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(SIXTY) }}>in ink, for a $60 printer</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('look at ink tank printers', TEAL, 1, 44)}
              {chip('a refill can last a year+', TEAL, r(BOTTLE), 44)}
              {chip('rare prints? the library', TEAL, r(LIBRARY), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('some push their own cartridges', RED, Math.max(0.3, r(OWN)), 40)}
            {chip('off-brand ink: hit or miss', GOLD, r(OFF), 42)}
            {chip('cost per page > sticker price', TEAL, r(PERPAGE), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('before your next cartridge:', GOLD, 1, 44)}
            {chip('look up the cost per page', TEAL, r(LOOKUP), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="two cartridges, every three months, for five years. what did that printer cost?" durSec={6.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short138Ink;
