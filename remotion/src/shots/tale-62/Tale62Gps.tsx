import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #62: "Turn Left" (ORIGINAL GPS horror, no brands)
// Retention rules v2: bright dusk highway + nav screen "TURN LEFT 400 ft" at frame 0, danger in line 1, pause at 20.54s, 65.1s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale62Gps',
  durationInSeconds: 65.1,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const BLUE = '#4ab0ff';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const AMBER = '#ffb23a';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.6],
  setup: [7.6, 12.9],
  recalc: [12.9, 26.2],
  map: [26.2, 32.5],
  past: [32.5, 38.8],
  drive: [38.8, 42.8],
  arrived: [42.8, 50.2],
  end: [50.2, 58.5],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the nav screen: big turn arrow + distance + a label line
const Nav: React.FC<{ x: number; y: number; s?: number; top: string; sub: string; arrow?: boolean; tint?: string; glow?: number }> = ({ x, y, s = 1, top, sub, arrow = true, tint = BLUE, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-150} width={500} height={300} rx={28} fill="#0a0e16" stroke="#2a3040" strokeWidth={12} />
    <rect x={-236} y={-136} width={472} height={272} rx={20} fill="#101a2a" />
    <circle cx={0} cy={0} r={200} fill={tint} opacity={0.08 * glow} />
    {arrow ? (
      <path d="M 40 110 L 40 -10 L -60 -10 L -60 30 L -130 -40 L -60 -110 L -60 -70 L 100 -70 L 100 110 Z" fill={tint} transform="translate(-110 0) scale(0.75)" />
    ) : null}
    <text x={arrow ? -20 : 0} y={-10} fill="#ffffff" fontSize={arrow ? 46 : 50} fontWeight={800} fontFamily="sans-serif" textAnchor={arrow ? 'start' : 'middle'}>{top}</text>
    <text x={arrow ? -20 : 0} y={50} fill={tint} fontSize={arrow ? 34 : 34} fontWeight={700} fontFamily="sans-serif" textAnchor={arrow ? 'start' : 'middle'}>{sub}</text>
  </g>
);

const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#1e3a24' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -260 L -90 -60 L -50 -60 L -110 60 L 110 60 L 50 -60 L 90 -60 Z" fill={c} />
    <rect x={-12} y={60} width={24} height={50} fill="#2a1a10" />
  </g>
);

const Dash: React.FC = () => (
  <g>
    <path d="M 0 1060 Q 540 980 1080 1060 L 1080 1350 L 0 1350 Z" fill="#14161c" />
    <circle cx={260} cy={1260} r={150} fill="none" stroke="#2a2e38" strokeWidth={30} />
  </g>
);

