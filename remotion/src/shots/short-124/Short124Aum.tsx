import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #105: the 1% advisor fee (immersive, 63.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short124Aum',
  durationInSeconds: 63.9,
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

// THE MATH: $100,000 x 1.07^30 = $761,226; with a 1%/yr fee (6% net) x 1.06^30 = $574,349. Fee cost $186,877 (~25%).

const QUARTER = F(6.1); // "takes about a quarter" @ 6.12
const SETUP = F(8.35);
const EVERY = F(11.85); // "One percent of everything" @ 11.89
const UPDOWN = F(14.35); // "whether the market goes up or down" @ 14.38
const START = F(17.3); // "Start with a hundred thousand" @ 17.36
const PAUSE_FROM = F(21.55);
const PAUSE_DUR = F(4.6);
const REVEAL = F(26.15); // "About a hundred eighty seven thousand" @ 26.19
const VS = F(29.1); // "Seven sixty one versus" @ 29.14
const WHY = F(33.05); // "Because the fee comes out of your growth" @ 33.09
const COMPOUND = F(35.7); // "that growth would have compounded" @ 35.74
const PRINT = F(38.6); // "Here's the fine print" @ 38.68
const GOOD = F(40.6); // "A good advisor" @ 40.65
const FLAT = F(46.8); // "flat fee or hourly" @ 46.83
const ACTION = F(50.9); // "So ask yours" @ 50.96
const DECIDE = F(56.55); // "Then decide" @ 56.59
const OUTRO = F(59.05); // loop line @ 59.11
const LOOP = F(62.5);
const END = F(63.9);

const Short124Aum: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, START - 8, START));
  const chartOp = Math.max(prog(f, START, START + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)), prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT)));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const lost = Math.round(186877 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  // growth chart: 7% vs 6% net, 30 years
  const W = 620, H = 440;
  const X = (y: number) => (y / 30) * W;
  const Yv = (v: number) => H - ((v - 100000) / 700000) * H;
  const draw = f < PAUSE_FROM ? EASE_INOUT(prog(f, START + 6, START + 60)) * 0.35 : Math.max(0.35, EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 36)));
  const yMax = 30 * draw;
  const path = (rate: number) => {
    const pts: string[] = [];
    for (let y = 0; y <= yMax + 0.001; y += 0.5) pts.push(`${X(y).toFixed(1)},${Yv(100000 * Math.pow(1 + rate, y)).toFixed(1)}`);
    return 'M ' + pts.join(' L ');
  };
  const gap = r(WHY);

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
              { text: 'THE "JUST 1%" FEE', color: '#ffffff' },
              { text: '−$187K OVER 30 YEARS', color: RED },
            ]}
            subtitle="assets-under-management fee"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="1% OF EVERYTHING" color={TEAL} y={200} at={SETUP} until={F(17.1)} />
        <Kicker text="$100K · 30 YEARS" color={TEAL} y={200} at={START} until={F(38.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.9)} />

        {/* hook: account statement */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>📊 ACCOUNT · ADVISORY FEE</div>
              {row('fee rate', '1.00% / yr', '#1a1d24')}
              {row('without fee, yr 30', '$761,226', '#1a1d24')}
              {row('with fee, yr 30', '$574,349', '#1a1d24')}
              {row('cost of "1%"', '≈ ¼ of it', '#c0303a', Math.max(0.3, hk(QUARTER)))}
            </div>
          </div>
        ) : null}

        {/* what: 1% every year, up or down */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>assets under management</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 170, color: RED, opacity: Math.max(0.3, r(EVERY)) }}>1%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#e6e9ee', opacity: r(EVERY) }}>of everything, every year</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 30, marginTop: 30, opacity: r(UPDOWN) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: TEAL }}>market ▲ fee</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED }}>market ▼ fee</div>
            </div>
          </div>
        ) : null}

        {/* chart: cost setup + reveal */}
        {chartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 360, opacity: chartOp }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: RED, textAlign: 'center', height: 90, opacity: f >= REVEAL - 6 ? 1 : 0 }}>−${lost.toLocaleString('en-US')}</div>
            <svg width={800} height={H + 120}>
              <g transform="translate(20 50)">
                <line x1={0} y1={H} x2={W} y2={H} stroke="#3a4250" strokeWidth={3} />
                {[0, 10, 20, 30].map((y) => (
                  <text key={y} x={X(y)} y={H + 44} fill={MUTED} fontSize={28} textAnchor={y === 0 ? 'start' : y === 30 ? 'end' : 'middle'} fontFamily="monospace">yr {y}</text>
                ))}
                <rect x={X(30) - 10} y={Yv(761226)} width={20} height={Yv(574349) - Yv(761226)} fill={RED} opacity={0.35 * gap} />
                <path d={path(0.07)} stroke={TEAL} strokeWidth={9} fill="none" strokeLinecap="round" />
                <path d={path(0.06)} stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" />
                <text x={X(30) + 14} y={Yv(761226) + 14} fill={TEAL} fontSize={40} fontWeight={700} fontFamily="sans-serif" textAnchor="start" opacity={r(VS)}>$761K</text>
                <text x={X(30) + 14} y={Yv(574349) + 14} fill={RED} fontSize={40} fontWeight={700} fontFamily="sans-serif" textAnchor="start" opacity={r(VS + 30)}>$574K</text>
                <text x={X(1)} y={30} fill={TEAL} fontSize={32} fontWeight={700} fontFamily="sans-serif">7%, no fee</text>
                <text x={X(1)} y={70} fill={RED} fontSize={32} fontWeight={700} fontFamily="sans-serif">6% after 1% fee</text>
              </g>
            </svg>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: GOLD, textAlign: 'center', opacity: Math.max(r(WHY) * (1 - r(COMPOUND)), 0) }}>the fee eats your growth too</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: GOLD, textAlign: 'center', marginTop: -56, opacity: r(COMPOUND) }}>growth that would have compounded</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$100K at 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>30 years, 1% fee</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>fee costs $?</div>
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('good advisor: stops panic selling, saves taxes', TEAL, Math.max(0.3, r(GOOD)), 40)}
            {chip('flat-fee + hourly advisors exist', GOLD, r(FLAT), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('"what do I pay you, in dollars, per year?"', GOLD, 1, 42)}
            {chip('then decide if it\'s worth it', TEAL, r(DECIDE), 48)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$100,000 at 7% for 30 years. how much does a 1% yearly fee cost you?" durSec={4.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · returns not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short124Aum;
