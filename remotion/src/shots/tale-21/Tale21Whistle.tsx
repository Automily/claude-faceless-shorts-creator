import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #21: Oh, Whistle, and I'll Come to You, My Lad (M. R. James, 1904)
// told by Parkins. Retention rules v2: moonlit room with the sheet-figure upright as frame 0; pause at 18.9s; 65.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale21Whistle',
  durationInSeconds: 65.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const INK = '#0a0e16';
const PALE = '#eef2f8';
const MOON = '#cfe0ff';
const BRONZE = '#d49a4a';
const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const FLOOR = 1180;

const S = {
  hook: [0, 6.5],
  beach: [6.5, 13.4],
  whistle: [13.4, 18.85],
  pause: [18.85, 24.2],
  dunes: [24.2, 29.9],
  morning: [29.9, 37.9],
  night: [37.9, 47.4],
  grope: [47.4, 56.1],
  sea: [56.1, 62.3],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) =>
  Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// ---------------------------------------------------------------------------
// the figure of crumpled sheets: rise 0 = lump on the bed, 1 = sitting/standing
const Sheets: React.FC<{ x: number; y: number; rise: number; f: number; face?: number; arms?: number; collapse?: number; s?: number }> = ({ x, y, rise, f, face = 0, arms = 0, collapse = 0, s = 1 }) => {
  const h = 60 + 360 * rise * (1 - collapse);
  const wob = 6 * Math.sin(f * 0.21) * rise * (1 - collapse);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -150 0 Q -120 ${-h * 0.5} ${-60 + wob} ${-h} Q 0 ${-h - 40 * rise} ${60 + wob} ${-h} Q 120 ${-h * 0.5} 150 0 Z`} fill="#e8eef6" />
      {/* folds */}
      <path d={`M -80 -10 Q -40 ${-h * 0.5} -20 ${-h * 0.8}`} stroke="#b8c4d4" strokeWidth={6} fill="none" opacity={0.8} />
      <path d={`M 70 -10 Q 40 ${-h * 0.45} 30 ${-h * 0.75}`} stroke="#b8c4d4" strokeWidth={6} fill="none" opacity={0.8} />
      {/* arms reaching */}
      {arms > 0.01 ? (
        <>
          <path d={`M -40 ${-h * 0.65} Q ${-160 * arms} ${-h * 0.7} ${-260 * arms} ${-h * 0.6 + 10 * Math.sin(f * 0.3)}`} stroke="#e8eef6" strokeWidth={40} fill="none" strokeLinecap="round" />
          <path d={`M 40 ${-h * 0.65} Q ${-80 * arms} ${-h * 0.55} ${-200 * arms} ${-h * 0.45 + 10 * Math.sin(f * 0.3 + 1)}`} stroke="#dde5ef" strokeWidth={36} fill="none" strokeLinecap="round" />
        </>
      ) : null}
      {/* the crumpled face */}
      <g opacity={face * (1 - collapse)}>
        <path d={`M -40 ${-h + 40} Q -20 ${-h + 70} -36 ${-h + 100}`} stroke="#7a8aa0" strokeWidth={8} fill="none" />
        <path d={`M 36 ${-h + 40} Q 18 ${-h + 72} 30 ${-h + 100}`} stroke="#7a8aa0" strokeWidth={8} fill="none" />
        <path d={`M -30 ${-h + 140} Q 0 ${-h + 120} 30 ${-h + 146}`} stroke="#7a8aa0" strokeWidth={8} fill="none" />
        <ellipse cx={-22} cy={-h + 76} rx={12} ry={18} fill="#1a2232" />
        <ellipse cx={24} cy={-h + 76} rx={12} ry={18} fill="#1a2232" />
      </g>
    </g>
  );
};

const Room: React.FC<{ f: number; day?: boolean; door?: number }> = ({ f, day, door = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={day ? '#8aa0b8' : '#141c2c'} />
    {/* window: moon over the sea */}
    <rect x={380} y={320} width={320} height={420} fill={day ? '#d8e4ee' : '#1c3050'} stroke="#2a2a36" strokeWidth={16} />
    {!day ? <circle cx={600} cy={420} r={54} fill="#f4f8ff" /> : null}
    <rect x={380} y={600} width={320} height={140} fill={day ? '#9ab4c8' : '#2a4a70'} />
    <path d="M 540 320 L 540 740 M 380 530 L 700 530" stroke="#2a2a36" strokeWidth={10} />
    {/* moonlight spill */}
    {!day ? <path d="M 380 740 L 700 740 L 900 1180 L 200 1180 Z" fill={MOON} opacity={0.12} /> : null}
    {/* door on the right */}
    <rect x={900} y={520} width={180} height={660} fill={door > 0.5 ? '#ffe6a8' : '#1a1622'} />
    {/* my bed (left) and the spare bed (right) */}
    <rect x={40} y={1000} width={360} height={140} fill={day ? '#4a3e34' : '#1a1420'} />
    <rect x={40} y={960} width={360} height={50} fill={day ? '#d8d0c4' : '#5a6478'} />
    <rect x={560} y={1000} width={340} height={140} fill={day ? '#4a3e34' : '#1a1420'} />
    <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
  </g>
);

const Man: React.FC<{ x: number; y: number; s?: number; lean?: number; arm?: number; fill?: string }> = ({ x, y, s = 1, lean = 0, arm = 0, fill = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`} fill={fill}>
    <circle cx={0} cy={-300} r={32} />
    <path d="M -46 -262 Q 0 -280 46 -262 L 58 -110 L -58 -110 Z" />
    <rect x={-38} y={-112} width={24} height={112} rx={10} />
    <rect x={14} y={-112} width={24} height={112} rx={10} />
    <g transform={`translate(30 -232) rotate(${-140 * arm + 20})`}><rect x={-9} y={0} width={18} height={110} rx={9} /></g>
  </g>
);

