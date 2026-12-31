import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #59: "Two People Breathing" (ORIGINAL sleep-app horror)
// Retention rules v2: bright morning bedroom + phone showing two breathing waveforms at frame 0, danger in line 1, pause at 20.07s, 61.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale59SleepApp',
  durationInSeconds: 61.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffb23a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const NIGHT = '#08070a';
const TEAL = '#5ad1c0';
const VIOLET = '#9a7aff';

const S = {
  hook: [0, 6.85],
  setup: [6.85, 12.5],
  clip: [12.5, 19.8],
  pause: [19.8, 25.7],
  whisper: [25.7, 31.1],
  search: [31.1, 37.4],
  move: [37.4, 43.4],
  empty: [43.4, 49.1],
  end: [49.1, 55.1],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// a waveform strip (bars) — amp 0 = flatline
const Wave: React.FC<{ x: number; y: number; w: number; h: number; color: string; f: number; amp?: number; seed?: number; slow?: number }> = ({ x, y, w, h, color, f, amp = 1, seed = 0, slow = 1 }) => (
  <g>
    {Array.from({ length: 28 }, (_, i) => {
      const breath = 0.5 + 0.5 * Math.sin(f * 0.08 * slow + i * 0.35 + seed);
      const bh = Math.max(4, h * amp * (0.25 + 0.75 * breath) * (0.6 + 0.4 * Math.sin(i * 1.7 + seed)));
      return <rect key={i} x={x + (i * w) / 28} y={y - bh / 2} width={(w / 28) * 0.6} height={bh} rx={3} fill={color} />;
    })}
  </g>
);

// the phone, with a sleep-app screen frame
const Phone: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, children, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-40} width={500} height={900} rx={70} fill="#9ab4ff" opacity={0.12 * glow} />
    <rect x={0} y={0} width={420} height={820} rx={56} fill="#111318" />
    <rect x={16} y={16} width={388} height={788} rx={44} fill="#0c1022" />
    <rect x={160} y={30} width={100} height={22} rx={11} fill="#111318" />
    <text x={44} y={100} fontFamily="monospace" fontWeight={700} fontSize={22} fill="#8a92b8" letterSpacing={3}>SLEEP SOUNDS</text>
    {children}
  </g>
);

const ClipRow: React.FC<{ y: number; time: string; label: string; color: string; f: number; amp?: number; seed?: number; hi?: number }> = ({ y, time, label, color, f, amp = 0.6, seed = 0, hi = 0 }) => (
  <g>
    <rect x={32} y={y} width={356} height={110} rx={18} fill={hi > 0 ? '#2a1830' : '#161b34'} stroke={hi > 0 ? RED : 'none'} strokeWidth={3} />
    <text x={52} y={y + 40} fontFamily="monospace" fontWeight={700} fontSize={32} fill={PALE}>{time}</text>
    <text x={170} y={y + 40} fontFamily="sans-serif" fontWeight={700} fontSize={26} fill={color}>{label}</text>
    <Wave x={52} y={y + 78} w={316} h={36} color={color} f={f} amp={amp} seed={seed} />
  </g>
);

const Bed: React.FC<{ x: number; y: number; s?: number; sheet?: string }> = ({ x, y, s = 1, sheet = '#dfe6f2' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-40} width={600} height={160} rx={20} fill="#6a4a30" />
    <rect x={-290} y={-80} width={580} height={110} rx={30} fill={sheet} />
    <rect x={-270} y={-110} width={170} height={60} rx={26} fill="#ffffff" />
    <rect x={-300} y={-200} width={40} height={320} rx={10} fill="#5a3a24" />
  </g>
);

