import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #64: "La Llorona" (Mexican folk legend; boy POV)
// Retention rules v2: bright sunset river + woman in white on the bank at frame 0, danger in line 1, pause at 20.17s, 63.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale64Llorona',
  durationInSeconds: 63.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const MOON = '#e8f0ff';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const ICE = '#a8d8ff';
const GOLD = '#ffc93a';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.5],
  setup: [7.5, 12.7],
  gate: [12.7, 26.5],
  closer: [26.5, 32.6],
  lost: [32.6, 38.4],
  pull: [38.4, 44.1],
  grandma: [44.1, 49.3],
  end: [49.3, 56.9],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the weeping woman: white dress, long black hair over the face
const Woman: React.FC<{ x: number; y: number; s?: number; f: number; arm?: number; op?: number }> = ({ x, y, s = 1, f, arm = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(f * 0.08) * 6}) scale(${s})`} opacity={op}>
    <path d={`M -70 0 Q -60 -200 -30 -300 L 30 -300 Q 60 -200 70 0 Q 40 ${12 + Math.sin(f * 0.15) * 8} 0 0 Q -40 ${12 + Math.cos(f * 0.15) * 8} -70 0 Z`} fill="#f2f4f8" opacity={0.92} />
    <ellipse cx={0} cy={-330} rx={38} ry={44} fill="#d8dce4" />
    <path d="M -46 -350 Q 0 -400 46 -350 L 52 -200 Q 0 -230 -52 -200 Z" fill="#0a0a10" />
    {arm > 0 ? (
      <path d={`M 26 -270 Q ${60 + 120 * arm} ${-270 + 40 * arm} ${80 + 200 * arm} ${-240 + 60 * arm}`} stroke="#e8ecf2" strokeWidth={20} fill="none" strokeLinecap="round" />
    ) : null}
  </g>
);

const Reeds: React.FC<{ y: number; f: number; c?: string }> = ({ y, f, c = '#1a3a2a' }) => (
  <g>
    {Array.from({ length: 18 }).map((_, i) => (
      <path key={i} d={`M ${i * 64} ${y} q ${6 + Math.sin(f * 0.06 + i) * 10} -90 ${12 + Math.sin(f * 0.05 + i) * 18} -170`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

// =============================================================================
const Tale64Llorona: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(56.9), F(57.2));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.55 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(59.6), F(60.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const ripple = (k: number) => Math.sin(f * 0.07 + k) * 10;
  const gateShut = prog(f, F(13.9), F(14.5));
  const pauseDim = prog(f, F(20.17), F(20.5)) * (1 - prog(f, F(26.2), F(26.5)));
  const reach = prog(f, F(36.4), F(37.6));
  const slide = prog(f, F(41.0), F(43.0));
  const shriek = prog(f, F(47.6), F(47.8)) * (1 - prog(f, F(48.0), F(48.8)));
  const bruise = prog(f, F(53.1), F(53.8));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright sunset river; the woman in white stands on the far bank */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f0905a" />
          <rect width={1080} height={560} fill="#f8c07a" />
          <circle cx={240} cy={560} r={110} fill="#fff0c0" />
          {[620, 720, 820, 900].map((x, i) => (
            <g key={x}>
              <rect x={x} y={620 - i * 6} width={70} height={60 + i * 6} fill="#c87a4a" />
              <path d={`M ${x - 10} ${622 - i * 6} L ${x + 35} ${590 - i * 6} L ${x + 80} ${622 - i * 6} Z`} fill="#8a3a2a" />
            </g>
          ))}
          <rect x={0} y={680} width={1080} height={120} fill="#7a8a4a" />
          <path d="M 0 800 Q 540 760 1080 800 L 1080 1100 Q 540 1060 0 1100 Z" fill="#5a8ab0" />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${80 + k * 330} ${880 + k * 60 + ripple(k)} q 80 -14 160 0`} stroke="#c8e0f0" strokeWidth={5} fill="none" opacity={0.7} />)}
          <rect x={0} y={1100} width={1080} height={250} fill="#6a7a3a" />
          <Woman x={820} y={800} s={0.5} f={f} />
          <Reeds y={1130} f={f} c="#3a5a2a" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: moonlit river, empty, ripples */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0a1020" />
          <circle cx={860} cy={560} r={80} fill={MOON} />
          <path d="M 0 760 Q 540 720 1080 760 L 1080 1350 L 0 1350 Z" fill="#0e1a30" />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${100 + (k % 3) * 300} ${860 + k * 80 + ripple(k)} q 90 -14 180 0`} stroke={MOON} strokeWidth={4} fill="none" opacity={0.35} />)}
          <rect x={720} y={760} width={120} height={500} fill={MOON} opacity={0.08} />
          {[0, 1].map((k) => <circle key={k} cx={420 + k * 80} cy={1000 + ripple(k + 3)} r={18 + k * 6} fill="none" stroke={MOON} strokeWidth={3} opacity={0.4 * prog(f, F(10.0), F(10.6))} />)}
          <Reeds y={1350} f={f} c="#0a1a12" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GATE + PAUSE: heaven's gate shuts; she turns away toward the river */}
        <g opacity={sceneOp(f, S.gate)}>
          <rect width={1080} height={1350} fill="#1a2440" />
          {[[200, 420], [540, 360], [880, 440], [360, 520], [740, 520]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={200} ry={70} fill="#2a3a5a" />)}
          <g opacity={0.9}>
            <rect x={280} y={300} width={520} height={20} fill={GOLD} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const left = i < 4;
              const off = (left ? -1 : 1) * 130 * (1 - gateShut);
              return <rect key={i} x={300 + i * 64 + off} y={320} width={14} height={420} fill={GOLD} />;
            })}
            <path d="M 280 300 Q 540 180 800 300" stroke={GOLD} strokeWidth={14} fill="none" />
          </g>
          <circle cx={540} cy={500} r={160} fill="#fff6c8" opacity={0.15 * (1 - gateShut)} />
          <Woman x={540 - 160 * prog(f, F(17.0), F(19.5))} y={1150} s={1.0} f={f} />
          <path d="M 0 1180 Q 540 1150 1080 1180 L 1080 1350 L 0 1350 Z" fill="#0e1a30" />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLOSER: night riverbank, her back to me, soaked white dress */}
        <g opacity={sceneOp(f, S.closer)}>
          <rect width={1080} height={1350} fill="#08101e" />
          <circle cx={220} cy={240} r={70} fill={MOON} />
          <path d="M 0 900 Q 540 860 1080 900 L 1080 1350 L 0 1350 Z" fill="#0e1a30" />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${140 + k * 300} ${980 + k * 70 + ripple(k)} q 90 -14 180 0`} stroke={MOON} strokeWidth={4} fill="none" opacity={0.3} />)}
          <Woman x={560} y={1000} s={1.25} f={f} />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={520 + i * 22} cy={1010 + ((f * 3 + i * 20) % 80)} r={4} fill={ICE} opacity={0.7} />)}
          <Reeds y={1350} f={f} c="#0a1a12" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOST: she faces me, hair over her face, reaching out */}
        <g opacity={sceneOp(f, S.lost)}>
          <rect width={1080} height={1350} fill="#060c18" />
          <circle cx={540} cy={620} r={420} fill={MOON} opacity={0.05} />
          <Woman x={480} y={1250} s={2.0} f={f} arm={reach} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PULL: her cold fingers on my small wrist; feet sliding into the mud */}
        <g opacity={sceneOp(f, S.pull)}>
          <rect width={1080} height={1350} fill="#0a0e14" />
          <rect x={0} y={900} width={1080} height={450} fill="#2a2016" />
          <path d={`M 0 ${980 + 40 * slide} Q 540 ${940 + 40 * slide} 1080 ${980 + 40 * slide} L 1080 1350 L 0 1350 Z`} fill="#1a2a3a" opacity={0.9} />
          <g transform={`translate(${-60 * slide} ${30 * slide})`}>
            <rect x={120} y={540} width={520} height={110} rx={50} fill="#c89a78" />
            <g transform="translate(620 595)">
              {[-36, -12, 12, 36].map((fy, i) => <rect key={i} x={-20} y={fy - 12} width={300 - i * 20} height={24} rx={12} fill="#e8ecf2" transform={`rotate(${-6 + i * 4})`} />)}
              <rect x={-60} y={-70} width={140} height={150} rx={50} fill="#e8ecf2" />
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GRANDMA: a lantern on the road; the woman shrieks and lets go */}
        <g opacity={sceneOp(f, S.grandma)}>
          <rect width={1080} height={1350} fill="#08101e" />
          <path d="M 0 700 L 1080 640 L 1080 760 L 0 820 Z" fill="#2a2a30" />
          <g transform="translate(860 660)">
            <circle cx={0} cy={0} r={70} fill="#ffcf70" opacity={0.25} />
            <rect x={-14} y={-20} width={28} height={36} rx={6} fill="#ffcf70" />
            <path d="M -6 16 L -20 120 L 20 120 L 6 16 Z" fill="#1a1a22" />
          </g>
          <path d="M 0 900 Q 540 860 1080 900 L 1080 1350 L 0 1350 Z" fill="#0e1a30" />
          <g transform={`translate(${Math.sin(f * 2.1) * 10 * shriek} 0)`}>
            <Woman x={360} y={1150} s={1.4} f={f} op={1 - prog(f, F(48.3), F(49.0)) * 0.85} />
          </g>
          <rect width={1080} height={1350} fill="#ffffff" opacity={0.25 * shriek} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: morning, my wrist bruised blue, five long thin fingers */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#c8d4e0" />
          <rect x={0} y={0} width={1080} height={420} fill="#e8eef4" />
          <rect x={80} y={560} width={920} height={300} rx={140} fill="#d8a888" />
          <g opacity={bruise}>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={360 + i * 90} y={600} width={46} height={220} rx={23} fill="#4a5a9a" opacity={0.75} />)}
            <rect x={240} y={740} width={150} height={46} rx={23} fill="#4a5a9a" opacity={0.75} transform="rotate(-20 315 763)" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1160, textAlign: 'center', opacity: hookOp * hk(1.39), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>NEVER GO NEAR THE RIVER</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1245, textAlign: 'center', opacity: hookOp * hk(5.81), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#ff5a5a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"AY, MIS HIJOS"</div>
        </>
      ) : null}

      {/* labels */}
      {label('EVERYONE KNEW HER STORY', 7.77, 9.4, PALE, 54)}
      {label('SHE DROWNED HER OWN CHILDREN', 9.66, 12.6, RED, 50)}
      {label('HEAVEN TURNED HER AWAY', 13.04, 14.7, GOLD, 54, 160)}
      {label('"FIND YOUR CHILDREN"', 14.72, 17.0, PALE, 58, 160)}
      {label('SHE WALKS THE RIVERS', 17.08, 20.1, ICE, 58, 160)}
      {label('SOAKED THROUGH', 29.09, 30.0, ICE, 62)}
      {label('HAIR HID HER FACE', 30.07, 32.4, PALE, 60)}
      {label('"ARE YOU LOST, MIJO?"', 34.51, 36.2, PALE, 60, 160)}
      {label('COLD AS RIVER WATER', 39.45, 40.8, ICE, 58)}
      {label('INTO THE MUD', 42.2, 44.0, RED, 64)}
      {label('MY GRANDMOTHER', 45.11, 47.2, GOLD, 62)}
      {label('IT SHRIEKED, AND LET GO', 47.68, 49.2, RED, 56)}
      {label('BRUISED BLUE', 53.19, 54.2, '#3a4a8a', 66, 200)}
      {label('FIVE LONG, THIN FINGERS', 54.23, 56.8, RED, 56, 200)}

      <Sequence from={F(20.17)} durationInFrames={F(6.1)}>
        <PauseCard title="PAUSE" subtitle="you hear a woman crying by the water at night. do you go see if she's okay?" durSec={6.1} accent={ICE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 72, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${ICE}` }}>LA LLORONA</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: ICE, letterSpacing: 8 }}>MEXICAN FOLK LEGEND</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={ICE} />
      <ProgressBar color={ICE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from Mexican folk tradition · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale64Llorona;