// =============================================================================
const Tale62Gps: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.5), F(58.8));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.65 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(62.0), F(63.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const blink = 0.6 + 0.4 * (Math.sin(f * 0.5) > 0 ? 1 : 0);
  const recalcOn = t > 14.4 && t < 15.6;
  const pauseDim = prog(f, F(20.54), F(20.9)) * (1 - prog(f, F(25.9), F(26.2)));
  const roll = (f * 14) % 200;
  const pin = prog(f, F(30.2), F(30.8));
  const routeDraw = prog(f, F(47.0), F(48.9));
  const door = prog(f, F(51.8), F(52.1));
  const leaves = prog(f, F(53.6), F(54.2));
  const eyes = prog(f, F(55.6), F(56.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright dusk highway, trees on the left, the nav says TURN LEFT */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f2a064" />
          <rect width={1080} height={520} fill="#f8c88a" />
          <circle cx={820} cy={560} r={110} fill="#fff0c0" />
          <path d="M 0 640 L 1080 640 L 1080 1060 L 0 1060 Z" fill="#6a5a6a" />
          <path d="M 420 640 L 660 640 L 1080 1060 L 0 1060 Z" fill="#3a3a44" />
          <path d="M 535 660 L 545 660 L 560 720 L 520 720 Z M 528 760 L 552 760 L 572 860 L 508 860 Z" fill="#f2e8c0" />
          {[40, 150, 260, 360].map((x, i) => <Tree key={x} x={x} y={640 - i * 6} s={0.7 + 0.1 * (3 - i)} />)}
          <Dash />
          <Nav x={640} y={1160} s={0.95} top="TURN LEFT" sub="400 ft" glow={blink} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: night highway, headlights, mile marker */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#0a0e1a" />
          <path d="M 470 600 L 610 600 L 1080 1060 L 0 1060 Z" fill="#1a1c24" />
          <path d="M 470 600 L 610 600 L 1080 1060 L 0 1060 Z" fill="#f2e8c0" opacity={0.12} />
          {[0, 1, 2].map((i) => {
            const k = ((roll + i * 66) % 200) / 200;
            return <rect key={i} x={536 - 20 * k} y={610 + 440 * k * k} width={8 + 40 * k} height={10 + 80 * k} fill="#f2e8c0" opacity={0.7} />;
          })}
          {[60, 180, 900, 1020].map((x) => <Tree key={x} x={x} y={600} s={0.6} c="#0c1a10" />)}
          <g transform="translate(860 860)"><rect x={-6} y={0} width={12} height={110} fill="#8a8a8a" /><rect x={-40} y={-50} width={80} height={60} rx={8} fill="#2a6a3a" /><text x={0} y={-10} fill="#fff" fontSize={30} fontWeight={800} textAnchor="middle" fontFamily="sans-serif">48</text></g>
          <Dash />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* RECALC + PAUSE: the nav screen up close */}
        <g opacity={sceneOp(f, S.recalc)}>
          <rect width={1080} height={1350} fill="#06080e" />
          <Nav x={540} y={760} s={1.8} top={recalcOn ? 'RECALCULATING' : 'TURN LEFT'} sub={recalcOn ? '...' : '400 ft'} arrow={!recalcOn} tint={recalcOn ? AMBER : BLUE} glow={blink} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MAP: gray road into the woods, pin labeled HOME */}
        <g opacity={sceneOp(f, S.map)}>
          <rect width={1080} height={1350} fill="#06080e" />
          <rect x={90} y={420} width={900} height={780} rx={34} fill="#0a0e16" stroke="#2a3040" strokeWidth={14} />
          <rect x={110} y={440} width={860} height={740} rx={24} fill="#cfe0c8" />
          <rect x={110} y={440} width={420} height={740} fill="#3a6a3e" />
          {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={140 + (i * 83) % 380} cy={470 + Math.floor(i / 5) * 150 + (i % 3) * 30} r={26} fill="#2a5a2e" />)}
          <rect x={620} y={440} width={70} height={740} fill="#f2f2f2" />
          <rect x={651} y={440} width={8} height={740} fill={BLUE} />
          <path d="M 620 900 Q 460 880 380 740 T 260 560" stroke="#9a9a9a" strokeWidth={22} fill="none" strokeDasharray="30 14" />
          <g opacity={pin} transform="translate(260 540)">
            <path d="M 0 0 C -50 -60 -50 -120 0 -120 C 50 -120 50 -60 0 0 Z" fill={RED} />
            <circle cx={0} cy={-80} r={18} fill="#fff" />
            <rect x={-80} y={14} width={160} height={50} rx={12} fill="#fff" />
            <text x={0} y={50} fill="#1a1a1a" fontSize={34} fontWeight={800} textAnchor="middle" fontFamily="sans-serif">HOME</text>
          </g>
          <path d="M 655 1080 L 635 1120 L 675 1120 Z" fill={BLUE} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAST: driving by the gap in the trees, nav begs */}
        <g opacity={sceneOp(f, S.past)}>
          <rect width={1080} height={1350} fill="#0a0e1a" />
          <path d="M 470 600 L 610 600 L 1080 1060 L 0 1060 Z" fill="#1a1c24" />
          {[30, 130, 330, 430].map((x) => <Tree key={x} x={x - (f % 60)} y={620} s={0.8} c="#0c1a10" />)}
          <rect x={210 - (f % 60)} y={500} width={80} height={130} fill="#000" />
          <g opacity={0.5 + 0.5 * prog(f, F(35.3), F(35.9))}>
            <circle cx={250 - (f % 60)} cy={540} r={5} fill={PALE} />
            <circle cx={266 - (f % 60)} cy={540} r={5} fill={PALE} />
          </g>
          <Dash />
          <Nav x={640} y={1160} s={0.95} top="PLEASE" sub="turn left" glow={blink} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DRIVE: home, engine off, screen still glowing */}
        <g opacity={sceneOp(f, S.drive)}>
          <rect width={1080} height={1350} fill="#0c1020" />
          <rect x={200} y={460} width={680} height={420} fill="#2a2a3a" />
          <path d="M 160 470 L 540 260 L 920 470 Z" fill="#1a1a28" />
          <rect x={460} y={680} width={150} height={200} fill="#14141e" />
          <rect x={260} y={560} width={120} height={100} fill="#ffcf70" opacity={0.25} />
          <rect x={0} y={880} width={1080} height={470} fill="#2a2a30" />
          <path d="M 260 1180 Q 540 1060 820 1180 L 860 1260 L 220 1260 Z" fill="#1a1c24" />
          <rect x={470} y={1120} width={140} height={60} rx={8} fill={BLUE} opacity={0.9 * blink} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ARRIVED: "you have arrived", then a new route from the driveway to the trees */}
        <g opacity={sceneOp(f, S.arrived)}>
          <rect width={1080} height={1350} fill="#06080e" />
          <rect x={90} y={420} width={900} height={780} rx={34} fill="#0a0e16" stroke="#2a3040" strokeWidth={14} />
          <rect x={110} y={440} width={860} height={740} rx={24} fill={t < 45.2 ? '#101a2a' : '#cfe0c8'} />
          {t < 45.2 ? (
            <>
              <text x={540} y={790} fill="#ffffff" fontSize={66} fontWeight={800} textAnchor="middle" fontFamily="sans-serif">YOU HAVE ARRIVED</text>
              <circle cx={540} cy={900} r={30} fill={BLUE} />
            </>
          ) : (
            <>
              <rect x={110} y={440} width={420} height={740} fill="#3a6a3e" />
              {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={140 + (i * 83) % 380} cy={470 + Math.floor(i / 5) * 150 + (i % 3) * 30} r={26} fill="#2a5a2e" />)}
              <rect x={760} y={900} width={90} height={70} fill="#5a5a6a" />
              <path d="M 760 900 L 805 860 L 850 900 Z" fill="#3a3a4a" />
              <path d="M 780 980 Q 600 1000 480 860 T 260 560" stroke={RED} strokeWidth={16} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - routeDraw)} />
              <circle cx={805} cy={990} r={16} fill={BLUE} />
            </>
          )}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: rear-view mirror, back door shut, wet leaves, something in the back seat */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#08090e" />
          <rect x={160} y={360} width={760} height={260} rx={60} fill="#1a1c24" stroke="#3a3e48" strokeWidth={16} />
          <rect x={180} y={380} width={720} height={220} rx={48} fill="#0e1018" />
          <rect x={220} y={470} width={640} height={130} fill="#22242c" />
          <g opacity={eyes}>
            <ellipse cx={480} cy={480} rx={120} ry={90} fill="#050508" />
            <circle cx={450} cy={470} r={10} fill={PALE} />
            <circle cx={510} cy={470} r={10} fill={PALE} />
          </g>
          <rect x={0} y={900} width={1080} height={450} fill="#14161c" />
          <g opacity={leaves}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <ellipse key={i} cx={260 + i * 90} cy={1060 + (i % 3) * 40} rx={40} ry={18} fill={i % 2 ? '#6a4a1e' : '#4a5a24'} transform={`rotate(${i * 37} ${260 + i * 90} ${1060 + (i % 3) * 40})`} />
            ))}
            {[0, 1, 2].map((i) => <ellipse key={i} cx={320 + i * 200} cy={1180} rx={60} ry={10} fill="#3a4a5a" opacity={0.5} />)}
          </g>
          <rect width={1080} height={1350} fill="#ffffff" opacity={0.12 * door * (1 - prog(f, F(52.1), F(52.6)))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 820, textAlign: 'center', opacity: hookOp * hk(4.5), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>THERE WAS NO ROAD</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 905, textAlign: 'center', opacity: hookOp * hk(5.78), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: RED, textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>ONLY TREES</div>
        </>
      ) : null}

      {/* labels */}
      {label('THE COUNTY HIGHWAY', 8.65, 10.1, PALE, 58)}
      {label('TEN YEARS', 11.43, 12.8, AMBER, 66)}
      {label('I IGNORED IT', 13.25, 14.4, PALE, 60)}
      {label('AGAIN. AND AGAIN.', 17.72, 20.3, RED, 62)}
      {label('A ROAD INTO THE WOODS', 27.43, 29.5, PALE, 56)}
      {label('LABELED: HOME', 30.27, 32.4, RED, 62)}
      {label('SOFTER. CLOSER.', 34.01, 36.6, PALE, 60)}
      {label('THE SCREEN STAYED ON', 41.06, 42.7, BLUE, 56)}
      {label('A NEW ROUTE', 45.3, 47.0, AMBER, 62)}
      {label('BACK TO THE TREES', 48.28, 50.1, RED, 60)}
      {label('THE BACK DOOR CLICKED SHUT', 51.21, 52.9, PALE, 52, 180)}
      {label('WET LEAVES', 53.69, 54.7, AMBER, 62, 180)}
      {label('IT GOT A RIDE', 56.59, 58.4, RED, 66, 180)}

      <Sequence from={F(20.54)} durationInFrames={F(5.3)}>
        <PauseCard title="PAUSE" subtitle="your GPS keeps sending you somewhere that isn't there. do you turn?" durSec={5.3} accent={BLUE} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${BLUE}` }}>TURN LEFT</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: BLUE, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={BLUE} />
      <ProgressBar color={BLUE} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original story · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale62Gps;
