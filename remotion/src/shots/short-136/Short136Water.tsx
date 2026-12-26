import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #117: daily bottled water (immersive, 64.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short136Water',
  durationInSeconds: 64.7,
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

// THE MATH: $1.50 x 365 = $547.50/yr; x 10 = $5,475. Filter pitcher + filters ~$70/yr. Illustrative.

const DOLLAR = F(2.5); // "A dollar fifty" @ 2.52
const YEAR = F(5.2); // "five hundred forty eight" @ 5.22
const SETUP = F(8.25);
const GAS = F(9.0); // "gas station" @ 9.02
const WORK = F(10.3); // "one at work" @ 10.32
const GYM = F(11.2); // "one at the gym" @ 11.22
const COST = F(16.1);
const SEVENTY = F(19.0); // "about seventy dollars" @ 19.05
const PAUSE_FROM = F(21.05);
const PAUSE_DUR = F(6.3);
const REVEAL = F(27.35); // "Fifty four hundred seventy five" @ 27.42
const TAP = F(30.25); // "out of your kitchen tap" @ 30.28
const ALT = F(33.8); // "Get a filter pitcher" @ 33.82
const BOTTLE = F(35.15); // "reusable bottle" @ 35.18
const FILL = F(36.85); // "Fill it before you leave" @ 36.88
const PRINT = F(41.15); // "Here's the fine print" @ 41.19
const QUALITY = F(43.0); // "Tap water quality depends" @ 43.02
const REPORT = F(48.0); // "yearly water quality report" @ 48.02
const SAFE = F(51.35); // "if your tap isn't safe" @ 51.37
const ACTION = F(56.4); // "So tomorrow morning" @ 56.44
const DOOR = F(57.5); // "fill a bottle" @ 57.54
const OUTRO = F(60.6); // loop line @ 60.70
const LOOP = F(63.3);
const END = F(64.7);

const Short136Water: React.FC = () => {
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
  const ten = Math.round(5475 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const bottle = (c: string, s = 1) => (
    <svg width={90 * s} height={200 * s} viewBox="0 0 90 200" style={{ display: 'inline-block' }}>
      <rect x={30} y={0} width={30} height={22} rx={4} fill={c} />
      <path d="M 28 22 L 62 22 L 76 56 L 76 190 Q 76 200 66 200 L 24 200 Q 14 200 14 190 L 14 56 Z" fill={c} opacity={0.35} stroke={c} strokeWidth={4} />
      <rect x={14} y={90} width={62} height={50} fill={c} opacity={0.8} />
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
              { text: 'ONE BOTTLE A DAY', color: '#ffffff' },
              { text: '$548 A YEAR', color: RED },
            ]}
            subtitle="the daily bottled water"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="EVERYWHERE" color={TEAL} y={200} at={SETUP} until={F(20.9)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.4)} />

        {/* hook: one bottle, $1.50 -> $548/yr */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 450, opacity: hookOp, textAlign: 'center' }}>
            {bottle('#5ab8e8', 1.6)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#e6e9ee', opacity: Math.max(0.3, hk(DOLLAR)) }}>$1.50 a day</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: Math.max(0.25, hk(YEAR)) }}>= $548 a year</div>
          </div>
        ) : null}

        {/* what: gas station, work, gym */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 100, width: 880, top: 480, opacity: whatOp, display: 'flex', justifyContent: 'center', gap: 30, textAlign: 'center' }}>
            {[['⛽', 'gas station', GAS], ['💼', 'work', WORK], ['🏋️', 'gym', GYM]].map(([e, n, at]) => (
              <div key={n as string} style={{ width: 250, padding: '26px 0', borderRadius: 24, background: '#1d232b', border: `4px solid ${TEAL}`, opacity: Math.max(0.2, r(at as number)) }}>
                <div style={{ fontSize: 90 }}>{e}</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>{n}</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED }}>$1.50</div>
              </div>
            ))}
          </div>
        ) : null}

        {/* cost: pitcher vs a year of bottles */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: costOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>365 bottles</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: RED }}>$548</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, r(SEVENTY)) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>pitcher + filters</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: TEAL }}>~$70</div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$1.50 × 365 days</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${ten.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(TAP) }}>for what comes out of the tap</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('a filter pitcher', TEAL, 1, 46)}
              {chip('a reusable bottle', TEAL, r(BOTTLE), 46)}
              {chip('fill it before you leave', TEAL, r(FILL), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('tap quality depends on where you live', GOLD, Math.max(0.3, r(QUALITY)), 36)}
            {chip('look up your water quality report', TEAL, r(REPORT), 38)}
            {chip('unsafe tap? bottled is worth it', RED, r(SAFE), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tomorrow morning:', GOLD, 1, 46)}
            {chip('fill a bottle before you go', TEAL, r(DOOR), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$1.50 a day, every day, for ten years. what did that water cost you?" durSec={6.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short136Water;
