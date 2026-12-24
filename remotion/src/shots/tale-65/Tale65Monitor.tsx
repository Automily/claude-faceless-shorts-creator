import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #65: "Mommy's Here" (ORIGINAL baby monitor horror, no brands)
// Retention rules v2: bright nursery + monitor "sleeping" at frame 0, danger in line 1, pause at 20.41s, 65.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale65Monitor',
  durationInSeconds: 65.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const NV = '#7dff9a'; // night-vision green
const NVD = '#0c2a14';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const PINK = '#ffb8c8';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.6],
  setup: [7.6, 13.7],
  odd: [13.7, 26.3],
  stairs: [26.3, 33.2],
  found: [33.2, 43.3],
  screen: [43.3, 49.6],
  end: [49.6, 56.3],
  loop: [56.3, 63.2],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// crib, drawn at origin (top-left), w x h
const Crib: React.FC<{ x: number; y: number; w: number; h: number; c: string; fill?: string }> = ({ x, y, w, h, c, fill = 'none' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={h * 0.55} width={w} height={h * 0.3} fill={fill} opacity={0.5} />
    <rect x={0} y={0} width={w} height={h * 0.08} fill={c} />
    <rect x={0} y={h * 0.85} width={w} height={h * 0.08} fill={c} />
    {Array.from({ length: 11 }).map((_, i) => (
      <rect key={i} x={(i * (w - w * 0.03)) / 10} y={0} width={w * 0.03} height={h} fill={c} />
    ))}
  </g>
);

// handheld monitor with a screen area; children draw in screen coords (0..sw, 0..sh)
const Monitor: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode; glow?: string }> = ({ x, y, s = 1, children, glow = NV }) => {
  const sw = 440;
  const sh = 300;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-40} y={-40} width={sw + 80} height={sh + 170} rx={46} fill="#e8e4dc" stroke="#b8b2a6" strokeWidth={6} />
      <rect x={-6} y={-6} width={sw + 12} height={sh + 12} rx={14} fill="#111" />
      <svg x={0} y={0} width={sw} height={sh} viewBox={`0 0 ${sw} ${sh}`}>
        {children}
      </svg>
      <circle cx={sw / 2} cy={sh + 70} r={26} fill="#cfc8bb" />
      <circle cx={sw - 30} cy={sh + 70} r={9} fill={glow} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 18} y={sh + 58} width={8} height={24} rx={4} fill="#b8b2a6" />)}
    </g>
  );
};

