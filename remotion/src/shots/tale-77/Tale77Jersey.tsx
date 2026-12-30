import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #77: The Jersey Devil (South Jersey, Jan 1909, resident POV)
// Retention rules v2: bright snowy roof + hoofprints + the creature on the chimney at frame 0, pause at 21.90s, 62.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale77Jersey',
  durationInSeconds: 62.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff2a2a';
const AMBER = '#ffb84a';
const PALE = '#eef0f4';
const NIGHT = '#07080c';
const SNOW = '#f2f5fa';

const S = {
  hook: [0, 6.5],
  setup: [6.5, 14.7],
  odd: [14.7, 28.7],
  see: [28.7, 35.0],
  scream: [35.0, 42.1],
  week: [42.1, 49.6],
  end: [49.6, 55.6],
  loop: [55.6, 62.9],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// horse-headed, bat-winged, hoofed, fork-tailed
const Devil: React.FC<{ x: number; y: number; s?: number; wings?: number; f: number; head?: number; wingOp?: number; tail?: number; color?: string }> = ({ x, y, s = 1, wings = 0.4, f, head = 1, wingOp = 1, tail = 1, color = '#2a1e1e' }) => {
  const flap = Math.sin(f * 0.18) * 5 * wings;
  const w = 0.3 + wings * 0.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g opacity={wingOp}>
        <g transform={`translate(-20 -120) rotate(${-flap}) scale(${w} 1)`}>
          <path d="M 0 0 Q -150 -150 -300 -60 Q -230 -40 -220 20 Q -150 -20 -110 40 Q -60 0 0 40 Z" fill={color} />
        </g>
        <g transform={`translate(20 -120) rotate(${flap}) scale(${w} 1)`}>
          <path d="M 0 0 Q 150 -150 300 -60 Q 230 -40 220 20 Q 150 -20 110 40 Q 60 0 0 40 Z" fill={color} />
        </g>
      </g>
      <g opacity={tail}>
        <path d="M 30 60 Q 160 120 140 200 Q 130 240 180 250" stroke={color} strokeWidth={12} fill="none" />
        <path d="M 180 250 L 210 230 M 180 250 L 205 275" stroke={color} strokeWidth={10} />
      </g>
      <ellipse cx={0} cy={-40} rx={60} ry={110} fill={color} />
      <rect x={-40} y={50} width={18} height={90} fill={color} />
      <rect x={22} y={50} width={18} height={90} fill={color} />
      <rect x={-46} y={132} width={30} height={16} rx={4} fill="#111" />
      <rect x={16} y={132} width={30} height={16} rx={4} fill="#111" />
      <g opacity={head}>
        <path d="M -10 -150 Q -30 -230 10 -260 Q 60 -250 90 -190 Q 100 -170 80 -160 Q 40 -170 20 -140 Z" fill={color} />
        <path d="M -5 -250 L -20 -295 L 10 -262 Z M 20 -262 L 30 -300 L 38 -255 Z" fill={color} />
        <circle cx={30} cy={-220} r={9} fill={RED} />
        <circle cx={30} cy={-220} r={26} fill={RED} opacity={0.3} />
      </g>
    </g>
  );
};

const Hoof: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M -14 0 Q -16 -24 0 -26 Q 16 -24 14 0 Q 6 -6 0 -4 Q -6 -6 -14 0 Z" fill="#5a6478" />
  </g>
);

const Pines: React.FC<{ y: number; color: string; n?: number; h?: number }> = ({ y, color, n = 9, h = 300 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 1080) / (n - 1);
      const hh = h * (0.75 + ((i * 37) % 10) / 25);
      return <path key={i} d={`M ${x} ${y - hh} L ${x - 70} ${y} L ${x + 70} ${y} Z`} fill={color} />;
    })}
  </g>
);

