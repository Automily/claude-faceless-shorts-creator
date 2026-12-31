import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #118: eyeglasses at the eye doctor vs online (immersive, 65.3s)
// =============================================================================
export const compositionConfig = {
  id: 'Short137Glasses',
  durationInSeconds: 65.3,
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

// THE MATH: ($400 - $80) = $320 per pair x 10 pairs (every 2 years for 20 years) = $3,200. Illustrative.

const ONLINE = F(6.05); // "Often about eighty" @ 6.08
const SETUP = F(8.3);
const WALL = F(9.4); // "frames are right there on the wall" @ 9.43
const CARD = F(13.3); // "hand over your card" @ 13.33
const COST = F(15.5);
const RULES = F(17.6); // "Federal rules say" @ 17.61
const RX = F(19.9); // "give you your prescription" @ 19.95
const PAUSE_FROM = F(21.65);
const PAUSE_DUR = F(8.8);
const REVEAL = F(30.5); // "Thirty two hundred" @ 30.58
const CONV = F(33.5); // "where they were convenient" @ 33.53
const ALT = F(35.7); // "Ask for your prescription" @ 35.72
const PD = F(37.4); // "pupillary distance" @ 37.41
const COMPARE = F(39.65); // "compare prices online" @ 39.68
const PRINT = F(42.7); // "Here's the fine print" @ 42.73
const COMPLEX = F(44.5); // "Strong or complex prescriptions" @ 44.55
const INS = F(50.3); // "if your vision insurance" @ 50.32
const CHECK = F(54.35); // "Check before you buy" @ 54.39
const ACTION = F(56.25); // "So at your next eye exam" @ 56.31
const COPY = F(58.05); // "ask for a copy" @ 58.06
const OUTRO = F(60.55); // loop line @ 60.62
const LOOP = F(63.9);
const END = F(65.3);

const Short137Glasses: React.FC = () => {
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
  const total = Math.round(3200 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const specs = (c: string, s = 1) => (
    <svg width={260 * s} height={100 * s} viewBox="0 0 260 100" style={{ display: 'block', margin: '0 auto' }}>
      <circle cx={70} cy={55} r={42} fill="rgba(180,220,255,0.15)" stroke={c} strokeWidth={8} />
      <circle cx={190} cy={55} r={42} fill="rgba(180,220,255,0.15)" stroke={c} strokeWidth={8} />
      <path d="M 112 50 Q 130 36 148 50" stroke={c} strokeWidth={7} fill="none" />
      <line x1={28} y1={45} x2={4} y2={30} stroke={c} strokeWidth={7} />
      <line x1={232} y1={45} x2={256} y2={30} stroke={c} strokeWidth={7} />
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
              { text: '$400 GLASSES', color: '#ffffff' },
              { text: 'SAME RX: ~$80', color: RED },
            ]}
            subtitle="the eye doctor's frame wall"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE FRAME WALL" color={TEAL} y={200} at={SETUP} until={F(21.5)} />
        <Kicker text="20 YEARS" color={TEAL} y={200} at={REVEAL} until={F(42.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.4)} />

        {/* hook: office vs online */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}` }}>
              {specs(RED, 1.1)}
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 10 }}>eye doctor</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: RED }}>$400</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(ONLINE)) }}>
              {specs(TEAL, 1.1)}
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, marginTop: 10 }}>online</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: TEAL }}>~$80</div>
            </div>
          </div>
        ) : null}

        {/* what: the frame wall */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ padding: '26px 0', borderRadius: 24, background: '#2a2420', border: '6px solid #5a4636', opacity: Math.max(0.3, r(WALL)) }}>
              {[0, 1, 2].map((row) => (
                <div key={row} style={{ display: 'flex', justifyContent: 'center', gap: 20, margin: '14px 0' }}>
                  {[0, 1, 2].map((c) => <div key={c}>{specs(['#e6e9ee', GOLD, TEAL][(row + c) % 3], 0.85)}</div>)}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 30, opacity: r(CARD) }}>{chip('pick a pair · hand over your card', RED, 1, 42)}</div>
          </div>
        ) : null}

        {/* cost: the prescription is yours */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: costOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', opacity: Math.max(0.35, r(RX)) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>EYEGLASS PRESCRIPTION</div>
              {row('OD (right)', '−2.25', '#1a1d24')}
              {row('OS (left)', '−2.00', '#1a1d24')}
              {row('yours to keep', '✓', '#1f8a5a')}
            </div>
            <div style={{ marginTop: 34, textAlign: 'center', opacity: r(RULES) }}>{chip('federal rule: they must hand it over', TEAL, 1, 36)}</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$320 more per pair</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 pairs (20 years)</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(CONV) }}>for convenience</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('ask for your prescription', TEAL, 1, 46)}
              {chip('+ your pupillary distance (PD)', TEAL, r(PD), 42)}
              {chip('compare prices online', TEAL, r(COMPARE), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('complex Rx / progressives: fit in person', GOLD, Math.max(0.3, r(COMPLEX)), 36)}
            {chip('insurance may favor the store', TEAL, r(INS), 42)}
            {chip('check before you buy', RED, r(CHECK), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('at your next eye exam:', GOLD, 1, 46)}
            {chip('ask for a copy of your Rx', TEAL, r(COPY), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$320 more per pair, a new pair every 2 years, for 20 years. what does it add up to?" durSec={8.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not medical advice
      </div>
    </AbsoluteFill>
  );
};

export default Short137Glasses;
