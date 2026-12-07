import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #32: "Memories" (ORIGINAL device horror)
// Retention rules v2: bright phone "memory" card as frame 0, danger in line 1, pause at 20.9s, 63.9s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale32Memories',
  durationInSeconds: 63.9,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffcf7a';
const RED = '#ff4a5a';
const PALE = '#e8eef6';
const NIGHT = '#070a12';

const S = {
  hook: [0, 7.95],
  room: [7.95, 13.25],
  details: [13.25, 27.45],
  closet: [27.45, 34.4],
  scroll: [34.4, 43.9],
  newest: [43.9, 52.5],
  behind: [52.5, 56.8],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

type Mode = 'sleep' | 'empty' | 'other' | 'stand';

// A photo "taken from inside the closet": dim bedroom framed by dark door slats.
const Photo: React.FC<{ w: number; h: number; mode: Mode; slats?: number; glow?: number }> = ({ w, h, mode, slats = 1, glow = 0 }) => (
  <svg width={w} height={h} viewBox="0 0 600 450" style={{ display: 'block' }}>
    <rect width={600} height={450} fill={mode === 'other' ? '#1e0f12' : '#141a26'} />
    {/* window glow */}
    <rect x={380} y={60} width={120} height={140} fill="#2a3a5a" opacity={0.7} />
    {/* bed */}
    {mode !== 'stand' ? (
      <g>
        <rect x={110} y={250} width={380} height={110} rx={14} fill={mode === 'other' ? '#4a2228' : '#2c3650'} />
        <rect x={110} y={225} width={90} height={60} rx={20} fill={mode === 'other' ? '#6a3a3a' : '#43507a'} />
        {mode === 'sleep' ? (
          <g>
            <ellipse cx={180} cy={252} rx={36} ry={26} fill="#c9a98a" />
            <path d="M 200 270 Q 330 236 470 270 L 470 330 L 200 330 Z" fill="#5a6a98" />
          </g>
        ) : mode === 'other' ? (
          <path d="M 200 270 Q 330 236 470 270 L 470 330 L 200 330 Z" fill="#7a3a40" />
        ) : (
          <path d="M 200 290 Q 330 280 470 290 L 470 330 L 200 330 Z" fill="#3a4668" />
        )}
        <rect x={500} y={270} width={70} height={90} fill="#2a2018" />
        <rect x={520} y={258} width={22} height={12} rx={3} fill="#7fd4ff" opacity={0.8} />
      </g>
    ) : (
      <g>
        {/* from the room: the narrator's back, facing the open closet, phone lit in his hands */}
        <rect x={0} y={0} width={600} height={450} fill="#121826" />
        <rect x={150} y={30} width={300} height={420} fill="#06080d" stroke="#2a3040" strokeWidth={8} />
        <path d="M 190 70 L 175 260 L 245 260 L 230 70 Z" fill="#1c2236" />
        <path d="M 360 70 L 345 240 L 410 240 L 400 70 Z" fill="#231a1c" />
        <polygon points="450,30 540,10 540,450 450,450" fill="#1a1f2c" />
        <ellipse cx={300} cy={300} rx={120} ry={60} fill="#7fd4ff" opacity={0.08 + 0.2 * glow} />
        <ellipse cx={300} cy={200} rx={56} ry={64} fill="#0c0a09" />
        <path d="M 200 290 Q 300 250 400 290 L 430 450 L 170 450 Z" fill="#0f131c" />
        <ellipse cx={300} cy={262} rx={30} ry={10} fill="#7fd4ff" opacity={0.25 + 0.4 * glow} />
      </g>
    )}
    {/* closet door slats framing the shot */}
    <g opacity={slats}>
      <rect x={0} y={0} width={70} height={450} fill="#05070c" />
      <rect x={530} y={0} width={70} height={450} fill="#05070c" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={0} y={20 + i * 48} width={70} height={14} fill="#10141e" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={530} y={20 + i * 48} width={70} height={14} fill="#10141e" />
      ))}
    </g>
    <rect width={600} height={450} fill="url(#grain)" opacity={0} />
  </svg>
);

