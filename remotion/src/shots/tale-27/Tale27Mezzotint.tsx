import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #27: "The Mezzotint" (M. R. James, 1904), Williams POV
// Retention rules v2: lamp-lit framed engraving as frame 0, danger in line 1, pause at 23.7s, 62.4s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale27Mezzotint',
  durationInSeconds: 62.4,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const PAPER = '#e9dfc6';
const INKD = '#1b150e';
const GILT = '#c89b4a';
const PALE = '#f4ecdc';
const RED = '#e0574a';
const WALL = '#3a2618';

// engraving geometry (viewBox 800 x 600)
const WIN = (r: number, c: number) => ({ x: 250 + c * 64, y: 196 + r * 62 });
const OPEN = { r: 0, c: 3 };
const CRAWL = { x: 250, y: 500 };

const Hatch: React.FC<{ y0: number; y1: number; step: number; op: number }> = ({ y0, y1, step, op }) => (
  <g opacity={op}>
    {Array.from({ length: Math.floor((y1 - y0) / step) }, (_, i) => (
      <line key={i} x1={0} y1={y0 + i * step} x2={800} y2={y0 + i * step + 2} stroke={INKD} strokeWidth={1.4} />
    ))}
  </g>
);

const Crawler: React.FC<{ x: number; y: number; s: number; op: number; cross: number }> = ({ x, y, s, op, cross }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <ellipse cx={0} cy={-20} rx={44} ry={17} fill="#0d0a06" />
    <circle cx={48} cy={-22} r={12} fill="#0d0a06" />
    <path d="M -36 -10 L -44 6 M -20 -8 L -24 6 M 22 -8 L 30 6 M 36 -10 L 46 4" stroke="#0d0a06" strokeWidth={7} strokeLinecap="round" />
    <rect x={-6} y={-35} width={6} height={24} fill="#fbf6ea" />
    <rect x={-16} y={-27} width={26} height={6} fill="#fbf6ea" />
    <circle cx={-3} cy={-24} r={26} fill="#fff" opacity={0.35 * cross} />
  </g>
);

const Walker: React.FC<{ x: number; y: number; s: number; op: number; glow: number }> = ({ x, y, s, op, glow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={-84} r={10} fill="#0d0a06" />
    <path d="M -15 -72 L 15 -72 L 20 0 L -20 0 Z" fill="#0d0a06" />
    <ellipse cx={14} cy={-50} rx={14} ry={9} fill="#fbf6ea" stroke="#0d0a06" strokeWidth={2} />
    <circle cx={14} cy={-50} r={26} fill={RED} opacity={0.45 * glow} />
  </g>
);

const Engraving: React.FC<{ crawl: number; cross: number; walk: number; walkX: number; childGlow: number; open: number; focus: [number, number]; z: number }> = ({ crawl, cross, walk, walkX, childGlow, open, focus, z }) => (
  <svg width={820} height={615} viewBox="0 0 800 600">
    <defs>
      <clipPath id="plate">
        <rect width={800} height={600} />
      </clipPath>
    </defs>
    <g clipPath="url(#plate)">
      <g transform={`translate(${focus[0]} ${focus[1]}) scale(${z}) translate(${-focus[0]} ${-focus[1]})`}>
        <rect width={800} height={600} fill={PAPER} />
        {/* sky */}
        <Hatch y0={0} y1={150} step={7} op={0.32} />
        <circle cx={640} cy={80} r={34} fill={PAPER} />
        {/* trees */}
        <path d="M 0 360 L 0 150 Q 40 110 90 150 Q 140 120 170 180 L 180 360 Z" fill={INKD} opacity={0.82} />
        <path d="M 800 360 L 800 140 Q 760 100 710 140 Q 660 120 640 190 L 630 360 Z" fill={INKD} opacity={0.82} />
        {/* the house */}
        <path d="M 210 170 L 400 92 L 590 170 Z" fill={INKD} opacity={0.88} />
        <rect x={220} y={170} width={360} height={170} fill="#cbbd9b" stroke={INKD} strokeWidth={3} />
        <Hatch y0={170} y1={340} step={9} op={0.18} />
        {Array.from({ length: 2 }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => {
            const w = WIN(r, c);
            const isOpen = r === OPEN.r && c === OPEN.c;
            return (
              <g key={`${r}-${c}`}>
                <rect x={w.x} y={w.y} width={36} height={44} fill={isOpen && open > 0.5 ? '#050302' : '#efe6cf'} stroke={INKD} strokeWidth={3} />
                {isOpen && open > 0.5 ? null : <path d={`M ${w.x + 18} ${w.y} L ${w.x + 18} ${w.y + 44} M ${w.x} ${w.y + 22} L ${w.x + 36} ${w.y + 22}`} stroke={INKD} strokeWidth={2} />}
              </g>
            );
          }),
        )}
        <rect x={380} y={290} width={40} height={50} fill={INKD} />
        {/* lawn */}
        <rect x={0} y={340} width={800} height={260} fill="#d9cdae" />
        <Hatch y0={344} y1={600} step={11} op={0.22} />
        <path d="M 360 340 L 300 600 L 500 600 L 440 340 Z" fill={PAPER} opacity={0.7} />
        <Crawler x={CRAWL.x} y={CRAWL.y} s={1.5} op={crawl} cross={cross} />
        <Walker x={walkX} y={480 + (walkX - 560) * 0.35} s={1.7} op={walk} glow={childGlow} />
      </g>
    </g>
  </svg>
);