// =============================================================================
const Tale77Jersey: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(60.9), F(61.2));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.55 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.0), F(61.9)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 200) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(21.9), F(22.2)) * (1 - prog(f, F(28.4), F(28.7)));
  const flyOut = prog(f, F(12.7), F(14.2));
  const trail = prog(f, F(15.2), F(17.6));
  const scream = prog(f, F(35.5), F(36.6));
  const leave = prog(f, F(39.5), F(41.4));
  const snowfall = (n: number, op: number) =>
    Array.from({ length: n }).map((_, i) => {
      const x = (i * 197 + Math.sin(f * 0.03 + i) * 30) % 1080;
      const y = ((i * 131 + f * (2 + (i % 3))) % 1350);
      return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#ffffff" opacity={op} />;
    });

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright winter morning, hoofprints across the roof, it sits on the chimney */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#bcd4ec" />
          <rect y={700} width={1080} height={650} fill="#dfe8f2" />
          <Pines y={760} color="#5a7088" n={10} h={240} />
          <path d="M 80 900 L 540 520 L 1000 900 Z" fill={SNOW} />
          <rect x={140} y={900} width={800} height={450} fill="#8a6a4a" />
          <rect x={250} y={990} width={160} height={150} fill="#ffe4a8" />
          <rect x={670} y={990} width={160} height={150} fill="#ffe4a8" />
          <rect x={850} y={520} width={90} height={300} fill="#6a4a3a" />
          <rect x={840} y={510} width={110} height={30} fill={SNOW} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Hoof key={i} x={250 + i * 58} y={830 - i * 40 + (i % 2) * 18} s={0.9} />
          ))}
          <Devil x={895} y={422} s={0.62} f={f} wings={0.5} />
          {snowfall(30, 0.7)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: the Pine Barrens at dusk, Mother Leeds' house, something leaving the chimney */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a2440" />
          <rect y={0} width={1080} height={400} fill="#4a3a5a" />
          <Pines y={1000} color="#14121e" n={11} h={420} />
          <rect x={0} y={1000} width={1080} height={350} fill="#c8ccd8" />
          <path d="M 340 820 L 540 660 L 740 820 Z" fill="#1e1a24" />
          <rect x={370} y={820} width={340} height={200} fill="#2a2228" />
          <rect x={500} y={900} width={80} height={120} fill="#ffb84a" opacity={0.85} />
          <rect x={640} y={640} width={50} height={120} fill="#2a2228" />
          <g opacity={flyOut}>
            <Devil x={665 + flyOut * 120} y={600 - flyOut * 380} s={0.22 + flyOut * 0.12} f={f} wings={1} color="#0e0c12" />
          </g>
          <text x={540} y={1200} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={36} fill="#4a4e5a" opacity={prog(f, F(10.5), F(11.0))}>THE 13TH CHILD</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: prints across the snow, over the fence, then nothing */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#9aaec4" />
          <rect y={560} width={1080} height={790} fill={SNOW} />
          <Pines y={600} color="#4a5e74" n={10} h={200} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 170 + 40} y={820} width={16} height={130} fill="#6a5040" />)}
          <rect x={0} y={850} width={1080} height={12} fill="#6a5040" />
          <rect x={0} y={900} width={1080} height={12} fill="#6a5040" />
          {Array.from({ length: 12 }).map((_, i) => (
            <Hoof key={i} x={120 + i * 62} y={1250 - i * 46 + (i % 2) * 22} s={1.2} op={i / 12 < trail ? 1 : 0} />
          ))}
          <g opacity={prog(f, F(18.6), F(19.0))}>
            <circle cx={870} cy={700} r={46} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="12 10" />
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SEE: night, it stands on the shed */}
        <g opacity={sceneOp(f, S.see)}>
          <rect width={1080} height={1350} fill="#10142a" />
          <circle cx={540} cy={420} r={230} fill="#c8d0e0" />
          <rect y={1050} width={1080} height={300} fill="#a8b0c4" />
          <Pines y={1060} color="#080a14" n={10} h={260} />
          <rect x={300} y={860} width={480} height={200} fill="#2a2228" />
          <path d="M 270 870 L 540 780 L 810 870 Z" fill="#c8ccd8" />
          <Devil x={540} y={620} s={0.9} f={f} wings={0.3} head={prog(f, F(31.0), F(31.6))} wingOp={prog(f, F(32.2), F(32.8))} tail={prog(f, F(33.4), F(33.9))} color="#2a1e22" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SCREAM: wings spread, shockwaves, gone into the pines */}
        <g opacity={sceneOp(f, S.scream)}>
          <rect width={1080} height={1350} fill="#0c1022" />
          <circle cx={540} cy={520} r={230} fill="#b8c0d4" opacity={1 - leave * 0.3} />
          <rect y={1050} width={1080} height={300} fill="#8a92a6" />
          <Pines y={1080} color="#06080e" n={10} h={340} />
          {[0, 1, 2].map((i) => {
            const k = prog(f, F(35.5) + i * 6, F(36.8) + i * 6);
            return <circle key={i} cx={540} cy={560} r={100 + k * 460} fill="none" stroke={RED} strokeWidth={6} opacity={(1 - k) * 0.6} />;
          })}
          <Devil x={540 + leave * 420} y={700 - leave * 520} s={0.9 - leave * 0.6} f={f} wings={Math.max(scream, 0.5)} color="#2a1e22" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WEEK: the newspaper, the hunters */}
        <g opacity={sceneOp(f, S.week)}>
          <rect width={1080} height={1350} fill="#2a241e" />
          <g transform="rotate(-3 540 600)">
            <rect x={130} y={240} width={820} height={760} fill="#e8e0cc" />
            <text x={540} y={330} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={44} fill="#1a1a1a">THE EVENING TELEGRAPH</text>
            <rect x={160} y={350} width={760} height={6} fill="#1a1a1a" />
            <text x={540} y={450} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={76} fill="#1a1a1a" opacity={prog(f, F(42.6), F(43.0))}>"JERSEY DEVIL"</text>
            <text x={540} y={520} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={40} fill="#3a3a3a" opacity={prog(f, F(43.3), F(43.7))}>SEEN IN DOZENS OF TOWNS</text>
            <text x={540} y={640} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={56} fill="#8a1a1a" opacity={prog(f, F(44.86), F(45.2))}>SCHOOLS CLOSED</text>
            <text x={540} y={730} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={56} fill="#8a1a1a" opacity={prog(f, F(46.03), F(46.4))}>MILLS SHUT</text>
            <text x={540} y={820} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={40} fill="#3a3a3a" opacity={prog(f, F(47.1), F(47.5))}>POSSES SEARCH THE PINES</text>
            <text x={540} y={960} textAnchor="middle" fontFamily="serif" fontSize={30} fill="#5a5a5a">JANUARY 1909</text>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: prints trail into the Barrens */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#3a4a64" />
          <rect y={650} width={1080} height={700} fill="#d8e0ea" />
          <Pines y={700} color="#14182a" n={12} h={340} />
          {Array.from({ length: 10 }).map((_, i) => (
            <Hoof key={i} x={540 + Math.sin(i) * 30} y={1300 - i * 62} s={1.3 - i * 0.08} op={prog(f, F(52.6) + i * 3, F(52.8) + i * 3)} />
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: through the window, morning snow */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#3a2a22" />
          <rect x={190} y={260} width={700} height={820} fill="#c8daee" />
          <rect y={0} width={1080} height={0} />
          <g>
            <rect x={190} y={760} width={700} height={320} fill={SNOW} />
            <Pines y={790} color="#6a8098" n={7} h={180} />
          </g>
          <rect x={530} y={260} width={20} height={820} fill="#3a2a22" />
          <rect x={190} y={660} width={700} height={20} fill="#3a2a22" />
          <rect x={190} y={260} width={700} height={820} fill="none" stroke="#2a1e18" strokeWidth={30} />
          {snowfall(30, 0.8)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(3.48), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>HOOFPRINTS IN THE SNOW</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.04), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 60, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>ON OUR ROOF</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE PINE BARRENS', 7.77, 9.3, PALE, 64, 200)}
      {label('UP THE CHIMNEY', 12.72, 14.5, RED, 64, 200)}
      {label('THEN THEY STOPPED', 17.18, 18.5, PALE, 62, 200)}
      {label('AS IF IT FLEW', 18.56, 21.7, RED, 64, 200)}
      {label('A HEAD LIKE A HORSE', 30.94, 32.2, PALE, 58, 200)}
      {label('WINGS LIKE A BAT', 32.24, 33.3, PALE, 60, 200)}
      {label('A FORKED TAIL', 33.37, 34.9, RED, 64, 200)}
      {label('IT SCREAMED', 35.35, 38.6, RED, 70, 200)}
      {label('GONE INTO THE PINES', 39.59, 41.9, PALE, 58, 200)}
      {label('THEY NEVER FOUND IT', 49.95, 51.5, PALE, 58, 200)}
      {label('THE PRINTS COME BACK', 52.59, 55.4, RED, 58, 200)}
      {label('FRESH SNOW', 56.61, 60.8, PALE, 66, 200)}

      <Sequence from={F(21.9)} durationInFrames={F(6.6)}>
        <PauseCard title="PAUSE" subtitle="hoofprints on your roof, and none leading away. do you go out tonight, or bar the door?" durSec={6.6} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 72, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE JERSEY DEVIL</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>NEW JERSEY, 1909</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from the January 1909 reports · legend
      </div>
    </AbsoluteFill>
  );
};

export default Tale77Jersey;