// =============================================================================
const Tale21Whistle: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const loopBack = prog(f, F(62.3), F(63.3));
  const hookOp = Math.max(sceneOp(f, S.hook), loopBack);
  const titleOp = Math.max(1 - prog(f, F(5.7), F(6.4)), prog(f, F(64.4), F(65.8)));

  const label = (text: string, at: number, op: number, color = PALE, y = 380, size = 60) => (
    <text x={540} y={y} fill={color} fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={size} textAnchor="middle" opacity={op * prog(f, F(at), F(at) + 5)} style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.85))' }}>
      {text}
    </text>
  );

  const glint = prog(f, F(12.2), F(12.6));
  const blow = t > 17.7 && t < 18.9 ? prog(f, F(17.7), F(18.9)) : 0;
  const shapeOp = prog(f, F(27.6), F(28.2));
  const tangled = prog(f, F(34.2), F(34.8));
  const stir = EASE(prog(f, F(40.2), F(42.6)));
  const sitUp = EASE(prog(f, F(42.9), F(43.6)));
  const faceOn = prog(f, F(45.3), F(45.8));
  const walk = EASE(prog(f, F(47.6), F(50.4)));
  const door = prog(f, F(51.3), F(51.45));
  const collapse = EASE(prog(f, F(52.7), F(53.4)));
  const throwArc = EASE(prog(f, F(56.4), F(57.6)));
  const splash = prog(f, F(57.5), F(57.7)) * (1 - prog(f, F(57.9), F(58.4)));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the spare bed has sat up ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#24345a" />
          <Room f={f} />
          <rect width={1080} height={1920} fill={MOON} opacity={0.1} />
          <Sheets x={730} y={1010} rise={1} f={f} face={1} />
        </g>

        {/* ---------- THE BEACH: THE WHISTLE ---------- */}
        <g opacity={sceneOp(f, S.beach)}>
          <rect width={1080} height={1920} fill="#5a7898" />
          <rect y={700} width={1080} height={260} fill="#2a4a6a" />
          <rect y={960} width={1080} height={220} fill="#c8b490" />
          <path d="M 120 960 L 120 760 L 180 700 L 240 760 L 240 960 Z M 300 960 L 300 820 L 360 820 L 360 960 Z" fill="#3a3a40" />
          <Man x={620} y={FLOOR - 40} s={0.95} arm={0.4} lean={6} />
          <g opacity={glint}>
            <circle cx={520} cy={1070} r={50} fill={BRONZE} opacity={0.3} />
            <rect x={490} y={1060} width={60} height={16} rx={8} fill={BRONZE} />
          </g>
          {label('A BRONZE WHISTLE', 12.2, 1, '#ffe0b0', 360, 62)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- THE ENGRAVING; I BLOW IT ---------- */}
        <g opacity={sceneOp(f, S.whistle)}>
          <rect width={1080} height={1920} fill="#1a1410" />
          <circle cx={540} cy={800} r={420} fill={BRONZE} opacity={0.08} />
          <g transform="translate(540 820) rotate(-8)">
            <rect x={-360} y={-70} width={720} height={140} rx={70} fill={BRONZE} />
            <rect x={300} y={-40} width={80} height={80} rx={20} fill="#8a5a2a" />
            <circle cx={-250} cy={0} r={22} fill="#5a3a1a" />
            <text x={40} y={14} fill="#5a3a1a" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={38} textAnchor="middle" opacity={prog(f, F(14.9), F(15.4))}>QUIS EST ISTE QUI VENIT</text>
          </g>
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={980} cy={760} r={60 + 160 * ((blow + k / 3) % 1)} fill="none" stroke={PALE} strokeWidth={6} opacity={blow > 0 ? 1 - ((blow + k / 3) % 1) : 0} />
          ))}
          {label('"WHO IS THIS WHO IS COMING?"', 15.0, 1, PALE, 440, 46)}
        </g>

        {/* ---------- PAUSE ---------- */}
        <g opacity={sceneOp(f, S.pause)}>
          <rect width={1080} height={1920} fill="#1a1410" />
          <g transform="translate(540 820) rotate(-8)">
            <rect x={-360} y={-70} width={720} height={140} rx={70} fill={BRONZE} />
            <rect x={300} y={-40} width={80} height={80} rx={20} fill="#8a5a2a" />
            <text x={40} y={14} fill="#5a3a1a" fontFamily={FONT_EDITORIAL} fontWeight={900} fontSize={38} textAnchor="middle">QUIS EST ISTE QUI VENIT</text>
          </g>
        </g>

        {/* ---------- THE DUNES: SOMETHING FOLLOWS ---------- */}
        <g opacity={sceneOp(f, S.dunes)}>
          <rect width={1080} height={1920} fill="#2a3a5a" />
          <circle cx={820} cy={420} r={70} fill="#f4f8ff" opacity={0.85} />
          <path d="M 0 1000 Q 270 900 540 980 T 1080 960 L 1080 1180 L 0 1180 Z" fill="#8a8070" />
          <Man x={760} y={FLOOR - 20} s={0.85} lean={8 + 4 * Math.sin(f * 0.3)} />
          <g opacity={shapeOp * (0.6 + 0.3 * Math.sin(f * 0.2))}>
            <path d={`M 180 1160 Q 200 980 240 940 Q 280 980 300 1160 Z`} fill="#e8eef6" opacity={0.7} />
          </g>
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${((f * 12 + k * 300) % 1300) - 200} ${600 + k * 80} q 60 -20 120 0`} stroke={PALE} strokeWidth={4} fill="none" opacity={0.35} />)}
          {label('THE WIND HOWLS', 24.8, 1 - prog(f, F(27.5), F(27.6)), PALE, 360, 64)}
          {label('SOMETHING FOLLOWS ME', 27.6, 1, MOON, 360, 58)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>

        {/* ---------- MORNING: THE TANGLED SPARE BED ---------- */}
        <g opacity={sceneOp(f, S.morning)}>
          <Room f={f} day />
          <g opacity={1 - tangled}><Sheets x={730} y={1010} rise={0} f={f} /></g>
          <g opacity={tangled}>
            <path d="M 580 1000 Q 640 900 700 980 Q 760 880 820 990 Q 860 920 890 1000 Z" fill="#e8eef6" />
            <path d="M 620 990 Q 680 940 720 990 M 760 980 Q 800 930 840 990" stroke="#a8b4c4" strokeWidth={6} fill="none" />
          </g>
          {label('THE SPARE BED', 30.4, 1 - prog(f, F(34.1), F(34.2)), '#1a2232', 250, 64)}
          {label('TANGLED. EVERY MORNING.', 34.2, 1, '#2a1a2a', 250, 54)}
        </g>

        {/* ---------- NIGHT: IT SITS UP ---------- */}
        <g opacity={sceneOp(f, S.night)}>
          <Room f={f} />
          <Sheets x={730} y={1010} rise={0.15 * stir + 0.85 * sitUp} f={f + (stir < 1 ? Math.sin(f * 0.9) * 3 : 0)} face={faceOn} />
          {label('THE SHEETS ARE MOVING', 40.2, 1 - prog(f, F(42.8), F(42.9)), MOON, 300, 54)}
          {label('IT SITS UP', 42.9, 1 - prog(f, F(45.2), F(45.3)), PALE, 300, 72)}
          {label('A FACE OF CRUMPLED LINEN', 45.3, 1, MOON, 300, 50)}
        </g>

        {/* ---------- IT GROPES TOWARD ME; THE DOOR ---------- */}
        <g opacity={sceneOp(f, S.grope)}>
          <Room f={f} door={door} />
          <rect width={1080} height={FLOOR} fill="#ffe6a8" opacity={0.25 * door} />
          <Sheets x={730 - 300 * walk * (1 - collapse * 0.2)} y={FLOOR} rise={1} f={f} face={1} arms={walk} collapse={collapse} s={1.1} />
          {label('BLIND. GROPING FOR ME.', 47.8, 1 - prog(f, F(51.2), F(51.3)), MOON, 300, 54)}
          {label('THE DOOR CRASHES OPEN', 51.3, 1 - prog(f, F(53.4), F(53.5)), '#ffe6a8', 300, 54)}
          {label('JUST EMPTY SHEETS', 53.5, 1, PALE, 300, 60)}
        </g>

        {/* ---------- INTO THE SEA ---------- */}
        <g opacity={sceneOp(f, S.sea)}>
          <rect width={1080} height={1920} fill="#5a7898" />
          <rect y={760} width={1080} height={420} fill="#2a4a6a" />
          <g transform={`translate(${300 + 500 * throwArc} ${900 - 420 * Math.sin(Math.PI * throwArc) + 80 * throwArc}) rotate(${720 * throwArc})`} opacity={1 - prog(f, F(57.5), F(57.6))}>
            <rect x={-40} y={-10} width={80} height={20} rx={10} fill={BRONZE} />
          </g>
          <ellipse cx={800} cy={990} rx={90 * splash} ry={30 * splash} fill={PALE} opacity={splash} />
          {label('INTO THE SEA', 56.5, 1 - prog(f, F(58.1), F(58.2)), PALE, 360, 70)}
          {label('THE SHEETS NEVER LIE FLAT', 58.2, 1, MOON, 360, 52)}
          <rect x={0} y={FLOOR} width={1080} height={740} fill={INK} />
        </g>
      </svg>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: PALE, letterSpacing: 2, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>OH, WHISTLE,</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, color: MOON, letterSpacing: 2, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>AND I'LL COME TO YOU</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY PARKINS</div>
      </div>

      <Sequence from={F(18.91)} durationInFrames={F(5.2)}>
        <PauseCard title="PAUSE" subtitle="the whistle asks who is coming. would you blow it?" durSec={5.2} accent={BRONZE} y={300} />
      </Sequence>

      <Captions lines={VO} y={1480} accent={MOON} />
      <ProgressBar color={MOON} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#8b8fa5', opacity: 0.7 }}>
        retold from M. R. James, 1904
      </div>
    </AbsoluteFill>
  );
};

export default Tale21Whistle;