// =============================================================================
const Tale65Monitor: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(63.1), F(63.4));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.65 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.7), F(63.7)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const scan = (f * 4) % 300;
  const wave = (k: number) => 10 + Math.abs(Math.sin(f * 0.6 + k)) * 40;
  const whisper = t > 4.6 && t < 5.9 ? 1 : 0;
  const pan = prog(f, F(17.1), F(19.0)); // camera turns toward closet
  const pauseDim = prog(f, F(20.41), F(20.7)) * (1 - prog(f, F(26.0), F(26.3)));
  const turn = prog(f, F(50.1), F(51.2));
  const black = prog(f, F(54.9), F(55.2));
  const alert = prog(f, F(60.4), F(60.7));

  // night-vision screen contents: crib view panning toward closet
  const nvScene = (panX: number, figure: number, head = 0) => (
    <g>
      <rect width={440} height={300} fill={NVD} />
      <g transform={`translate(${-260 * panX} 0)`}>
        <rect x={0} y={0} width={760} height={300} fill="#103a1c" />
        <Crib x={70} y={90} w={220} h={160} c={NV} fill={NV} />
        {figure > 0 ? (
          <g opacity={figure}>
            <ellipse cx={180} cy={205} rx={95} ry={20} fill="#030a05" />
            <g transform={`translate(${270 - 0} 192) rotate(${-30 * head})`}>
              <circle cx={0} cy={0} r={22} fill="#030a05" />
              <circle cx={-7} cy={-3} r={3.5} fill="#e8ffe8" opacity={head} />
              <circle cx={7} cy={-3} r={3.5} fill="#e8ffe8" opacity={head} />
            </g>
          </g>
        ) : null}
        {/* closet door, slightly open */}
        <rect x={500} y={30} width={190} height={260} fill="#0a2612" stroke={NV} strokeWidth={4} />
        <rect x={500} y={30} width={40} height={260} fill="#020804" />
      </g>
      <rect x={0} y={scan} width={440} height={6} fill={NV} opacity={0.15} />
      <text x={14} y={26} fontFamily="monospace" fontSize={20} fill={NV}>● REC  NURSERY</text>
    </g>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright nursery afternoon; monitor shows "sleeping" + whisper waveform */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#fde6ec" />
          <rect x={0} y={1000} width={1080} height={350} fill="#e8c9a8" />
          <rect x={640} y={140} width={320} height={380} fill="#bfe6ff" stroke="#ffffff" strokeWidth={18} />
          <line x1={800} y1={140} x2={800} y2={520} stroke="#fff" strokeWidth={10} />
          <circle cx={880} cy={230} r={44} fill="#fff4b0" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={100 + i * 110} cy={190 + (i % 2) * 40} r={16} fill={PINK} opacity={0.7} />)}
          <Crib x={560} y={650} w={420} h={340} c="#ffffff" fill={PINK} />
          <Monitor x={110} y={560} s={0.95}>
            <rect width={440} height={300} fill="#d8f0e0" />
            <Crib x={110} y={80} w={220} h={160} c="#5a8a6a" fill={PINK} />
            <ellipse cx={220} cy={190} rx={60} ry={18} fill="#f8c8d4" />
            <rect x={14} y={250} width={150} height={36} rx={8} fill="#2a8a4a" />
            <text x={26} y={276} fontFamily="monospace" fontSize={22} fill="#fff">SLEEPING</text>
            <g opacity={whisper}>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={260 + i * 22} y={270 - wave(i)} width={12} height={wave(i)} fill={RED} />)}
            </g>
          </Monitor>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: yard sale table, monitor with a $5 tag */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#bfe0ff" />
          <rect x={0} y={800} width={1080} height={550} fill="#8ac06a" />
          <rect x={120} y={760} width={840} height={40} fill="#c89a6a" />
          <rect x={160} y={800} width={24} height={300} fill="#a87a4a" />
          <rect x={900} y={800} width={24} height={300} fill="#a87a4a" />
          <rect x={180} y={680} width={140} height={80} fill="#d86a5a" />
          <rect x={760} y={640} width={120} height={120} rx={20} fill="#6a8ad8" />
          <Monitor x={400} y={480} s={0.5}>
            <rect width={440} height={300} fill="#222" />
          </Monitor>
          <g transform={`rotate(${8 + Math.sin(f * 0.1) * 4} 680 520)`}>
            <line x1={600} y1={520} x2={660} y2={500} stroke="#444" strokeWidth={3} />
            <rect x={660} y={470} width={110} height={70} rx={8} fill="#fff6c8" stroke="#c8a040" strokeWidth={3} />
            <text x={683} y={518} fontFamily="monospace" fontSize={38} fontWeight={700} fill="#c03030">$5</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: night-vision screen at 3:00, camera pans to the closet */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#050806" />
          <Monitor x={120} y={420} s={1.6}>
            {nvScene(pan, 0)}
          </Monitor>
          <text x={540} y={330} textAnchor="middle" fontFamily="monospace" fontSize={84} fontWeight={700} fill={RED} opacity={prog(f, F(14.88), F(15.1))}>3:00 AM</text>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STAIRS: open door, empty crib in moonlight */}
        <g opacity={sceneOp(f, S.stairs)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <path d="M 300 1350 L 420 500 L 660 500 L 780 1350 Z" fill="#1a2030" opacity={0.8} />
          <rect x={330} y={420} width={420} height={600} fill="#141a2a" stroke="#2a3248" strokeWidth={14} />
          <rect x={330} y={420} width={60} height={600} fill="#06080e" transform={`skewY(${-6})`} />
          <rect x={520} y={480} width={150} height={120} fill="#3a4a70" opacity={0.6} />
          <Crib x={420} y={720} w={260} h={220} c="#8a96b8" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FOUND: inside the closet, the girl curled on strange blankets, humming */}
        <g opacity={sceneOp(f, S.found)}>
          <rect width={1080} height={1350} fill="#07060a" />
          <rect x={140} y={300} width={800} height={900} fill="#120e16" />
          <line x1={160} y1={380} x2={920} y2={380} stroke="#3a3040" strokeWidth={10} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${230 + i * 140} 380 l -40 60 l 80 0 Z`} fill="none" stroke="#3a3040" strokeWidth={6} />)}
          <path d="M 220 1150 Q 540 960 860 1150 Z" fill="#4a2a3a" />
          <path d="M 260 1150 Q 540 1010 820 1150 Z" fill="#6a3a4a" opacity={0.8} />
          <g transform="translate(540 1040)">
            <ellipse cx={0} cy={0} rx={120} ry={46} fill="#d8c8d0" />
            <circle cx={-120} cy={-20} r={44} fill="#e8d0c0" />
            <path d="M -164 -30 Q -120 -80 -76 -30 L -80 0 Q -120 -20 -160 0 Z" fill="#6a4a2a" />
            <circle cx={-132} cy={-18} r={7} fill="#111" opacity={prog(f, F(39.9), F(40.3))} />
            <circle cx={-108} cy={-18} r={7} fill="#111" opacity={prog(f, F(39.9), F(40.3))} />
          </g>
          {[0, 1, 2].map((i) => {
            const k = ((f + i * 25) % 75) / 75;
            return <text key={i} x={420 + i * 60} y={960 - k * 220} fontSize={56} fill="#d8c8ff" opacity={prog(f, F(37.4), F(37.8)) * (1 - k)}>♪</text>;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SCREEN: the monitor in my hand still shows the crib, something lying in it */}
        <g opacity={sceneOp(f, S.screen)}>
          <rect width={1080} height={1350} fill="#06070a" />
          <rect x={320} y={1080} width={440} height={270} rx={120} fill="#c89a78" />
          <Monitor x={120} y={420} s={1.6}>
            {nvScene(0, prog(f, F(47.8), F(48.6)))}
          </Monitor>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: close on the screen, it turns its head; screen goes black */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#000" />
          <g transform="translate(540 700) scale(2.4) translate(-220 -150)">
            <svg x={0} y={0} width={440} height={300} viewBox="40 60 360 240">
              {nvScene(0, 1, turn)}
            </svg>
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={black} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: trash can at night, then my phone lights up with an alert */}
        <g opacity={sceneOp(f, S.loop)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <g opacity={1 - prog(f, F(59.0), F(59.6))}>
            <path d="M 380 640 L 700 640 L 670 1150 L 410 1150 Z" fill="#2a3038" />
            <rect x={360} y={600} width={360} height={50} rx={10} fill="#3a424c" />
            <g transform="translate(470 520) rotate(-18) scale(0.3)">
              <rect x={-40} y={-40} width={520} height={470} rx={46} fill="#e8e4dc" />
              <rect x={0} y={0} width={440} height={300} fill="#111" />
            </g>
          </g>
          <g opacity={prog(f, F(59.4), F(59.9))}>
            <rect x={300} y={380} width={480} height={880} rx={60} fill="#111" stroke="#333" strokeWidth={8} />
            <rect x={320} y={400} width={440} height={840} rx={46} fill="#0a1020" />
            <text x={540} y={560} textAnchor="middle" fontFamily="monospace" fontSize={70} fill="#cfd8ff">3:00</text>
            <g opacity={alert}>
              <rect x={340} y={640} width={400} height={150} rx={24} fill="#e8ecf4" />
              <text x={364} y={690} fontFamily="monospace" fontSize={26} fontWeight={700} fill="#333">NURSERY CAM</text>
              <text x={364} y={735} fontFamily="monospace" fontSize={26} fill="#c03030">motion detected</text>
              <text x={364} y={770} fontFamily="monospace" fontSize={22} fill="#666">tap to view live</text>
            </g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(2.06), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"SOUND ASLEEP"</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.71), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"SHH, MOMMY'S HERE"</div>
        </>
      ) : null}

      {/* labels */}
      {label('BOUGHT SECONDHAND', 8.88, 11.7, '#1a2a4a', 58, 240)}
      {label('PERFECT. FOR A WEEK.', 11.79, 13.6, '#1a2a4a', 58, 240)}
      {label('ON ITS OWN', 16.1, 18.1, NV, 62, 1170)}
      {label('TOWARD THE CLOSET', 18.2, 20.3, RED, 60, 1170)}
      {label('THE CRIB WAS EMPTY', 29.95, 31.6, PALE, 58)}
      {label('STILL WARM', 31.65, 33.1, RED, 66)}
      {label('HUMMING A LULLABY', 37.4, 39.8, '#d8c8ff', 58, 200)}
      {label("EYES OPEN. DIDN'T SEE ME.", 39.89, 43.2, RED, 52, 200)}
      {label('IT STILL SHOWED THE CRIB', 45.77, 47.5, NV, 54, 260)}
      {label('SOMETHING WAS IN IT', 47.6, 49.5, RED, 60, 260)}
      {label('"THAT\'S MY CRIB"', 52.7, 54.8, RED, 72, 1100)}
      {label('IN THE TRASH', 57.7, 59.1, PALE, 60, 240)}
      {label('AN APP I NEVER INSTALLED', 61.8, 63.0, RED, 54, 240)}

      <Sequence from={F(20.41)} durationInFrames={F(5.8)}>
        <PauseCard title="PAUSE" subtitle="the baby monitor is moving by itself. do you run upstairs, or keep watching?" durSec={5.8} accent={NV} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 72, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>MOMMY'S HERE</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: NV, letterSpacing: 8 }}>AN ORIGINAL TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={NV} />
      <ProgressBar color={NV} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale65Monitor;