const MemoryCard: React.FC<{ op: number; header: string; sub: string; photoOp: number; mode: Mode; slats: number; subColor?: string; glow?: number }> = ({ op, header, sub, photoOp, mode, slats, subColor = '#8a94a6', glow = 0 }) => (
  <div style={{ position: 'absolute', left: 150, width: 780, top: 430, opacity: op, background: '#f4f1ec', borderRadius: 48, padding: '34px 30px 30px', boxShadow: '0 0 120px rgba(255,207,122,0.35)' }}>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 30, color: '#9a7a40', letterSpacing: 4 }}>MEMORIES</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#1a1d24', marginTop: 4 }}>{header}</div>
    <div style={{ fontFamily: FONT_BODY, fontSize: 30, color: subColor, marginBottom: 20 }}>{sub}</div>
    <div style={{ borderRadius: 22, overflow: 'hidden', opacity: photoOp, background: '#141a26' }}>
      <Photo w={720} h={540} mode={mode} slats={slats} glow={glow} />
    </div>
  </div>
);

// =============================================================================
const Tale32Memories: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(56.6), F(56.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(4.0), F(4.6)), prog(f, F(62.4), F(63.4)));

  const label = (text: string, at: number, until: number, color = PALE, size = 60, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(20.9), F(21.3)) * (1 - prog(f, F(27.0), F(27.4)));
  const gapGlow = prog(f, F(31.5), F(32.0));
  const emptyOn = prog(f, F(40.1), F(40.4)) > 0.5;
  const otherOn = prog(f, F(42.2), F(42.5)) > 0.5;
  const standOn = prog(f, F(48.4), F(48.7));
  const blackOut = prog(f, F(52.6), F(52.9));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* hook / loop backdrop: warm phone glow */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#1a1410" />
          <circle cx={540} cy={860} r={640} fill={AMBER} opacity={0.18} />
          <circle cx={540} cy={860} r={380} fill={AMBER} opacity={0.14} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* I LIVE ALONE: dark bedroom, phone charging by the bed */}
        <g opacity={sceneOp(f, S.room)}>
          <rect width={1080} height={1920} fill="#0a0f1a" />
          <rect x={760} y={520} width={170} height={200} fill="#1a2438" />
          <rect x={120} y={980} width={600} height={240} rx={30} fill="#141c2c" />
          <rect x={120} y={940} width={150} height={90} rx={30} fill="#1e2840" />
          <ellipse cx={240} cy={990} rx={60} ry={40} fill="#2a2420" />
          <rect x={760} y={1060} width={200} height={160} fill="#2a2018" />
          <rect x={810} y={1040} width={70} height={20} rx={5} fill="#7fd4ff" opacity={0.7} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* THE CLOSET */}
        <g opacity={sceneOp(f, S.closet)}>
          <rect width={1080} height={1920} fill="#07090f" />
          <rect x={250} y={420} width={580} height={920} fill="#0e121c" stroke="#2a3040" strokeWidth={12} />
          {/* open door */}
          <polygon points="830,420 980,380 980,1380 830,1340" fill="#1a1f2c" />
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={845} y1={460 + i * 62} x2={965} y2={430 + i * 64} stroke="#0a0d14" strokeWidth={10} />
          ))}
          {/* rod + coats */}
          <line x1={270} y1={560} x2={810} y2={560} stroke="#4a4f5c" strokeWidth={8} opacity={prog(f, F(28.5), F(28.8))} />
          <g opacity={prog(f, F(28.5), F(28.8))}>
            <path d="M 300 565 L 260 900 L 420 900 L 380 565 Z" fill="#2a3048" />
            <path d="M 400 565 L 370 940 L 520 940 L 480 565 Z" fill="#3a2a2a" />
            <path d="M 500 565 L 480 880 L 600 880 L 570 565 Z" fill="#283a34" />
          </g>
          {/* boxes */}
          <g opacity={prog(f, F(29.4), F(29.7))}>
            <rect x={300} y={1140} width={200} height={180} fill="#4a3a28" />
            <rect x={520} y={1180} width={160} height={140} fill="#3e3022" />
          </g>
          {/* shelf with a gap behind it */}
          <rect x={620} y={640} width={190} height={18} fill="#4a4f5c" />
          <rect x={650} y={600} width={140} height={40} fill="#000000" opacity={gapGlow} />
          <rect x={650} y={600} width={140} height={40} fill="none" stroke={RED} strokeWidth={4} opacity={gapGlow * 0.7} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* BEHIND ME: black */}
        <g opacity={sceneOp(f, S.behind)}>
          <rect width={1080} height={1920} fill="#000000" />
        </g>
      </svg>

      {/* hook memory card */}
      {hookOp > 0.01 ? (
        <MemoryCard op={hookOp} header="1 year ago today" sub="Dec 7 · tap to relive" photoOp={hk(4.3)} mode="sleep" slats={hk(6.8)} />
      ) : null}

      {/* details panel (setup -> pause) */}
      {sceneOp(f, S.details) > 0.01 ? (
        <div style={{ position: 'absolute', left: 150, width: 780, top: 440, opacity: sceneOp(f, S.details) * (1 - 0.5 * pauseDim) }}>
          <div style={{ borderRadius: 28, overflow: 'hidden', border: '4px solid #2a3244' }}>
            <Photo w={772} h={579} mode="sleep" />
          </div>
          <div style={{ marginTop: 26, background: '#0f141e', borderRadius: 28, border: '4px solid #2a3244', padding: '24px 30px' }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 26, color: '#7a8496' }}>DETAILS</div>
            {[
              { k: 'Taken', v: '3:12 AM', at: 14.95, c: AMBER },
              { k: 'Device', v: 'this phone', at: 16.9, c: RED },
              { k: 'Status', v: '🔌 charging · bedside', at: 18.85, c: PALE },
            ].map((r) => (
              <div key={r.k} style={{ opacity: prog(f, F(r.at), F(r.at) + 5), display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '2px solid #1c2230', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40 }}>
                <span style={{ color: '#8a94a6' }}>{r.k}</span>
                <span style={{ color: r.c }}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* hundreds of memories */}
      {sceneOp(f, S.scroll) > 0.01 ? (
        <div style={{ position: 'absolute', left: 100, width: 880, top: 420, opacity: sceneOp(f, S.scroll) }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, transform: `translateY(${-60 * EASE(prog(f, F(34.8), F(39.0)))}px)` }}>
            {Array.from({ length: 20 }, (_, i) => {
              const m: Mode = otherOn && i % 5 === 3 ? 'other' : emptyOn && i % 3 === 1 ? 'empty' : 'sleep';
              return (
                <div key={i} style={{ opacity: prog(f, F(34.6) + i * 2, F(34.6) + i * 2 + 4), borderRadius: 10, overflow: 'hidden', border: m === 'other' ? `3px solid ${RED}` : '3px solid #1c2230' }}>
                  <Photo w={214} h={160} mode={m} />
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* newest memory */}
      {sceneOp(f, S.newest) > 0.01 ? (
        <MemoryCard
          op={sceneOp(f, S.newest)}
          header="Tonight"
          sub={prog(f, F(45.8), F(46.1)) > 0.5 ? 'taken 2 minutes ago' : 'Dec 7'}
          subColor={prog(f, F(45.8), F(46.1)) > 0.5 ? RED : '#8a94a6'}
          photoOp={1}
          mode={standOn > 0.5 ? 'stand' : 'sleep'}
          slats={standOn > 0.5 ? 0 : 1}
          glow={standOn}
        />
      ) : null}

      {/* labels */}
      {label('I LIVE ALONE', 8.2, 13.0, PALE, 80)}
      {label('THE CLOSET', 27.6, 31.2, PALE, 76)}
      {label('A GAP BEHIND THE SHELF', 31.5, 34.2, RED, 54)}
      {label('HUNDREDS', 36.3, 39.4, AMBER, 76)}
      {label('THE BED WASN\'T MINE', 42.3, 43.8, RED, 60)}
      {label('TAKEN FROM', 52.7, 56.6, RED, 96, 760)}
      {label('BEHIND ME.', 53.2, 56.6, RED, 120, 880)}
      {label('I didn\'t turn around.', 54.7, 56.6, PALE, 50, 1060)}

      <div style={{ position: 'absolute', inset: 0, background: '#000', opacity: 0 * blackOut, pointerEvents: 'none' }} />

      <Sequence from={F(20.9)} durationInFrames={F(6.3)}>
        <PauseCard title="PAUSE" subtitle="someone photographed you asleep, with your own phone. open the closet?" durSec={6.3} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 116, color: '#ffffff', letterSpacing: 2, textShadow: `0 0 40px ${AMBER}` }}>MEMORIES</div>
        <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>ONE YEAR AGO TODAY</div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit Tale
      </div>
    </AbsoluteFill>
  );
};

export default Tale32Memories;
