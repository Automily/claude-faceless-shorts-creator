import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #60: "Tailypo" (Appalachian folk tale; hunter POV)
// Retention rules v2: bright twilight cabin + long-tailed creature slipping in at frame 0, danger in line 1, pause at 21.53s, 64.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale60Tailypo',
  durationInSeconds: 64.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const EYE = '#ffe04a';

const S = {
  hook: [0, 7.2],
  setup: [7.2, 13.3],
  voice: [13.3, 21.2],
  pause: [21.2, 26.5],
  dogs: [26.5, 31.2],
  next: [31.2, 38.0],
  last: [38.0, 43.5],
  bed: [43.5, 50.3],
  end: [50.3, 57.3],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the creature: low black body, yellow eyes, tail (or a stump)
const Critter: React.FC<{ x: number; y: number; s?: number; f: number; tail?: boolean; flip?: boolean }> = ({ x, y, s = 1, f, tail = true, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {tail ? (
      <path d={`M 90 0 Q 220 ${-80 + Math.sin(f * 0.15) * 30} 300 ${-20 + Math.sin(f * 0.12) * 40} Q 360 ${10 + Math.sin(f * 0.1) * 30} 400 -40`} stroke="#0a0a0c" strokeWidth={26} fill="none" strokeLinecap="round" />
    ) : (
      <rect x={84} y={-16} width={30} height={26} rx={8} fill="#5a1a1a" />
    )}
    <ellipse cx={0} cy={0} rx={110} ry={56} fill="#0a0a0c" />
    <ellipse cx={-110} cy={-30} rx={56} ry={44} fill="#0a0a0c" />
    <path d="M -130 -64 L -120 -100 L -100 -66 Z M -96 -66 L -80 -98 L -72 -60 Z" fill="#0a0a0c" />
    <ellipse cx={-132} cy={-36} rx={11} ry={9} fill={EYE} />
    <ellipse cx={-98} cy={-36} rx={11} ry={9} fill={EYE} />
    <circle cx={-132} cy={-36} r={4} fill="#111" />
    <circle cx={-98} cy={-36} r={4} fill="#111" />
    {[-70, -20, 30, 70].map((lx, i) => (
      <path key={lx} d={`M ${lx} 40 L ${lx + (i % 2 ? 10 : -10) * Math.sin(f * 0.4)} 84 L ${lx - 16} 92`} stroke="#0a0a0c" strokeWidth={14} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

const Hound: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={0} rx={80} ry={34} fill="#8a5a34" />
    <ellipse cx={-80} cy={-30} rx={34} ry={26} fill="#8a5a34" />
    <path d="M -92 -40 Q -110 0 -88 20 L -76 -20 Z" fill="#5a3a20" />
    <circle cx={-92} cy={-36} r={5} fill="#111" />
    {[-50, -20, 30, 60].map((lx) => <rect key={lx} x={lx - 6} y={20} width={12} height={50} fill="#8a5a34" />)}
    <path d="M 78 -6 Q 120 -40 110 -60" stroke="#8a5a34" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

const Cabin: React.FC<{ x: number; y: number; s?: number; open?: number; lit?: number }> = ({ x, y, s = 1, open = 0, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-200} width={520} height={300} fill="#6a4426" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-260} y={-200 + i * 50} width={520} height={6} fill="#4a2e18" />)}
    <path d="M -300 -190 L 0 -380 L 300 -190 Z" fill="#4a3424" />
    <rect x={150} y={-320} width={60} height={100} fill="#5a4a3a" />
    <rect x={-60} y={-80} width={120} height={180} fill={lit ? '#ffcf70' : '#120c08'} />
    <g transform={`translate(-60 -80) scale(${1 - open * 0.8} 1)`}><rect x={0} y={0} width={120} height={180} fill="#3a2414" stroke="#2a1a0c" strokeWidth={6} /></g>
    <rect x={120} y={-120} width={90} height={80} fill={lit ? '#ffcf70' : '#120c08'} stroke="#2a1a0c" strokeWidth={8} />
  </g>
);

// =============================================================================
const Tale60Tailypo: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(57.3), F(57.6));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.25 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.6), F(62.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const scratch = (a: number, b: number) => (t > a && t < b ? Math.sin(f * 1.7) * 6 : 0);
  const chop = prog(f, F(3.5), F(3.9));
  const pauseDim = prog(f, F(21.53), F(21.9)) * (1 - prog(f, F(26.2), F(26.5)));
  const dawn = (a: number) => prog(f, F(a), F(a) + 12);
  const eyesIn = prog(f, F(41.2), F(42.0));
  const climb = prog(f, F(43.8), F(45.2));
  const claws = prog(f, F(53.9), F(54.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright twilight cabin; the long-tailed thing slips in */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f0a070" />
          <rect width={1080} height={600} fill="#f8c890" />
          <circle cx={200} cy={420} r={90} fill="#fff0c0" />
          <path d="M 0 820 Q 200 700 420 780 T 1080 740 L 1080 1350 L 0 1350 Z" fill="#5a7a4a" />
          {[80, 960].map((x) => <path key={x} d={`M ${x} 800 L ${x - 60} 1000 L ${x + 60} 1000 Z M ${x} 720 L ${x - 50} 880 L ${x + 50} 880 Z`} fill="#2e4a2a" />)}
          <Cabin x={600} y={980} s={1.0} open={0.85} lit={1} />
          <Critter x={420} y={985} s={0.85} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: inside, me and my three hounds by the fire, stew pot */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#3a2414" />
          <circle cx={540} cy={1000} r={420} fill={AMBER} opacity={0.14 * flick} />
          <rect x={380} y={820} width={320} height={300} fill="#2a1a0c" />
          <path d={`M 470 1100 Q 540 ${940 - 20 * flick} 610 1100 Z`} fill="#ff9a3a" />
          <ellipse cx={540} cy={920} rx={90} ry={30} fill="#2a2a2a" />
          <rect x={460} y={920} width={160} height={80} rx={20} fill="#2a2a2a" />
          {[0, 1, 2].map((i) => <Hound key={i} x={200 + i * 340} y={1200} s={0.9} />)}
          <rect x={0} y={1270} width={1080} height={80} fill="#2a1a0c" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* VOICE + PAUSE: the door at night, scratching; yellow eyes at the crack */}
        <g opacity={Math.max(sceneOp(f, S.voice), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#1a120c" />
          <circle cx={200} cy={1000} r={300} fill={AMBER} opacity={0.08 * flick} />
          <g transform={`translate(${scratch(14.6, 15.4)} 0)`}>
            <rect x={340} y={420} width={400} height={800} fill="#3a2414" stroke="#2a1a0c" strokeWidth={16} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={340} y={520 + i * 180} width={400} height={8} fill="#2a1a0c" />)}
            <rect x={680} y={780} width={30} height={60} fill="#1a1a1a" />
          </g>
          <rect x={340} y={1208} width={400} height={14} fill="#000" />
          <g opacity={prog(f, F(16.1), F(16.6))}>
            <ellipse cx={510} cy={1215} rx={12} ry={6} fill={EYE} />
            <ellipse cx={560} cy={1215} rx={12} ry={6} fill={EYE} />
          </g>
          {[0, 1, 2].map((i) => <path key={i} d={`M ${420 + i * 22} 1100 L ${440 + i * 22} 1190`} stroke="#d8c8a8" strokeWidth={4} opacity={prog(f, F(14.6), F(15.2))} />)}
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1270} width={1080} height={80} fill="#2a1a0c" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DOGS: morning, two of three come home */}
        <g opacity={sceneOp(f, S.dogs)}>
          <rect width={1080} height={1350} fill="#8aa0b8" opacity={0.3 + 0.7 * dawn(28.9)} />
          <rect width={1080} height={1350} fill="#1a2030" opacity={1 - dawn(28.9)} />
          <rect x={0} y={1050} width={1080} height={300} fill="#4a5a3a" />
          {[0, 1, 2].map((i) => <Hound key={i} x={220 + i * 320} y={1130} s={0.9} op={i < 2 ? dawn(29.5) : 0} />)}
          <ellipse cx={860} cy={1180} rx={90} ry={16} fill="#000" opacity={0.25 * dawn(29.5)} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* NEXT: same scratching; one dog home */}
        <g opacity={sceneOp(f, S.next)}>
          <rect width={1080} height={1350} fill="#1a2030" />
          <rect width={1080} height={1350} fill="#8aa0b8" opacity={0.7 * dawn(36.2)} />
          <rect x={0} y={1050} width={1080} height={300} fill="#3a4a2a" />
          <g opacity={1 - dawn(36.2)}>
            <rect x={380} y={560} width={320} height={500} fill="#3a2414" stroke="#2a1a0c" strokeWidth={12} transform={`translate(${scratch(32.5, 33.5)} 0)`} />
          </g>
          {[0, 1, 2].map((i) => <Hound key={i} x={220 + i * 320} y={1130} s={0.9} op={i < 1 ? dawn(36.5) : 0} />)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LAST: no dogs; the scratching is inside; yellow eyes in the dark room */}
        <g opacity={sceneOp(f, S.last)}>
          <rect width={1080} height={1350} fill="#0c0808" />
          <rect x={0} y={1180} width={1080} height={170} fill="#1a120c" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={220 + i * 320} cy={1200} rx={90} ry={14} fill="#2a1e14" />)}
          <g opacity={eyesIn}>
            <ellipse cx={500} cy={760} rx={22} ry={16} fill={EYE} />
            <ellipse cx={580} cy={760} rx={22} ry={16} fill={EYE} />
            <circle cx={500} cy={760} r={7} fill="#111" />
            <circle cx={580} cy={760} r={7} fill="#111" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BED: it climbs onto the bed, stump of a tail, yellow eyes */}
        <g opacity={sceneOp(f, S.bed)}>
          <rect width={1080} height={1350} fill="#140e0a" />
          <circle cx={540} cy={900} r={420} fill={AMBER} opacity={0.05 * flick} />
          <rect x={120} y={980} width={840} height={200} rx={20} fill="#5a3a24" />
          <rect x={140} y={930} width={800} height={110} rx={30} fill="#8a7a6a" />
          <rect x={150} y={880} width={180} height={80} rx={30} fill="#d8d0c0" />
          <circle cx={240} cy={880} r={56} fill="#d8b898" />
          <g transform={`translate(0 ${80 - 80 * climb})`} opacity={climb}>
            <Critter x={620} y={880} s={1.3} f={f} tail={false} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: claws on my belly, right where the tail went down */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0c0808" />
          <rect x={0} y={700} width={1080} height={650} fill="#8a7a6a" />
          <ellipse cx={540} cy={900} rx={300} ry={160} fill="#9a8a7a" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${430 + i * 70} ${560 + 220 * claws} Q ${440 + i * 70} ${640 + 220 * claws} ${430 + i * 70} ${680 + 220 * claws}`} stroke="#0a0a0c" strokeWidth={18} fill="none" strokeLinecap="round" opacity={claws} />
          ))}
          <rect x={360} y={0} width={360} height={560 + 220 * claws} fill="#0a0a0c" opacity={claws} />
          <g opacity={claws}>
            <ellipse cx={500} cy={300} rx={26} ry={20} fill={EYE} />
            <ellipse cx={580} cy={300} rx={26} ry={20} fill={EYE} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.38), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>I CHOPPED THE TAIL OFF</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.33) * (0.4 + 0.6 * Math.max(chop, loopState)), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.95)' }}>AND I ATE IT</div>
        </>
      ) : null}

      {/* labels */}
      {label("A MAN DON'T WASTE MEAT", 8.7, 10.45, AMBER, 56)}
      {label('ME AND MY THREE HOUNDS', 10.53, 13.2, PALE, 56)}
      {label('SCRATCHING AT THE DOOR', 14.62, 15.95, PALE, 56)}
      {label('"TAILYPO, TAILYPO"', 16.7, 18.8, AMBER, 64)}
      {label('"ALL I WANT IS MY TAILYPO"', 18.84, 21.1, RED, 52)}
      {label('ONLY TWO CAME HOME', 29.5, 31.1, PALE, 62)}
      {label('THE SAME VOICE', 33.64, 34.75, AMBER, 62)}
      {label('ONLY ONE CAME HOME', 36.26, 37.9, RED, 62)}
      {label('NO DOG CAME HOME', 39.3, 41.0, PALE, 62)}
      {label('INSIDE THE CABIN', 41.84, 43.4, RED, 66)}
      {label('ON MY BED', 44.5, 45.35, PALE, 66)}
      {label('YELLOW EYES', 45.41, 46.5, AMBER, 66)}
      {label('"WHO\'S GOT MY TAILYPO?"', 48.55, 50.2, RED, 56)}
      {label('"I AIN\'T GOT YOUR TAILYPO!"', 51.3, 53.1, PALE, 52)}
      {label('CLAWS ON MY BELLY', 53.94, 55.2, RED, 62, 160)}
      {label('WHERE THE TAIL WENT DOWN', 55.27, 57.2, AMBER, 54, 160)}

      <Sequence from={F(21.53)} durationInFrames={F(5.0)}>
        <PauseCard title="PAUSE" subtitle="something wants back what you took. do you open the door?" durSec={5.0} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>TAILYPO</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>APPALACHIAN FOLK TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from American folk tradition · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale60Tailypo;
