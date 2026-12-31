import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #54: new-car depreciation (immersive, 61.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short73Depreciation',
  durationInSeconds: 61.6,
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

// THE MATH (illustrative): $40,000 new, ~20% first-year drop -> $32,000 ($8,000 = ~$22/day).
// Curve is illustrative: 100, 80, 70, 62, 55, 50 % of MSRP by year.
const CURVE = [100, 80, 70, 62, 55, 50];
const FLAT = [100, 90, 83, 77, 72, 68];

const K32 = F(5.9); // "thirty-two thousand" @ 5.92
const NOCRASH = F(7.5); // "You didn't crash it" @ 7.54
const SETUP = F(10.95); // "New cars often lose" @ 10.98
const P20 = F(12.4); // "twenty percent" @ 12.41
const K8 = F(14.6); // "eight thousand dollars" @ 14.65
const DAY = F(16.1); // "twenty-two dollars a day" @ 16.14
const SMELL = F(19.45); // "new car smell" @ 19.50
const PAUSE_FROM = F(22.3);
const PAUSE_DUR = F(4.8);
const BUY = F(27.2); // "Buy the same model" @ 27.24
const YRS23 = F(28.4); // "two or three years old" @ 28.40
const FIRST = F(32.6); // "The first owner paid for it" @ 32.62
const WARR = F(36.25); // "factory warranty" @ 36.29
const CPO = F(38.1); // "certified pre-owned" @ 38.15
const PRINT = F(40.75); // "Here's the fine print" @ 40.80
const VARIES = F(42.3); // "Depreciation varies" @ 42.30
const HOLD = F(46.0); // "hold their value" @ 46.06
const LOOKUP = F(47.8); // "Look it up" @ 47.84
const KEEP = F(51.05); // "keep it longer" @ 51.10
const SLOWS = F(53.15); // "slows down" @ 53.17
const OUTRO = F(56.2); // "Forty thousand dollars." @ 56.22
const LOOP = F(59.8);
const END = F(61.6);

const W = 800;
const H = 420;
const px = (i: number) => (i / 5) * W;
const py = (v: number) => H - ((v - 40) / 60) * H;
const pathOf = (vals: number[], upTo = 5) => {
  const pts: string[] = [];
  for (let i = 0; i <= Math.floor(upTo); i++) pts.push(`${px(i)},${py(vals[i])}`);
  const fr = upTo - Math.floor(upTo);
  if (fr > 0 && Math.floor(upTo) < 5) {
    const a = vals[Math.floor(upTo)];
    const b = vals[Math.floor(upTo) + 1];
    pts.push(`${px(upTo)},${py(a + (b - a) * fr)}`);
  }
  return 'M ' + pts.join(' L ');
};

