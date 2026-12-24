import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #109: restocking fees (immersive, 62.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short128Restock',
  durationInSeconds: 62.3,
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

// THE MATH: $600 opened electronics x 15% restocking fee (illustrative) = $90 -> $510 refund.

const KEPT = F(5.2); // "The store kept ninety" @ 5.22
const SETUP = F(7.4);
const ELEC = F(10.4); // "opened electronics" @ 10.42
const PCT = F(11.8); // "around fifteen percent" @ 11.83
const COST = F(14.5);
const OPEN = F(17.3); // "But the box is open" @ 17.34
const FINAL = F(18.6); // "the fee is final" @ 18.61
const PAUSE_FROM = F(21.0);
const PAUSE_DUR = F(5.1);
const REVEAL = F(26.15); // "Five hundred ten" @ 26.19
const GONE = F(27.8); // "Ninety dollars gone" @ 27.86
const ALT = F(31.95); // "Keep the box sealed" @ 31.99
const SIXH = F(35.3); // "all six hundred back" @ 35.36
const EXCH = F(36.9); // "ask for an exchange" @ 36.91
const PRINT = F(40.65); // "Here's the fine print" @ 40.72
const DEFECT = F(42.1); // "Defective items" @ 42.17
const NONE = F(45.2); // "Some stores charge nothing" @ 45.23
const WINDOW = F(47.35); // "return window" @ 47.37
const ACTION = F(50.65); // "So before you tear" @ 50.70
const KEEP = F(54.9); // "keep the receipt" @ 54.96
const OUTRO = F(57.65); // loop line @ 57.70
const LOOP = F(60.9);
const END = F(62.3);

const Short128Restock: React.FC = () => {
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
  const refund = Math.round(510 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 20)));
  const feeSlice = r(PCT);

  // open box with a gadget
  const box = (opened: number, w = 420) => (
    <svg width={w} height={w * 0.8} viewBox="0 0 420 336" style={{ display: 'block', margin: '0 auto' }}>
      <rect x={60} y={120} width={300} height={200} fill="#c8955a" stroke="#8a6030" strokeWidth={6} />
      <rect x={150} y={120} width={120} height={200} fill="#b8854a" />
      <g transform={`rotate(${-50 * opened} 60 120)`}><rect x={60 - 0} y={110} width={150} height={16} fill="#d8a56a" stroke="#8a6030" strokeWidth={4} /></g>
      <g transform={`rotate(${50 * opened} 360 120)`}><rect x={210} y={110} width={150} height={16} fill="#d8a56a" stroke="#8a6030" strokeWidth={4} /></g>
      <g opacity={opened} transform={`translate(0 ${-50 * opened})`}>
        <rect x={150} y={60} width={120} height={90} rx={12} fill="#2a3038" stroke="#8a96a8" strokeWidth={4} />
        <rect x={162} y={72} width={96} height={56} rx={6} fill={TEAL} opacity={0.6} />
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
              { text: 'YOU RETURNED A $600 GIFT', color: '#ffffff' },
              { text: 'THEY KEPT $90', color: RED },
            ]}
            subtitle="the restocking fee"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="RESTOCKING FEE" color={TEAL} y={200} at={SETUP} until={F(20.85)} />
        <Kicker text="YOUR REFUND" color={TEAL} y={200} at={REVEAL} until={F(40.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.5)} />

        {/* hook: return receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>RETURN RECEIPT · OPEN BOX</div>
              {row('item price', '$600.00', '#1a1d24')}
              {row('restocking fee', '-$90.00', '#c0303a', Math.max(0.3, hk(KEPT)))}
              {row('refund', '$510.00', '#1a1d24', Math.max(0.3, hk(KEPT)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: the open box and the 15% slice */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ opacity: Math.max(0.35, r(ELEC)) }}>{box(r(ELEC) * 0.4 + 0.6 * r(OPEN))}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED, opacity: feeSlice, marginTop: 10 }}>~15%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: MUTED, opacity: r(FINAL) }}>opened = fee is final</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$600 gadget</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>15% restocking fee</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you get back $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL, lineHeight: 1 }}>${refund}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, marginTop: 10, opacity: r(GONE) }}>-$90 gone</div>
            <div style={{ display: 'flex', height: 70, borderRadius: 14, overflow: 'hidden', marginTop: 30, opacity: r(GONE) }}>
              <div style={{ width: '85%', background: TEAL }} />
              <div style={{ flex: 1, background: RED }} />
            </div>
            <div style={{ marginTop: 40, opacity: r(ALT) }}>
              {chip('sealed box: usually all $600 back', TEAL, Math.max(0.3, r(SIXH)), 42)}
              {chip('exchange: often no fee', TEAL, r(EXCH), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('defective? usually no fee', TEAL, Math.max(0.3, r(DEFECT)), 42)}
            {chip('some stores charge nothing', TEAL, r(NONE), 42)}
            {chip('return windows can be short', GOLD, r(WINDOW), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('read the return policy first', GOLD, 1, 46)}
            {chip('keep the receipt safe', TEAL, r(KEEP), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="15% restocking fee on a $600 gadget. how much do you get back?" durSec={5.1} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative fee · policies vary by store · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short128Restock;
