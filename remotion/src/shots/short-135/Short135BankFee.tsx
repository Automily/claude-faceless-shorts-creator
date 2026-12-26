import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #116: checking monthly maintenance fees (immersive, 65.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short135BankFee',
  durationInSeconds: 65.7,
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

// THE MATH: $12/mo maintenance fee x 12 = $144/yr x 10 = $1,440. Illustrative.

const NOTHING = F(3.9); // "didn't buy anything" @ 3.94
const LITTLE = F(5.3); // "too little money" @ 5.35
const SETUP = F(7.35);
const MAINT = F(7.85); // "monthly maintenance fee" @ 7.89
const MIN = F(12.4); // "under a minimum" @ 12.44
const COST = F(15.55);
const DIP = F(15.6); // "Dip under for one day" @ 15.61
const WHOLE = F(17.55); // "the whole month's fee" @ 17.58
const PAUSE_FROM = F(20.2);
const PAUSE_DUR = F(7.4);
const REVEAL = F(27.7); // "Fourteen hundred and forty" @ 27.76
const HOLD = F(30.45); // "To hold your own money" @ 30.50
const ALT = F(32.6); // "Ask your bank how to waive it" @ 32.67
const DEPOSIT = F(35.2); // "a direct deposit" @ 35.22
const NOFEE = F(37.5); // "move to an account with no monthly fee" @ 37.56
const ONLINE = F(40.5); // "Plenty of online banks" @ 40.53
const PRINT = F(44.8); // "Here's the fine print" @ 44.87
const RULES = F(46.55); // "Every bank sets its own rules" @ 46.58
const STUDENT = F(48.95); // "Some waive the fee for students" @ 48.98
const SCHED = F(53.6); // "Read the fee schedule" @ 53.66
const ACTION = F(57.2); // "So tonight" @ 57.25
const WORD = F(59.25); // "the word fee" @ 59.30
const OUTRO = F(60.95); // loop line @ 61.04
const LOOP = F(64.3);
const END = F(65.7);

const Short135BankFee: React.FC = () => {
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
  const total = Math.round(1440 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  // balance line over a month: dips under the $1,500 line for one day
  const W = 760;
  const H = 300;
  const pts = Array.from({ length: 31 }).map((_, d) => {
    const bal = 2100 - d * 14 + Math.sin(d * 0.9) * 120 - (d === 17 ? 560 : d === 16 || d === 18 ? 180 : 0);
    return [(d / 30) * W, H - ((bal - 1000) / 1400) * H] as const;
  });
  const drawn = prog(f, MIN, DIP + 30);
  const lineY = H - ((1500 - 1000) / 1400) * H;
  const path = pts.slice(0, Math.max(2, Math.ceil(drawn * 31))).map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');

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
              { text: 'CHARGED $12', color: '#ffffff' },
              { text: 'FOR HAVING TOO LITTLE', color: RED },
            ]}
            subtitle="the monthly maintenance fee"
            y={110}
            size={62}
            warm
          />
        </div>

        <Kicker text="THE MINIMUM" color={TEAL} y={200} at={SETUP} until={F(20.0)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(44.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.8)} />

        {/* hook: statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>CHECKING · STATEMENT</div>
              {row('purchases', '$0.00', '#1a1d24', Math.max(0.3, hk(NOTHING)))}
              {row('maintenance fee', '−$12.00', '#c0303a')}
              {row('reason', 'low balance', '#c0303a', Math.max(0.3, hk(LITTLE)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: balance line crossing the $1,500 minimum */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 90, width: 900, top: 450, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: Math.max(0.35, r(MAINT)) }}>monthly maintenance fee</div>
            <svg width={W + 80} height={H + 60} viewBox={`-40 -20 ${W + 80} ${H + 60}`} style={{ marginTop: 20, opacity: r(MIN) }}>
              <line x1={0} x2={W} y1={lineY} y2={lineY} stroke={GOLD} strokeWidth={4} strokeDasharray="14 10" />
              <text x={0} y={lineY + 44} textAnchor="start" fontFamily="monospace" fontWeight={700} fontSize={30} fill={GOLD}>$1,500 minimum</text>
              <path d={path} fill="none" stroke={TEAL} strokeWidth={8} strokeLinejoin="round" />
              {drawn > 0.6 ? <circle cx={pts[17][0]} cy={pts[17][1]} r={18} fill="none" stroke={RED} strokeWidth={6} /> : null}
            </svg>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, marginTop: 10, opacity: r(WHOLE) }}>one day under = $12</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$12 × 12 months</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(HOLD) }}>to hold your own money</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('ask how to waive it', TEAL, 1, 46)}
              {chip('often: direct deposit', TEAL, r(DEPOSIT), 44)}
              {chip('or switch to a $0-fee account', TEAL, r(NOFEE), 42)}
              {chip('online banks · credit unions', TEAL, r(ONLINE), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('every bank sets its own rules', GOLD, Math.max(0.3, r(RULES)), 42)}
            {chip('student & linked-savings waivers', TEAL, r(STUDENT), 40)}
            {chip('read the fee schedule, not the ad', RED, r(SCHED), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight: open your statement', GOLD, 1, 46)}
            {chip('search for "fee"', TEAL, r(WORD), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$12 a month, every month, for ten years. what did that checking account cost you?" durSec={7.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative fee · banks vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short135BankFee;