// =============================================================================
const Tale27Mezzotint: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  // the crawler: on the lawn in the hook, appears at 15.0, gone at 30.9, returns for the loop at 57.75
  const crawl = t < 6.3 ? 1 - prog(f, F(6.0), F(6.3)) : t < 40 ? prog(f, F(15.0), F(15.5)) * (1 - prog(f, F(30.6), F(31.1))) : prog(f, F(57.6), F(58.3));
  const cross = prog(f, F(21.8), F(22.2)) * (1 - prog(f, F(23.6), F(24.0)));
  const open = t > 32.9 && t < 36.4 ? 1 : 0;
  const walk = prog(f, F(37.4), F(37.8)) * (1 - prog(f, F(41.6), F(42.0)));
  const walkX = 560 + 130 * EASE(prog(f, F(37.4), F(41.8)));
  const childGlow = prog(f, F(39.9), F(40.3));

  // camera inside the plate
  const zHook = 1.08 - 0.08 * EASE(prog(f, 0, F(6.2)));
  const zFig = 1 + 0.9 * EASE(prog(f, F(18.7), F(20.0))) * (1 - EASE(prog(f, F(23.7), F(25.0))));
  const zWin = 1 + 0.7 * EASE(prog(f, F(32.6), F(33.8))) * (1 - EASE(prog(f, F(35.2), F(36.6))));
  const zLoop = 1 + 0.08 * EASE(prog(f, F(55.5), F(62.4)));
  const z = t < 6.27 ? zHook : t < 28 ? zFig : t < 41 ? zWin : t > 55.4 ? zLoop : 1;
  const focus: [number, number] = t >= 6.27 && t < 28 ? [CRAWL.x, CRAWL.y - 20] : t >= 28 && t < 41 ? [WIN(OPEN.r, OPEN.c).x + 18, WIN(OPEN.r, OPEN.c).y + 22] : [400, 300];

  const night = prog(f, F(28.5), F(29.2)) * (1 - prog(f, F(35.2), F(35.9)));
  const history = prog(f, F(41.8), F(42.3)) * (1 - prog(f, F(48.2), F(48.6)));
  const pauseDim = prog(f, F(23.6), F(24.0)) * (1 - prog(f, F(28.3), F(28.6)));
  const titleOp = Math.max(1 - prog(f, F(4.7), F(5.3)), prog(f, F(61.0), F(62.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 330, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, letterSpacing: 1, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const card = (text: string, at: number, color: string, size = 54) => (
    <div style={{ marginTop: 26, padding: '22px 26px', borderRadius: 14, background: 'rgba(14,10,6,0.88)', border: `3px solid ${color}`, fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, opacity: prog(f, F(at), F(at) + 6), transform: `scale(${1.15 - 0.15 * prog(f, F(at), F(at) + 6)})` }}>
      {text}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: WALL }}>
      {/* the study wall, lamp-lit */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #a8743e 0%, #6a4426 38%, ${WALL} 70%)` }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
        {Array.from({ length: 28 }, (_, i) => (
          <line key={i} x1={i * 40} y1={0} x2={i * 40} y2={1920} stroke="#2a180c" strokeWidth={3} />
        ))}
      </svg>

      {/* the framed mezzotint */}
      <div style={{ position: 'absolute', left: 90, top: 470, width: 900, padding: 22, background: `linear-gradient(135deg, #e8c47a, ${GILT} 40%, #8a6428)`, borderRadius: 6, boxShadow: '0 30px 70px rgba(0,0,0,0.6)', opacity: 1 - 0.65 * history }}>
        <div style={{ background: '#f3ead4', padding: '18px 18px 10px' }}>
          <Engraving crawl={crawl} cross={cross} walk={walk} walkX={walkX} childGlow={childGlow} open={open} focus={focus} z={z} />
          <div style={{ textAlign: 'center', fontFamily: FONT_BODY, fontStyle: 'italic', fontSize: 26, color: INKD, paddingTop: 8, opacity: 0.75 }}>
            <span style={{ background: t > 49.4 && t < 51.7 ? `rgba(224,87,74,${0.35 * prog(f, F(49.4), F(49.8))})` : 'transparent', padding: '2px 8px', borderRadius: 4 }}>
              engraved by the squire of the house
            </span>
          </div>
        </div>
      </div>

      {/* midnight */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 42%, rgba(10,12,30,0.35) 0%, rgba(4,5,14,0.85) 70%)', opacity: night }} />
      <AbsoluteFill style={{ background: '#000', opacity: 0.45 * pauseDim }} />

      {/* labels */}
      {label('A HOUSE. A LAWN. A PALE SKY.', 8.6, 13.2, PALE, 52)}
      {label("WHO'S THE MAN ON THE GRASS?", 14.7, 16.6, PALE, 52)}
      {label('THERE WAS NO MAN', 16.66, 18.7, '#ffb08a', 64)}
      {label('ON ALL FOURS', 20.6, 21.7, PALE, 70)}
      {label('A WHITE CROSS ON ITS BACK', 21.8, 23.6, '#ffffff', 54)}
      {label('MIDNIGHT', 28.9, 30.6, '#9fb0ff', 76)}
      {label('GONE FROM THE LAWN', 31.0, 32.8, '#9fb0ff', 60)}
      {label('ONE WINDOW STANDS OPEN', 33.0, 35.1, '#ffb08a', 56)}
      {label('MORNING. THE WINDOW IS SHUT.', 35.8, 37.4, PALE, 50)}
      {label('CARRYING A CHILD', 39.9, 41.8, RED, 72)}
      {label('HE MADE THIS PICTURE', 50.0, 51.8, '#ffb08a', 60)}
      {label('THE LAWN IS EMPTY', 54.3, 55.4, PALE, 64)}

      {/* history cards */}
      {history > 0.01 ? (
        <div style={{ position: 'absolute', left: 110, right: 110, top: 560, textAlign: 'center', opacity: history }}>
          {card('THE HOUSE WAS REAL', 42.3, PALE)}
          {card('ITS SQUIRE HANGED A POACHER', 44.0, '#ffb08a', 48)}
          {card("THE SQUIRE'S ONLY SON VANISHED", 46.8, RED, 46)}
        </div>
      ) : null}

      <Sequence from={F(23.69)} durationInFrames={F(4.8)}>
        <PauseCard title="PAUSE" subtitle="the picture is changing by itself. look again at midnight?" durSec={4.8} accent={GILT} y={290} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: "center", opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: PALE, letterSpacing: 3, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>THE</div>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 104, color: '#ffd68a', letterSpacing: 2, textShadow: '0 4px 30px rgba(0,0,0,0.8)', marginTop: -18 }}>MEZZOTINT</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: PALE, opacity: 0.9, letterSpacing: 8 }}>TOLD BY WILLIAMS</div>
      </div>

      <Captions lines={VO} y={1480} accent={GILT} />
      <ProgressBar color={GILT} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#c8b48e', opacity: 0.7 }}>
        retold from M. R. James, 1904
      </div>
    </AbsoluteFill>
  );
};

export default Tale27Mezzotint;