const Short73Depreciation: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const carOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const dropped = Math.max(loopState, f < SETUP ? r(K32) : 0);
  const crashOp = f < SETUP && loopState < 0.5 ? r(NOCRASH) : 0;

  const chartOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, SMELL - 8, SMELL));
  const chart2Op = prog(f, BUY - 4, BUY + 6) * (1 - prog(f, F(35.0), F(35.2)));
  const chart3Op = prog(f, PRINT, PRINT + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const smellOp = prog(f, SMELL, SMELL + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const warrOp = prog(f, F(35.1), F(35.4)) * (1 - prog(f, PRINT - 8, PRINT));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const axis = (
    <g>
      <line x1={0} y1={H} x2={W} y2={H} stroke="#2a323d" strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <text key={i} x={px(i)} y={H + 40} textAnchor="middle" fontFamily={FONT_MONO} fontWeight={700} fontSize={26} fill={MUTED}>
          {i === 0 ? 'new' : `yr ${i}`}
        </text>
      ))}
    </g>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2430" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$40,000 NEW CAR', color: '#ffffff' },
              { text: '1 YEAR LATER: $32,000', color: RED },
            ]}
            subtitle="no crash. it just got older."
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="THE FIRST-YEAR DROP" color={RED} y={200} at={SETUP} until={F(22.0)} />
        <Kicker text="LET SOMEONE ELSE TAKE IT" color={TEAL} y={200} at={BUY} until={F(40.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(56.0)} />

        {/* hook: the car and its sticker */}
        {carOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: W, top: 520, opacity: carOp, textAlign: 'center' }}>
            <div style={{ fontSize: 260, lineHeight: 1 }}>🚗</div>
            <div style={{ marginTop: 20, display: 'inline-block', background: '#f4f1ea', borderRadius: 14, padding: '20px 40px', transform: 'rotate(-3deg)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#55606e' }}>{dropped > 0.5 ? 'WORTH AFTER 1 YEAR' : 'STICKER PRICE'}</div>
              <div style={{ position: 'relative', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: dropped > 0.5 ? '#c8323f' : '#1a1f26' }}>
                {dropped > 0.5 ? '$32,000' : '$40,000'}
              </div>
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: crashOp }}>no crash. just older.</div>
          </div>
        ) : null}

        {/* chart 1: first-year drop */}
        {chartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 560, opacity: chartOp }}>
            <svg width={W} height={H + 60} style={{ overflow: 'visible' }}>
              {axis}
              <path d={pathOf(CURVE, 5 * EASE_INOUT(prog(f, SETUP, P20 + 20)))} fill="none" stroke={MUTED} strokeWidth={8} strokeLinecap="round" />
              <path d={`M ${px(0)} ${py(100)} L ${px(1)} ${py(80)}`} fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={r(P20)} />
              <text x={px(1) + 20} y={py(80) - 30} fontFamily={FONT_DISPLAY} fontWeight={700} fontSize={64} fill={RED} opacity={r(P20)}>−20%</text>
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 30, width: W }}>
              <div style={{ textAlign: 'center', opacity: r(K8) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED }}>−$8,000</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>first year</div>
              </div>
              <div style={{ textAlign: 'center', opacity: r(DAY) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD }}>~$22</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>a day, parked</div>
              </div>
            </div>
          </div>
        ) : null}

        {smellOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: W, top: 640, opacity: smellOp, textAlign: 'center' }}>
            <div style={{ fontSize: 170 }}>✨🚗✨</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: '#e6e9ee' }}>that new car smell</div>
          </div>
        ) : null}

        {/* chart 2: buy at 2-3 years */}
        {chart2Op > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 560, opacity: chart2Op }}>
            <svg width={W} height={H + 60} style={{ overflow: 'visible' }}>
              <rect x={px(0)} y={0} width={px(2)} height={H} fill={RED} opacity={0.18 * r(FIRST)} />
              <rect x={px(2)} y={0} width={px(1)} height={H} fill={TEAL} opacity={0.22 * r(YRS23)} />
              {axis}
              <path d={pathOf(CURVE)} fill="none" stroke={MUTED} strokeWidth={8} strokeLinecap="round" />
              <circle cx={px(2.5)} cy={py(66)} r={18} fill={TEAL} opacity={r(YRS23)} />
              <text x={px(2.5)} y={py(66) - 40} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={700} fontSize={50} fill={TEAL} opacity={r(YRS23)}>buy here</text>
              <text x={px(1)} y={H - 30} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={32} fill={RED} opacity={r(FIRST)}>first owner pays</text>
            </svg>
          </div>
        ) : null}

        {warrOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: W, top: 600, opacity: warrOp }}>
            {[
              { t: 'factory warranty left? 🔧', at: WARR, c: TEAL },
              { t: 'certified pre-owned warranty ✓', at: CPO, c: GOLD },
            ].map((x) => (
              <div key={x.t} style={{ opacity: r(x.at), marginTop: 28, padding: '26px 28px', borderRadius: 18, border: `3px solid ${x.c}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: x.c, textAlign: 'center' }}>{x.t}</div>
            ))}
          </div>
        ) : null}

        {/* chart 3: varies by model; keep it longer */}
        {chart3Op > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 560, opacity: chart3Op }}>
            <svg width={W} height={H + 60} style={{ overflow: 'visible' }}>
              {axis}
              <path d={pathOf(CURVE)} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={r(VARIES)} />
              <path d={pathOf(FLAT, 5 * prog(f, HOLD - 10, HOLD + 20))} fill="none" stroke={TEAL} strokeWidth={8} strokeLinecap="round" />
              <text x={W} y={py(68) - 20} textAnchor="end" fontFamily={FONT_BODY} fontWeight={700} fontSize={32} fill={TEAL} opacity={r(HOLD)}>holds value</text>
              <text x={W} y={py(50) + 44} textAnchor="end" fontFamily={FONT_BODY} fontWeight={700} fontSize={32} fill={RED} opacity={r(VARIES)}>drops fast</text>
              {[3, 4].map((i) => (
                <circle key={i} cx={px(i + 0.5)} cy={py((CURVE[i] + CURVE[i + 1]) / 2)} r={14} fill={GOLD} opacity={r(SLOWS)} />
              ))}
            </svg>
            <div style={{ width: W, textAlign: 'center', marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(LOOKUP) * (1 - r(KEEP)) }}>look up the model 🔎</div>
            <div style={{ width: W, textAlign: 'center', marginTop: -70, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: r(KEEP) }}>keep it longer: the drop slows</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="what if someone else took that first $8,000 hit?" durSec={4.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative curve · varies by model & market · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short73Depreciation;
