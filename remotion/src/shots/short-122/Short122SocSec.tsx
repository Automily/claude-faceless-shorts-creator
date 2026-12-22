import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #103: claiming Social Security at 62 (immersive, 62.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short122SocSec',
  durationInSeconds: 62.6,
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

// THE MATH (SSA rules, FRA 67): claim at 62 = 70% of PIA; delayed credits 8%/yr to 70 = 124%.
// PIA $2,000 -> $1,400 at 62, $2,480 at 70. Break-even ~80.4. To 90: $470,400 vs $595,200 (+$124,800).

const BIG = F(3.0); // "Live to ninety" @ 3.01
const SETUP = F(7.85);
const CUT = F(11.65); // "Claim at sixty two" @ 11.69
const LIFE = F(13.95); // "for life" @ 13.99
const WAIT = F(17.0); // "Wait until seventy" @ 17.04
const W70 = F(18.8); // "Twenty four eighty" @ 18.83
const PAUSE_FROM = F(21.3);
const PAUSE_DUR = F(6.9);
const REVEAL = F(28.3); // "Around eighty and a half" @ 28.38
const AFTER = F(30.1); // "Every year you live after" @ 30.13
const NINETY = F(33.9); // "Live to ninety" @ 33.95
const VS = F(36.9); // "versus four seventy" @ 36.96
const PRINT = F(39.05); // "Here's the fine print" @ 39.12
const HEALTH = F(41.35); // "Poor health" @ 41.41
const COUPLES = F(46.7); // "married couples" @ 46.75
const ACTION = F(49.75); // "So pull your real numbers" @ 49.83
const CHOICE = F(54.65); // "Early should be a choice" @ 54.71
const OUTRO = F(58.25); // loop line @ 58.32
const LOOP = F(61.2);
const END = F(62.6);

const Short122SocSec: React.FC = () => {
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

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  // monthly benefit bars
  const bar = (age: string, amt: string, color: string, h: number, op: number, tag = '') => (
    <div style={{ opacity: op, width: 240, textAlign: 'center' }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color }}>{amt}</div>
      <div style={{ height: 330, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <div style={{ width: 150, height: h, borderRadius: '14px 14px 0 0', background: color }} />
      </div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: '#e6e9ee', marginTop: 8 }}>{age}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, height: 30 }}>{tag}</div>
    </div>
  );

  // cumulative lines: claim@62 vs claim@70, ages 62..90
  const W = 760, H = 420;
  const cum62 = (a: number) => Math.max(0, a - 62) * 1400 * 12;
  const cum70 = (a: number) => Math.max(0, a - 70) * 2480 * 12;
  const X = (a: number) => ((a - 62) / 28) * W;
  const Y = (v: number) => H - (v / 600000) * H;
  const draw = EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 40));
  const aMax = 62 + 28 * draw;
  const path = (fn: (a: number) => number) => {
    const pts: string[] = [];
    for (let a = 62; a <= aMax + 0.001; a += 0.5) pts.push(`${X(a).toFixed(1)},${Y(fn(a)).toFixed(1)}`);
    return 'M ' + pts.join(' L ');
  };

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
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'SOCIAL SECURITY AT 62', color: '#ffffff' },
              { text: '−$124,800 BY AGE 90', color: RED },
            ]}
            subtitle="claim early vs wait to 70"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE CUT IS FOR LIFE" color={TEAL} y={200} at={SETUP} until={F(21.1)} />
        <Kicker text="THE CROSSOVER" color={TEAL} y={200} at={REVEAL} until={F(38.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.1)} />

        {/* hook: benefit statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏛️ BENEFIT ESTIMATE</div>
              {row('claim at 62', '$1,400/mo', '#1a1d24')}
              {row('claim at 70', '$2,480/mo', '#1a1d24')}
              {row('lifetime to 90', '−$124,800', '#c0303a', Math.max(0.3, hk(BIG)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: monthly bars */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: whatOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              {bar('AGE 62', '$1,400', RED, 186 * Math.max(r(CUT), 0), Math.max(0.3, r(CUT)), '−30%')}
              {bar('AGE 67', '$2,000', MUTED, 266, 1, 'full benefit')}
              {bar('AGE 70', '$2,480', TEAL, 330 * r(W70), Math.max(0.3, r(WAIT)), '+8%/yr')}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, textAlign: 'center', marginTop: 18, opacity: r(LIFE) }}>cut for life</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>$1,400 from 62</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>$2,480 from 70</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 68, color: GOLD }}>waiting wins at age ?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + ninety: cumulative lines */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 380, opacity: revOp }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, textAlign: 'center' }}>crossover ≈ age 80½</div>
            <svg width={800} height={H + 120} style={{ marginTop: 10 }}>
              <g transform="translate(20 60)">
                <line x1={0} y1={H} x2={W} y2={H} stroke="#3a4250" strokeWidth={3} />
                {[62, 70, 80, 90].map((a) => (
                  <text key={a} x={X(a)} y={H + 44} fill={MUTED} fontSize={28} textAnchor="middle" fontFamily="monospace">{a}</text>
                ))}
                <line x1={X(80.4)} y1={0} x2={X(80.4)} y2={H} stroke={GOLD} strokeWidth={3} strokeDasharray="10 8" opacity={r(REVEAL + 30)} />
                <path d={path(cum62)} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" />
                <path d={path(cum70)} stroke={TEAL} strokeWidth={9} fill="none" strokeLinecap="round" />
                <text x={X(90) - 70} y={Y(595200) - 4} fill={TEAL} fontSize={40} fontWeight={700} fontFamily="sans-serif" textAnchor="end" opacity={r(NINETY)}>$595K</text>
                <text x={X(90) - 6} y={Y(470400) + 100} fill={RED} fontSize={40} fontWeight={700} fontFamily="sans-serif" textAnchor="end" opacity={r(VS)}>$470K</text>
                <text x={X(63)} y={40} fill={RED} fontSize={32} fontWeight={700} fontFamily="sans-serif">claim at 62</text>
                <text x={X(63)} y={80} fill={TEAL} fontSize={32} fontWeight={700} fontFamily="sans-serif">wait to 70</text>
              </g>
            </svg>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#e6e9ee', textAlign: 'center', opacity: r(AFTER) * (1 - r(NINETY)) }}>after that, waiting pays more</div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('poor health or need it now? early can be right', TEAL, Math.max(0.3, r(HEALTH)), 40)}
            {chip('married couples: spousal + survivor math', GOLD, r(COUPLES), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('check your numbers at ssa.gov', TEAL, 1, 50)}
            {chip('early = a choice, not a default', GOLD, r(CHOICE), 48)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$1,400 a month from 62, or $2,480 from 70. at what age does waiting win?" durSec={6.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        FRA 67 example · today's dollars · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short122SocSec;
