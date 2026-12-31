import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #75: The Mothman (Point Pleasant, WV, Nov 1966, witness POV)
// Retention rules v2: twilight road + winged figure over the car at frame 0, danger in line 1, pause at 21.82s, 63.5s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale75Mothman',
  durationInSeconds: 63.5,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff2a2a';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';

const S = {
  hook: [0, 8.3],
  setup: [8.3, 14.4],
  odd: [14.4, 28.5],
  chase: [28.5, 36.4],
  speed: [36.4, 43.6],
  police: [43.6, 49.8],
  end: [49.8, 56.6],
  loop: [56.6, 63.5],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// grey winged figure, wings 0 (folded) .. 1 (spread), glowing red eyes
const Moth: React.FC<{ x: number; y: number; s?: number; wings?: number; f: number; eyes?: number }> = ({ x, y, s = 1, wings = 1, f, eyes = 1 }) => {
  const flap = Math.sin(f * 0.15) * 4 * wings;
  const w = 0.25 + wings * 0.75;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${-flap}) scale(${w} 1)`}>
        <path d="M -20 -150 Q -200 -260 -330 -120 Q -250 -110 -230 -40 Q -160 -90 -110 -20 Q -60 -60 -20 -10 Z" fill="#3a3a42" />
      </g>
      <g transform={`rotate(${flap}) scale(${w} 1)`}>
        <path d="M 20 -150 Q 200 -260 330 -120 Q 250 -110 230 -40 Q 160 -90 110 -20 Q 60 -60 20 -10 Z" fill="#3a3a42" />
      </g>
      <path d="M -45 -170 Q -60 -40 -40 120 L 40 120 Q 60 -40 45 -170 Z" fill="#4a4a54" />
      <ellipse cx={0} cy={-170} rx={52} ry={44} fill="#4a4a54" />
      <circle cx={-22} cy={-172} r={14} fill={RED} opacity={eyes} />
      <circle cx={22} cy={-172} r={14} fill={RED} opacity={eyes} />
      <circle cx={-22} cy={-172} r={42} fill={RED} opacity={eyes * 0.3} />
      <circle cx={22} cy={-172} r={42} fill={RED} opacity={eyes * 0.3} />
    </g>
  );
};

const Car: React.FC<{ x: number; y: number; s?: number; lights?: number }> = ({ x, y, s = 1, lights = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -160 0 L -150 -50 Q -100 -60 -80 -100 L 70 -100 Q 100 -60 150 -50 L 160 0 Z" fill="#2a3a5a" />
    <path d="M -70 -90 L -50 -60 L 50 -60 L 65 -90 Z" fill="#8ab0d8" opacity={0.7} />
    <circle cx={-100} cy={0} r={30} fill="#14161c" />
    <circle cx={100} cy={0} r={30} fill="#14161c" />
    <path d="M 160 -30 L 520 -110 L 520 60 Z" fill={AMBER} opacity={0.2 * lights} />
  </g>
);

// =============================================================================
const Tale75Mothman: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(61.4), F(61.7));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.35 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.5), F(62.4)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.82), F(22.1)) * (1 - prog(f, F(28.2), F(28.5)));
  const eyesOn = prog(f, F(19.4), F(19.9));
  const spread = prog(f, F(31.3), F(32.2));
  const rise = prog(f, F(32.3), F(33.6));
  const needle = prog(f, F(36.9), F(38.0));
  const scrape = t > 41.3 && t < 42.4 ? Math.sin(f * 2.4) * 6 : 0;
  const ring = t > 45.8 && t < 47.4 ? Math.sin(f * 1.6) * 10 : 0;
  const fall = prog(f, F(51.1), F(52.4));
  const roadMove = (f * 18) % 200;

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: twilight, the car on the river road, the winged thing above */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#e88a5a" />
          <rect width={1080} height={500} fill="#8a5aa0" />
          <rect y={300} width={1080} height={300} fill="#c86a7a" />
          <path d="M 0 860 Q 300 780 540 830 Q 800 880 1080 800 L 1080 1350 L 0 1350 Z" fill="#2a2a3a" />
          <rect x={0} y={1000} width={1080} height={150} fill="#3a3a44" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 200 - roadMove} y={1070} width={100} height={12} fill={AMBER} opacity={0.7} />)}
          <Car x={440} y={1080} s={1.2} />
          <Moth x={480} y={760} s={0.95} f={f} wings={1} eyes={1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the TNT area bunkers at midnight */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#10121c" />
          {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 71) % 600} r={2} fill={PALE} opacity={0.6} />)}
          <rect x={0} y={900} width={1080} height={450} fill="#14161e" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${160 + i * 260} 900)`}>
              <path d="M -100 0 Q -100 -150 0 -160 Q 100 -150 100 0 Z" fill="#2a2e3a" />
              <rect x={-24} y={-60} width={48} height={60} fill="#14161c" />
            </g>
          ))}
          <text x={540} y={700} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={40} fill="#6a6e78" opacity={prog(f, F(10.5), F(11.0))}>TNT AREA · 1966</text>
          <Car x={200} y={1200} s={1.1} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: headlights catch it beside the generator building */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0a0b12" />
          <rect x={620} y={560} width={400} height={540} fill="#1e2028" />
          <rect x={660} y={620} width={80} height={60} fill="#0a0b10" />
          <path d="M 540 1350 L 120 600 L 960 600 Z" fill={AMBER} opacity={0.14} />
          <rect x={0} y={1100} width={1080} height={250} fill="#14161c" />
          <Moth x={480} y={1020} s={1.2} f={f} wings={0} eyes={eyesOn} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CHASE: rear-view mirror; it spreads its wings and rises */}
        <g opacity={sceneOp(f, S.chase)}>
          <rect width={1080} height={1350} fill="#08090e" />
          <rect x={90} y={380} width={900} height={440} rx={200} fill="#2a2e38" />
          <rect x={120} y={410} width={840} height={380} rx={180} fill="#0e1018" />
          <defs>
            <clipPath id="mirror">
              <rect x={120} y={410} width={840} height={380} rx={180} />
            </clipPath>
          </defs>
          <g clipPath="url(#mirror)">
            <path d="M 540 790 L 300 790 L 520 560 L 560 560 L 780 790 Z" fill="#1a1c24" />
            <Moth x={540} y={760 - rise * 140} s={0.6} f={f} wings={spread} eyes={1} />
          </g>
          <rect x={500} y={300} width={80} height={90} fill="#2a2e38" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SPEED: speedometer to 100; a shadow over the windshield */}
        <g opacity={sceneOp(f, S.speed)}>
          <rect width={1080} height={1350} fill="#0a0b12" />
          <g transform={`translate(${scrape} 0)`}>
            <path d="M 60 120 L 1020 120 L 960 560 L 120 560 Z" fill="#14182a" />
            <Moth x={540} y={420} s={0.8} f={f} wings={1} eyes={1} />
            <path d="M 60 120 L 1020 120 L 960 560 L 120 560 Z" fill="none" stroke="#2a2e38" strokeWidth={20} />
          </g>
          <rect x={0} y={560} width={1080} height={790} fill="#1a1a20" />
          <g transform="translate(540 940)">
            <path d="M -260 0 A 260 260 0 0 1 260 0" fill="none" stroke="#3a3e48" strokeWidth={24} />
            {Array.from({ length: 11 }).map((_, i) => {
              const a = Math.PI + (i / 10) * Math.PI;
              return <line key={i} x1={Math.cos(a) * 220} y1={Math.sin(a) * 220} x2={Math.cos(a) * 250} y2={Math.sin(a) * 250} stroke={PALE} strokeWidth={6} />;
            })}
            <g transform={`rotate(${needle * 180})`}>
              <line x1={0} y1={0} x2={-230} y2={0} stroke={RED} strokeWidth={10} strokeLinecap="round" transform="rotate(0)" />
            </g>
            <circle cx={0} cy={0} r={22} fill="#3a3e48" />
            <text x={0} y={90} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill={RED}>{Math.round(needle * 100)}</text>
            <text x={0} y={140} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill="#8a8e98">MPH</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* POLICE: sheriff's desk, phone ringing, a stack of reports */}
        <g opacity={sceneOp(f, S.police)}>
          <rect width={1080} height={1350} fill="#2a2620" />
          <rect x={0} y={900} width={1080} height={450} fill="#5a4630" />
          <g transform={`translate(300 830) rotate(${ring})`}>
            <rect x={-110} y={-40} width={220} height={110} rx={20} fill="#14161c" />
            <rect x={-130} y={-80} width={260} height={50} rx={25} fill="#14161c" />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} opacity={prog(f, F(47.6) + i * 4, F(47.8) + i * 4)}>
              <rect x={600 + (i % 2) * 14} y={860 - i * 26} width={320} height={22} fill="#e8e0cc" stroke="#8a8476" strokeWidth={2} />
            </g>
          ))}
          <text x={760} y={640} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={34} fill="#e8e0cc" opacity={prog(f, F(47.6), F(48.0))}>SIGHTINGS</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the bridge falls into the river */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#1a2030" />
          <rect x={0} y={950} width={1080} height={400} fill="#1a2a3a" />
          <rect x={80} y={500} width={40} height={460} fill="#6a7080" />
          <rect x={960} y={500} width={40} height={460} fill="#6a7080" />
          <path d="M 100 520 Q 540 760 980 520" stroke="#8a90a0" strokeWidth={10} fill="none" opacity={1 - fall * 0.8} />
          <g transform={`translate(540 760) rotate(${fall * 18}) translate(0 ${fall * 260})`}>
            <rect x={-440} y={0} width={440} height={30} fill="#8a90a0" />
          </g>
          <g transform={`translate(540 760) rotate(${-fall * 24}) translate(0 ${fall * 220})`}>
            <rect x={0} y={0} width={440} height={30} fill="#8a90a0" />
          </g>
          <g opacity={fall}>
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={300 + i * 120} cy={980} rx={80 + i * 10} ry={14} fill="#c8d8e8" opacity={0.4} />)}
          </g>
          <Moth x={900} y={340} s={0.3} f={f} wings={1} eyes={prog(f, F(54.4), F(54.9))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: an empty night road through the windshield */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#07080e" />
          <path d="M 470 700 L 610 700 L 980 1350 L 100 1350 Z" fill="#14161c" />
          {[0, 1, 2, 3].map((i) => {
            const k = ((f * 0.02 + i * 0.25) % 1);
            return <rect key={i} x={535 - k * 10} y={700 + k * 650} width={10 + k * 30} height={20 + k * 60} fill={AMBER} opacity={0.5} />;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(3.52), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 54, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>RED EYES. TEN-FOOT WINGS.</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.37), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>IT CHASED OUR CAR</div>
        </>
      ) : null}

      {/* labels */}
      {label('POINT PLEASANT', 11.62, 14.2, PALE, 66, 200)}
      {label('TALL AS A MAN', 17.06, 18.4, PALE, 64, 200)}
      {label('ITS EYES GLOWED RED', 19.21, 21.7, RED, 60, 200)}
      {label('IT SPREAD ITS WINGS', 31.35, 33.7, PALE, 60, 200)}
      {label('IT FOLLOWED US', 34.18, 36.3, RED, 64, 200)}
      {label('IT KEPT PACE', 38.59, 40.4, PALE, 64, 1200)}
      {label('SOMETHING ON THE ROOF', 40.56, 43.4, RED, 54, 1200)}
      {label('THE CALLS KEPT COMING', 45.76, 49.6, AMBER, 56, 200)}
      {label('THE SILVER BRIDGE FELL', 50.46, 52.3, PALE, 58, 200)}
      {label('46 PEOPLE DIED', 52.38, 54.3, RED, 64, 200)}
      {label('IT CAME TO WARN US', 54.48, 56.5, RED, 60, 200)}
      {label("I DON'T DRIVE AT NIGHT", 57.31, 61.3, PALE, 58, 200)}

      <Sequence from={F(21.82)} durationInFrames={F(6.4)}>
        <PauseCard title="PAUSE" subtitle="something stands in your headlights at midnight, staring back. do you stop, or floor it?" durSec={6.4} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 76, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE MOTHMAN</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>WEST VIRGINIA, 1966</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from the 1966 Point Pleasant reports · legend
      </div>
    </AbsoluteFill>
  );
};

export default Tale75Mothman;
