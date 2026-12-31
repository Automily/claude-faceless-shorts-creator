import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #37: "The Yellow Wallpaper" (Gilman, 1892), narrator POV
// Retention rules v2: bright yellow wallpaper at frame 0, danger in line 1, pause at 23.0s, 63.2s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale37Wallpaper',
  durationInSeconds: 63.2,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const YEL = '#e2c64e';
const YEL_DK = '#9c8526';
const RED = '#ff5a5a';
const PALE = '#f6efd6';
const NIGHT = '#08070a';

const S = {
  hook: [0, 8.95],
  mansion: [8.95, 15.7],
  room: [15.7, 22.85],
  pause: [22.85, 28.65],
  moon: [28.65, 35.75],
  tear: [35.75, 42.35],
  twist: [42.35, 50.0],
  end: [50.0, 56.0],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the damask: a repeating curl motif over flat yellow
const Paper: React.FC<{ base: string; ink: string; dim?: number }> = ({ base, ink, dim = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={base} />
    {Array.from({ length: 6 }, (_, cx) =>
      Array.from({ length: 9 }, (_, cy) => {
        const x = cx * 200 + (cy % 2 ? 100 : 0);
        const y = cy * 170;
        return (
          <g key={`${cx}-${cy}`} transform={`translate(${x} ${y})`} opacity={0.75}>
            <path d="M 0 40 C 30 -10, 70 -10, 70 40 C 70 80, 30 90, 20 60 C 12 40, 40 30, 45 48" fill="none" stroke={ink} strokeWidth={9} strokeLinecap="round" />
            <path d="M 0 40 C -30 -10, -70 -10, -70 40 C -70 80, -30 90, -20 60 C -12 40, -40 30, -45 48" fill="none" stroke={ink} strokeWidth={9} strokeLinecap="round" />
            <circle cx={0} cy={110} r={12} fill={ink} />
          </g>
        );
      }),
    )}
    <rect width={1080} height={1920} fill="#000" opacity={dim} />
  </g>
);

// the woman behind the paper: a figure gripping vertical bars
const Woman: React.FC<{ op: number; shake: number; color: string }> = ({ op, shake, color }) => (
  <g opacity={op} transform={`translate(${shake} 0)`}>
    <ellipse cx={540} cy={640} rx={80} ry={100} fill={color} />
    <path d="M 420 760 Q 540 700 660 760 L 700 1340 L 380 1340 Z" fill={color} />
    <path d="M 430 800 L 360 620 L 380 600" fill="none" stroke={color} strokeWidth={34} strokeLinecap="round" />
    <path d="M 650 800 L 720 620 L 700 600" fill="none" stroke={color} strokeWidth={34} strokeLinecap="round" />
  </g>
);

// =============================================================================
const Tale37Wallpaper: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(55.75), F(56.05));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 9.0 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.6), F(4.2)), prog(f, F(60.6), F(61.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(23.0), F(23.4)) * (1 - prog(f, F(28.2), F(28.6)));
  const bars = prog(f, F(32.1), F(32.6));
  const shakeOn = t > 33.6 && t < 35.7 ? 1 : 0;
  const shake = Math.sin(f * 2.2) * 10 * shakeOn;
  const torn = EASE(prog(f, F(39.4), F(41.6)));
  const keyFall = EASE(prog(f, F(37.9), F(38.8)));
  const doorLight = EASE(prog(f, F(42.5), F(43.3)));
  const crawl = EASE(prog(f, F(52.3), F(55.6)));

  const barRects = (op: number, color: string) => (
    <g opacity={op}>
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={110 + i * 140} y={0} width={30} height={1350} fill={color} />
      ))}
    </g>
  );

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright yellow paper, faint woman, bars */}
        <g opacity={hookOp}>
          <Paper base={YEL} ink={YEL_DK} />
          <Woman op={0.22} shake={0} color="#5a4a14" />
          {barRects(0.25, YEL_DK)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MANSION: the summer house */}
        <g opacity={sceneOp(f, S.mansion)}>
          <rect width={1080} height={1350} fill="#3a4258" />
          <rect width={1080} height={500} fill="#2a3044" />
          <circle cx={820} cy={420} r={60} fill="#f2e6c0" opacity={0.85} />
          <rect x={0} y={1120} width={1080} height={230} fill="#1a2018" />
          <g fill="#14161e">
            <rect x={220} y={640} width={640} height={500} />
            <polygon points="200,650 540,440 880,650" />
            <rect x={300} y={470} width={50} height={140} />
            <rect x={730} y={500} width={50} height={130} />
          </g>
          {[[300, 720], [470, 720], [640, 720], [300, 900], [640, 900]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width={90} height={120} fill={i === 1 ? YEL : '#2a2e3a'} opacity={i === 1 ? 0.9 : 1} />
          ))}
          <rect x={480} y={980} width={120} height={160} fill="#0a0b10" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ROOM: the nursery — barred window, nailed bed */}
        <g opacity={sceneOp(f, S.room)}>
          <Paper base={YEL} ink={YEL_DK} dim={0.25} />
          <rect x={330} y={420} width={420} height={440} fill="#9ab0c8" />
          <rect x={330} y={420} width={420} height={440} fill="none" stroke="#3a2e14" strokeWidth={22} />
          <g opacity={prog(f, F(17.8), F(18.2))}>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={360 + i * 85} y={420} width={16} height={440} fill="#1a1a1a" />
            ))}
          </g>
          <g opacity={prog(f, F(19.1), F(19.5))}>
            <rect x={150} y={1040} width={780} height={130} fill="#5a3a22" />
            <rect x={150} y={980} width={60} height={250} fill="#4a2e1a" />
            <rect x={870} y={980} width={60} height={250} fill="#4a2e1a" />
            <rect x={210} y={1010} width={660} height={50} fill="#e8e2d0" />
            {[180, 900].map((x) => (
              <g key={x}>
                <circle cx={x} cy={1250} r={12} fill="#cfcfcf" />
                <line x1={x} y1={1238} x2={x} y2={1210} stroke="#cfcfcf" strokeWidth={6} />
              </g>
            ))}
          </g>
          <rect x={0} y={1270} width={1080} height={80} fill="#3a2a18" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* PAUSE: the paper, dimming */}
        <g opacity={sceneOp(f, S.pause)}>
          <Paper base={YEL} ink={YEL_DK} dim={0.35} />
          <Woman op={0.25} shake={0} color="#3a300c" />
          <rect width={1080} height={1920} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MOON: the pattern becomes bars, and she shakes them */}
        <g opacity={sceneOp(f, S.moon)}>
          <Paper base="#7a8aa0" ink="#4a5670" />
          <rect width={1080} height={1350} fill="#0a1830" opacity={0.35} />
          <Woman op={0.35 + 0.5 * bars} shake={shake} color="#0e1220" />
          <g transform={`translate(${shake * 0.6} 0)`}>{barRects(bars, '#1a2238')}</g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TEAR: strips peeling away */}
        <g opacity={sceneOp(f, S.tear)}>
          <rect width={1080} height={1350} fill="#6a5a44" />
          {Array.from({ length: 7 }, (_, i) => {
            const k = Math.max(0, Math.min(1, torn * 1.6 - i * 0.1));
            return (
              <g key={i}>
                <clipPath id={`strip-${i}`}>
                  <rect x={i * 155} y={0} width={155} height={1350 * (1 - k)} />
                </clipPath>
                <g clipPath={`url(#strip-${i})`}>
                  <Paper base={YEL} ink={YEL_DK} dim={0.3} />
                </g>
                <path d={`M ${i * 155} ${1350 * (1 - k)} q 77 ${80 * k} 155 0 l 0 ${40 * k} l -155 0 Z`} fill="#c8ae3e" opacity={k > 0.02 ? 1 : 0} />
              </g>
            );
          })}
          {/* the key, thrown */}
          <g opacity={prog(f, F(37.9), F(38.1)) * (1 - prog(f, F(39.2), F(39.5)))} transform={`translate(${540 + 380 * keyFall} ${700 - 200 * keyFall}) rotate(${keyFall * 300})`}>
            <circle cx={0} cy={0} r={24} fill="none" stroke="#d8c890" strokeWidth={10} />
            <rect x={20} y={-5} width={70} height={10} fill="#d8c890" />
            <rect x={70} y={5} width={10} height={20} fill="#d8c890" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* TWIST: the door gives way; she looks over her shoulder */}
        <g opacity={sceneOp(f, S.twist)}>
          <rect width={1080} height={1350} fill="#2a2418" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={i * 155 + 10} y={1350 - 120 - (i % 3) * 60} width={135} height={120 + (i % 3) * 60} fill="#6a5a2a" opacity={0.6} />
          ))}
          <rect x={720} y={380} width={260} height={820} fill="#fff2d0" opacity={doorLight * 0.85} />
          <polygon points="720,380 640,420 640,1180 720,1200" fill="#3a2a1a" opacity={doorLight} />
          {/* her, crouched, from behind */}
          <ellipse cx={360} cy={980} rx={190} ry={140} fill="#0a0806" />
          <circle cx={430} cy={820} r={70} fill="#0a0806" />
          <circle cx={468} cy={810} r={7} fill={PALE} opacity={prog(f, F(43.9), F(44.4))} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the worn path along the wall, and the man on the floor */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#3a3220" />
          <rect x={0} y={1040} width={1080} height={310} fill="#241c10" />
          <path d="M 0 1030 L 1080 1030" stroke="#1a140a" strokeWidth={26} opacity={0.8} />
          <g opacity={prog(f, F(50.3), F(50.7))}>
            <ellipse cx={540} cy={1180} rx={260} ry={40} fill="#0a0806" />
            <circle cx={300} cy={1165} r={34} fill="#0a0806" />
          </g>
          <g transform={`translate(${-120 + 1300 * crawl} ${1120 - Math.sin(crawl * Math.PI) * 120})`} opacity={prog(f, F(52.3), F(52.6))}>
            <ellipse cx={0} cy={0} rx={110} ry={44} fill="#050403" />
            <circle cx={110} cy={-16} r={30} fill="#050403" />
            <rect x={-80} y={20} width={16} height={46} fill="#050403" />
            <rect x={60} y={20} width={16} height={46} fill="#050403" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(4.2), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#1a1404', textShadow: '0 0 18px rgba(255,240,180,0.9)' }}>SHE SHAKES THE PATTERN</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(7.2), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#b01e1e', textShadow: '0 0 18px rgba(255,240,180,0.9)' }}>"GETTING BETTER"</div>
        </>
      ) : null}

      {/* labels */}
      {label('A DOCTOR', 9.6, 11.0)}
      {label('JUST REST', 13.95, 15.5, YEL, 70)}
      {label('BARS ON THE WINDOWS', 17.85, 19.0)}
      {label('A BED NAILED DOWN', 19.1, 20.6)}
      {label('THAT YELLOW WALLPAPER', 20.65, 22.7, YEL, 64)}
      {label('"YOU\'RE IMAGINING IT"', 29.45, 30.8)}
      {label('BY MOONLIGHT', 30.9, 33.5)}
      {label('SHE SHAKES THEM', 33.65, 35.6, RED, 70)}
      {label('I THREW AWAY THE KEY', 37.9, 39.3)}
      {label('YARDS OF IT', 40.7, 42.2, YEL, 72)}
      {label('JOHN BROKE IN', 42.5, 45.8)}
      {label('"I\'VE GOT OUT AT LAST"', 45.95, 47.8, YEL, 62)}
      {label('"YOU CAN\'T PUT ME BACK"', 47.85, 49.9, RED, 60)}
      {label('HE FAINTED', 50.35, 52.2)}
      {label('SO I CREEP OVER HIM', 52.3, 54.4, YEL, 62)}
      {label('EVERY TIME', 54.45, 55.9, RED, 80)}

      <Sequence from={F(23.0)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="the pattern in your room moves at night. do you tell your husband?" durSec={5.6} accent={YEL} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(10,8,4,0.82)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${YEL}` }}>THE YELLOW WALLPAPER</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: YEL, letterSpacing: 8 }}>GILMAN · 1892</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={YEL} />
      <ProgressBar color={YEL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        after Charlotte Perkins Gilman's "The Yellow Wallpaper" (1892)
      </div>
    </AbsoluteFill>
  );
};

export default Tale37Wallpaper;
