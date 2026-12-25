import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #67: "The Bell Witch" (Tennessee legend, 1817; Bell son POV)
// Retention rules v2: bright sunny log farmhouse + claw marks at frame 0, danger in line 1, pause at 20.41s, 63.8s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale67BellWitch',
  durationInSeconds: 63.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const CANDLE = '#ffcf70';
const GHOST = '#b8c8ff';
const NIGHT = '#08070a';

const S = {
  hook: [0, 8.7],
  setup: [8.7, 13.8],
  voice: [13.8, 26.9],
  kate: [26.9, 33.9],
  father: [33.9, 41.2],
  vial: [41.2, 49.0],
  end: [49.0, 57.7],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const Logs: React.FC<{ x: number; y: number; w: number; h: number; c1: string; c2: string }> = ({ x, y, w, h, c1, c2 }) => (
  <g>
    {Array.from({ length: Math.ceil(h / 44) }).map((_, i) => (
      <rect key={i} x={x} y={y + i * 44} width={w} height={40} rx={18} fill={i % 2 ? c1 : c2} />
    ))}
  </g>
);

const Rings: React.FC<{ x: number; y: number; f: number; c?: string; op?: number }> = ({ x, y, f, c = GHOST, op = 1 }) => (
  <g opacity={op}>
    {[0, 1, 2, 3].map((i) => {
      const k = ((f + i * 18) % 72) / 72;
      return <circle key={i} cx={x} cy={y} r={30 + k * 260} fill="none" stroke={c} strokeWidth={5} opacity={(1 - k) * 0.6} />;
    })}
  </g>
);

// =============================================================================
const Tale67BellWitch: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(57.6), F(57.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.75 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(60.8), F(61.8)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const scratch = Math.max(early, loopIn, hk(2.41));
  const blanket = t < 8.75 ? EASE(prog(f, F(5.09), F(6.4))) : 0; // back on the bed for the loop frame
  const chain = prog(f, F(12.1), F(13.7));
  const pauseDim = prog(f, F(20.41), F(20.7)) * (1 - prog(f, F(26.6), F(26.9)));
  const flicker = 0.85 + Math.sin(f * 0.9) * 0.08 + Math.sin(f * 2.3) * 0.05;
  const laugh = prog(f, F(38.85), F(39.2));
  const vialIn = prog(f, F(44.0), F(44.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright sunny Tennessee log farmhouse, claw marks on the logs, a window with a bed */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#9ad0f4" />
          <circle cx={900} cy={180} r={80} fill="#fff4b0" />
          <rect x={0} y={1000} width={1080} height={350} fill="#7ab05a" />
          <path d="M 0 1000 Q 300 960 600 990 T 1080 980 L 1080 1010 L 0 1010 Z" fill="#6aa04a" />
          <path d="M 120 560 L 540 300 L 960 560 Z" fill="#6a4a3a" />
          <Logs x={160} y={560} w={760} h={440} c1="#a8754a" c2="#94643e" />
          <rect x={470} y={820} width={140} height={180} fill="#4a2e1e" />
          <rect x={220} y={640} width={200} height={160} fill="#2a3a4a" stroke="#5a3a2a" strokeWidth={10} />
          <g>
            <rect x={240} y={730} width={160} height={50} fill="#d8c8a8" />
            <ellipse cx={265} cy={722} rx={18} ry={14} fill="#e8d0b8" />
            <rect x={240 + 110 * blanket} y={715} width={150} height={40} rx={8} fill="#c84a3a" transform={`rotate(${12 * blanket} 320 735)`} />
          </g>
          <g opacity={scratch} stroke="#3a1a0e" strokeWidth={7} strokeLinecap="round">
            {[0, 1, 2, 3].map((i) => <line key={i} x1={680 + i * 28} y1={600} x2={720 + i * 28} y2={760} />)}
            {[0, 1, 2].map((i) => <line key={i} x1={760 + i * 26} y1={830} x2={800 + i * 26} y2={940} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: dark cabin interior, gnaw marks, a chain dragging across the floor */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0c0806" />
          <Logs x={0} y={0} w={1080} h={1000} c1="#2a1c12" c2="#241810" />
          <rect x={0} y={1000} width={1080} height={350} fill="#1a120c" />
          <g transform="translate(160 520)">
            <rect x={-10} y={0} width={20} height={70} fill="#3a2a1a" />
            <rect x={-22} y={-50} width={44} height={56} rx={8} fill={CANDLE} opacity={flicker} />
            <circle cx={0} cy={-20} r={120} fill={CANDLE} opacity={0.1 * flicker} />
          </g>
          <g opacity={prog(f, F(10.8), F(11.3))}>
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${640 + i * 30} 400 q 10 30 0 60`} stroke="#0a0604" strokeWidth={10} fill="none" />)}
          </g>
          <g transform={`translate(${900 - 760 * chain} 1120)`}>
            {Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={i * 38} cy={Math.sin(i + f * 0.3) * 4} rx={22} ry={12} fill="none" stroke="#8a8a8a" strokeWidth={7} />)}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* VOICE + PAUSE: rings from the dark corner, hymn notes, father in his chair */}
        <g opacity={sceneOp(f, S.voice)}>
          <rect width={1080} height={1350} fill="#0a0810" />
          <Logs x={0} y={0} w={1080} h={1000} c1="#1a1420" c2="#16121c" />
          <rect x={0} y={1000} width={1080} height={350} fill="#120e14" />
          <Rings x={820} y={300} f={f} />
          {[0, 1, 2].map((i) => {
            const k = ((f + i * 22) % 66) / 66;
            return <text key={i} x={760 - k * 260 + i * 40} y={360 + k * 120} fontSize={60} fill={GHOST} opacity={prog(f, F(15.6), F(16.0)) * (1 - prog(f, F(17.8), F(18.2))) * (1 - k)}>♪</text>;
          })}
          <g transform="translate(360 1100)">
            <circle cx={0} cy={-200} r={260} fill={CANDLE} opacity={0.07} />
            <rect x={-110} y={-220} width={220} height={240} rx={20} fill="#5a3a26" />
            <ellipse cx={0} cy={-280} rx={50} ry={56} fill="#2e2420" stroke="#6a5a4a" strokeWidth={4} />
            <path d="M -80 -220 Q 0 -260 80 -220 L 90 0 L -90 0 Z" fill="#2e2420" stroke="#6a5a4a" strokeWidth={4} />
          </g>
          <g opacity={prog(f, F(18.2), F(18.7))}>
            <line x1={420} y1={820} x2={760} y2={380} stroke={RED} strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* KATE: neighbors with lanterns gather outside; a general's carriage */}
        <g opacity={sceneOp(f, S.kate)}>
          <rect width={1080} height={1350} fill="#0a1020" />
          {[[200, 160], [500, 110], [860, 200], [700, 300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" />)}
          <rect x={0} y={880} width={1080} height={470} fill="#1a2214" />
          <g transform="translate(540 880) scale(0.9)">
            <path d="M -300 0 L -300 -260 L 0 -440 L 300 -260 L 300 0 Z" fill="#1a120c" />
            <rect x={-200} y={-200} width={90} height={80} fill={CANDLE} opacity={0.6 * flicker} />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${110 + i * 150} ${1150 + (i % 2) * 40})`}>
              <ellipse cx={0} cy={-120} rx={26} ry={30} fill="#0a0806" />
              <path d="M -40 0 L -30 -95 L 30 -95 L 40 0 Z" fill="#0a0806" />
              <circle cx={44} cy={-70} r={14} fill={CANDLE} opacity={flicker} />
              <circle cx={44} cy={-70} r={46} fill={CANDLE} opacity={0.12 * flicker} />
            </g>
          ))}
          <g opacity={prog(f, F(31.0), F(31.5))} transform={`translate(${880 + 120 * prog(f, F(32.1), F(33.8))} 1000)`}>
            <rect x={-90} y={-80} width={180} height={90} rx={14} fill="#2a1a10" />
            <circle cx={-55} cy={20} r={34} fill="none" stroke="#5a4a3a" strokeWidth={8} />
            <circle cx={55} cy={20} r={34} fill="none" stroke="#5a4a3a" strokeWidth={8} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FATHER: sickbed by candlelight; the voice laughs */}
        <g opacity={sceneOp(f, S.father)}>
          <rect width={1080} height={1350} fill="#0c0806" />
          <Logs x={0} y={0} w={1080} h={1000} c1="#2a1c12" c2="#241810" />
          <rect x={0} y={1000} width={1080} height={350} fill="#1a120c" />
          <rect x={200} y={820} width={680} height={200} rx={20} fill="#4a3424" />
          <rect x={220} y={760} width={640} height={90} rx={20} fill="#d8ccb8" />
          <ellipse cx={300} cy={760} rx={70} ry={50} fill="#e8e0d0" />
          <ellipse cx={310} cy={730} rx={46} ry={40} fill="#c8a890" />
          <g transform="translate(940 700)">
            <rect x={-12} y={0} width={24} height={80} fill="#e8e0d0" />
            <ellipse cx={0} cy={-14} rx={10} ry={20} fill={CANDLE} opacity={flicker} />
            <circle cx={0} cy={-10} r={140} fill={CANDLE} opacity={0.1 * flicker} />
          </g>
          <g opacity={laugh}>
            <Rings x={720} y={460} f={f} c={RED} />
            {['HA', 'HA', 'HA'].map((h, i) => (
              <text key={i} x={520 + i * 150} y={480 + Math.sin(f * 0.3 + i) * 20} fontFamily="serif" fontSize={64} fontWeight={700} fill={RED} opacity={0.7}>{h}</text>
            ))}
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* VIAL: an open cabinet, a small vial of dark liquid nobody put there */}
        <g opacity={sceneOp(f, S.vial)}>
          <rect width={1080} height={1350} fill="#0a0806" />
          <rect x={200} y={300} width={680} height={860} fill="#3a2618" stroke="#2a1a10" strokeWidth={16} />
          <rect x={230} y={330} width={620} height={800} fill="#140c08" />
          {[560, 800].map((y) => <rect key={y} x={230} y={y} width={620} height={18} fill="#3a2618" />)}
          {[300, 380, 700, 760].map((x, i) => <rect key={i} x={x} y={i < 2 ? 470 : 710} width={50} height={i < 2 ? 90 : 90} rx={10} fill="#4a3a2a" opacity={0.6} />)}
          <g opacity={vialIn} transform="translate(540 700)">
            <circle cx={0} cy={-40} r={110} fill={CANDLE} opacity={0.08} />
            <rect x={-22} y={-110} width={44} height={20} rx={4} fill="#8a6a4a" />
            <rect x={-30} y={-90} width={60} height={110} rx={14} fill="#c8d8e8" opacity={0.5} />
            <rect x={-26} y={-50} width={52} height={66} rx={10} fill="#1a0a10" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: December grave in the snow; the voice sings */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#1a2030" />
          <rect x={0} y={900} width={1080} height={450} fill="#c8d0dc" />
          <path d="M 400 980 L 400 720 Q 540 620 680 720 L 680 980 Z" fill="#6a6e78" />
          <text x={540} y={800} textAnchor="middle" fontFamily="serif" fontSize={40} fontWeight={700} fill="#2a2e38">JOHN BELL</text>
          <text x={540} y={860} textAnchor="middle" fontFamily="serif" fontSize={36} fill="#2a2e38">1820</text>
          <rect x={360} y={970} width={360} height={60} rx={16} fill="#5a4a3a" />
          {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 71 + f * 2) % 900} r={3} fill="#fff" opacity={0.6} />)}
          {[0, 1, 2, 3].map((i) => {
            const k = ((f + i * 20) % 80) / 80;
            return <text key={i} x={300 + i * 140} y={620 - k * 300} fontSize={64} fill={GHOST} opacity={prog(f, F(55.2), F(55.6)) * (1 - k)}>♪</text>;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.41), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>SCRATCHING ON THE WALLS</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.09), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>IT PULLED THE BLANKETS OFF</div>
        </>
      ) : null}

      {/* labels */}
      {label('GNAWING IN THE LOGS', 10.84, 12.1, PALE, 58, 220)}
      {label('CHAINS DRAGGING', 12.15, 13.7, RED, 62, 220)}
      {label('IT LEARNED TO TALK', 14.85, 18.1, GHOST, 60, 160)}
      {label('IT HATED MY FATHER', 18.22, 20.3, RED, 60, 160)}
      {label('IT CALLED ITSELF KATE', 28.03, 30.9, GHOST, 56, 260)}
      {label('EVEN A GENERAL', 31.03, 33.8, CANDLE, 60, 260)}
      {label('MY FATHER GREW SICK', 35.09, 38.7, PALE, 58, 160)}
      {label('THE VOICE LAUGHED', 38.85, 41.1, RED, 60, 160)}
      {label('A SMALL VIAL', 44.11, 46.7, PALE, 62, 180)}
      {label('NONE OF US PUT IT THERE', 46.78, 48.9, RED, 54, 180)}
      {label('"A BIG DOSE"', 52.69, 55.1, RED, 76, 260)}
      {label('IT SANG AT HIS FUNERAL', 55.25, 57.6, GHOST, 54, 260)}

      <Sequence from={F(20.41)} durationInFrames={F(6.2)}>
        <PauseCard title="PAUSE" subtitle="a voice in your house says it hates your father. do you stay, or do you run?" durSec={6.2} accent={GHOST} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 72, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${GHOST}` }}>THE BELL WITCH</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GHOST, letterSpacing: 8 }}>TENNESSEE, 1817</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={GHOST} />
      <ProgressBar color={GHOST} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from American folk legend · public domain
      </div>
    </AbsoluteFill>
  );
};

const EASE = (x: number) => x * x * (3 - 2 * x);

export default Tale67BellWitch;