// =============================================================================
const Tale59SleepApp: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(55.1), F(55.4));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.9 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(58.6), F(59.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 230) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const second = prog(f, F(15.6), F(16.3));
  const pauseDim = prog(f, F(20.07), F(20.4)) * (1 - prog(f, F(25.4), F(25.7)));
  const nameOn = prog(f, F(27.75), F(28.1));
  const dontOn = prog(f, F(29.7), F(30.0));
  const lockCheck = (i: number) => prog(f, F(34.8) + i * 6, F(34.8) + i * 6 + 5);
  const newClip = prog(f, F(49.8), F(50.3));
  const tonight = prog(f, F(53.7), F(54.1));
  const ring = 0.5 + 0.5 * Math.sin(f * 0.25);

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright morning bedroom, phone showing two breathers */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#f6ead0" />
          <rect x={700} y={340} width={300} height={360} fill="#cfe8ff" stroke="#c8a878" strokeWidth={14} />
          <circle cx={880} cy={440} r={60} fill="#fff4c0" />
          <Bed x={760} y={1150} s={0.9} />
          <Phone x={110} y={330} s={0.95} glow={1}>
            <ClipRow y={150} time="02:41" label="snoring" color={TEAL} f={f} amp={0.4} />
            <ClipRow y={290} time="03:07" label="2 breathing" color={TEAL} f={f} amp={0.8} hi={1} />
            <Wave x={52} y={290 + 78} w={316} h={36} color={RED} f={f} amp={0.9} seed={2} slow={0.6} />
            <ClipRow y={430} time="04:15" label="quiet" color={TEAL} f={f} amp={0.1} />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: alone in bed, phone on the nightstand */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#1c2236" />
          <circle cx={820} cy={460} r={70} fill="#dfe6f5" opacity={0.6} />
          <Bed x={520} y={1100} s={1.2} sheet="#8a96b8" />
          <ellipse cx={300} cy={960} rx={70} ry={46} fill="#e0c0a0" />
          <rect x={870} y={980} width={170} height={260} fill="#3a2a20" />
          <rect x={910} y={950} width={90} height={30} rx={8} fill="#111318" />
          <rect x={914} y={953} width={82} height={24} rx={6} fill="#5a6aff" opacity={0.6 + 0.4 * ring} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CLIP + PAUSE: the 3:07 clip, a second slower breath */}
        <g opacity={Math.max(sceneOp(f, S.clip), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0a0c18" />
          <Phone x={230} y={360} s={1.45} glow={0.8}>
            <text x={44} y={180} fontFamily="monospace" fontWeight={700} fontSize={64} fill={PALE}>03:07</text>
            <text x={44} y={230} fontFamily="sans-serif" fontSize={24} fill="#8a92b8">sound detected</text>
            <Wave x={44} y={340} w={330} h={90} color={TEAL} f={f} amp={0.8} />
            <g opacity={second}><Wave x={44} y={470} w={330} h={90} color={RED} f={f} amp={0.9} seed={2} slow={0.55} /></g>
            <text x={44} y={600} fontFamily="sans-serif" fontWeight={700} fontSize={26} fill={RED} opacity={second}>2nd source · very close</text>
          </Phone>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WHISPER: next clip, a whisper that says my name */}
        <g opacity={sceneOp(f, S.whisper)}>
          <rect width={1080} height={1350} fill="#08080e" />
          <Phone x={230} y={360} s={1.45} glow={0.6}>
            <text x={44} y={180} fontFamily="monospace" fontWeight={700} fontSize={64} fill={PALE}>03:09</text>
            <text x={44} y={230} fontFamily="sans-serif" fontSize={24} fill="#8a92b8">speech detected</text>
            <Wave x={44} y={360} w={330} h={60} color={VIOLET} f={f} amp={0.5 + 0.5 * nameOn} seed={4} slow={2} />
            <text x={44} y={500} fontFamily="sans-serif" fontWeight={700} fontSize={32} fill={PALE} opacity={nameOn}>"…your name…"</text>
            <text x={44} y={570} fontFamily="sans-serif" fontWeight={700} fontSize={38} fill={RED} opacity={dontOn}>"don't wake up"</text>
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SEARCH: closets, under the bed, every door still bolted */}
        <g opacity={sceneOp(f, S.search)}>
          <rect width={1080} height={1350} fill="#2a2e3e" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${130 + i * 290} 640)`}>
              <rect x={0} y={0} width={240} height={480} fill="#5a4636" stroke="#2a1e14" strokeWidth={10} />
              <rect x={170} y={200} width={50} height={22} rx={6} fill="#c8c8d0" />
              <circle cx={120} cy={-50} r={40} fill={TEAL} opacity={lockCheck(i)} />
              <path d="M 100 -50 L 115 -34 L 142 -66" stroke={NIGHT} strokeWidth={9} fill="none" opacity={lockCheck(i)} />
            </g>
          ))}
          <rect x={0} y={1120} width={1080} height={230} fill="#3a3040" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* MOVE: me on the couch; the phone left alone in the dark bedroom */}
        <g opacity={sceneOp(f, S.move)}>
          <rect width={1080} height={1350} fill="#141826" />
          <rect x={540} y={0} width={10} height={1350} fill="#000" />
          <g>
            <rect x={60} y={940} width={420} height={170} rx={30} fill="#4a5a7a" />
            <rect x={40} y={880} width={60} height={230} rx={20} fill="#3a4a6a" />
            <ellipse cx={170} cy={920} rx={60} ry={40} fill="#e0c0a0" />
            <rect x={120} y={940} width={300} height={70} rx={30} fill="#8a96b8" />
          </g>
          <Bed x={810} y={1120} s={0.75} sheet="#3a4258" />
          <rect x={900} y={930} width={70} height={24} rx={6} fill="#111318" />
          <rect x={904} y={933} width={62} height={18} rx={5} fill="#ff4a3a" opacity={0.5 + 0.5 * ring} />
          <text x={820} y={900} fontFamily="monospace" fontWeight={700} fontSize={24} fill={RED} opacity={0.5 + 0.5 * ring}>● REC</text>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* EMPTY: morning, bedroom clips flatlined all night */}
        <g opacity={sceneOp(f, S.empty)}>
          <rect width={1080} height={1350} fill="#2e3448" />
          <Phone x={230} y={360} s={1.45} glow={0.3}>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <text x={44} y={180 + i * 120} fontFamily="monospace" fontWeight={700} fontSize={26} fill="#8a92b8">{['00:30', '01:45', '02:20', '03:30', '05:10'][i]}</text>
                <rect x={160} y={170 + i * 120} width={210} height={4} fill={TEAL} opacity={0.6} />
              </g>
            ))}
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: one new clip, dated TONIGHT, 3:07 */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0a0a10" />
          <Phone x={230} y={360} s={1.45} glow={newClip}>
            <g opacity={newClip}>
              <rect x={32} y={150} width={356} height={260} rx={22} fill="#2a1418" stroke={RED} strokeWidth={4} />
              <text x={56} y={230} fontFamily="monospace" fontWeight={700} fontSize={64} fill={PALE}>03:07</text>
              <Wave x={56} y={320} w={310} h={60} color={RED} f={f} amp={0.9} seed={2} slow={0.55} />
              <text x={56} y={390} fontFamily="sans-serif" fontWeight={700} fontSize={28} fill={RED} opacity={tonight}>TONIGHT</text>
            </g>
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.58), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#2a0a0a', textShadow: '0 0 18px rgba(255,255,255,0.95)' }}>I LIVE ALONE</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(4.86), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.9)' }}>TWO PEOPLE BREATHING</div>
        </>
      ) : null}

      {/* labels */}
      {label('I LIVE ALONE', 7.11, 8.25, PALE, 66)}
      {label('IT WAS FOR MY SNORING', 8.31, 10.0, TEAL, 58)}
      {label('EVERY MORNING, THE CLIPS', 10.04, 12.4, AMBER, 54)}
      {label('A SECOND BREATH', 15.64, 17.4, RED, 64)}
      {label('RIGHT BESIDE THE MIC', 17.43, 19.7, RED, 58)}
      {label('IT SAYS MY NAME', 27.59, 28.85, PALE, 64)}
      {label("DON'T WAKE UP", 28.88, 31.0, RED, 72)}
      {label('THE CLOSETS. UNDER THE BED.', 32.83, 34.7, PALE, 50)}
      {label('EVERY DOOR STILL LOCKED', 34.77, 37.3, TEAL, 54)}
      {label('I SLEPT ON THE COUCH', 37.91, 39.9, PALE, 60)}
      {label('THE PHONE, ALONE', 39.93, 43.3, RED, 64)}
      {label('THE BEDROOM WAS SILENT', 44.43, 46.25, TEAL, 56)}
      {label('ALL NIGHT LONG', 46.3, 49.0, PALE, 62)}
      {label('ONE NEW CLIP', 49.35, 52.25, AMBER, 66)}
      {label("IT HASN'T HAPPENED YET", 52.29, 55.0, RED, 56)}

      <Sequence from={F(20.07)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="your phone heard someone in your room while you slept. do you play the next clip?" durSec={5.6} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>TWO PEOPLE BREATHING</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>A CANDLELIT ORIGINAL</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original story · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale59SleepApp;
