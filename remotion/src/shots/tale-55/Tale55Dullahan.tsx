import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #55: "The Dullahan" (Irish folklore; first-person)
// Retention rules v2: bright moonlit lane + headless rider holding his head at frame 0, danger in line 1, pause at 21.74s, 64.6s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale55Dullahan',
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
const GLOW = '#b8ff9a';
const GOLD = '#f5c84a';

const S = {
  hook: [0, 8.7],
  setup: [8.7, 15.9],
  whip: [15.9, 21.5],
  pause: [21.5, 28.2],
  coach: [28.2, 34.9],
  stop: [34.9, 40.4],
  door: [40.4, 46.1],
  gold: [46.1, 52.7],
  end: [52.7, 58.6],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the glowing severed head, grinning
const Head: React.FC<{ x: number; y: number; s?: number; mouth?: number; f: number }> = ({ x, y, s = 1, mouth = 0, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={0} r={90} fill={GLOW} opacity={0.18 + 0.06 * Math.sin(f * 0.3)} />
    <ellipse cx={0} cy={0} rx={46} ry={54} fill="#c8d0a0" />
    <ellipse cx={-17} cy={-10} rx={9} ry={7} fill="#1a1a10" />
    <ellipse cx={17} cy={-10} rx={9} ry={7} fill="#1a1a10" />
    <circle cx={-17} cy={-10} r={3} fill={GLOW} />
    <circle cx={17} cy={-10} r={3} fill={GLOW} />
    <path d={`M -26 18 Q 0 ${34 + mouth * 20} 26 18 Q 0 ${26 + mouth * 10} -26 18 Z`} fill="#1a1a10" />
    <path d="M -40 -40 Q 0 -70 40 -40" stroke="#3a3a2a" strokeWidth={10} fill="none" />
  </g>
);

// headless rider on a black horse, head raised in the right hand
const Rider: React.FC<{ x: number; y: number; s?: number; f: number; mouth?: number; gallop?: number }> = ({ x, y, s = 1, f, mouth = 0, gallop = 1 }) => {
  const g = Math.sin(f * 0.5) * 14 * gallop;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={80} rx={170} ry={70} fill="#0c0c10" />
      <path d="M 140 50 L 220 -40 L 260 -30 L 200 70 Z" fill="#0c0c10" />
      <ellipse cx={250} cy={-36} rx={50} ry={26} fill="#0c0c10" transform="rotate(25 250 -36)" />
      {[-120, -70, 70, 120].map((lx, i) => (
        <rect key={lx} x={lx - 12} y={120} width={24} height={140} rx={10} fill="#0c0c10" transform={`rotate(${(i % 2 ? 1 : -1) * g} ${lx} 120)`} />
      ))}
      <path d="M -150 60 Q -230 80 -240 180" stroke="#0c0c10" strokeWidth={24} fill="none" strokeLinecap="round" />
      {/* rider: cape, torso, no head */}
      <path d="M -90 40 L -60 -150 L 60 -150 L 80 40 Z" fill="#1a1a24" />
      <path d="M -60 -150 L -170 60 L -60 40 Z" fill="#14141c" />
      <rect x={-34} y={-172} width={68} height={26} rx={8} fill="#5a1a1a" />
      <path d="M 50 -140 L 140 -230" stroke="#1a1a24" strokeWidth={34} strokeLinecap="round" />
      <Head x={150} y={-290} s={0.9} mouth={mouth} f={f} />
    </g>
  );
};

const Cottage: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-120} width={320} height={220} fill="#d8d0c0" />
    <path d="M -190 -110 L 0 -240 L 190 -110 Z" fill="#7a6a3a" />
    <rect x={-40} y={0} width={80} height={100} fill="#4a2e1a" />
    <rect x={70} y={-70} width={60} height={60} fill={lit > 0 ? AMBER : '#2a2e3a'} opacity={lit > 0 ? 0.4 + 0.6 * lit : 1} />
  </g>
);

// =============================================================================
const Tale55Dullahan: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(58.6), F(58.9));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.75 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(3.0), F(3.6)), prog(f, F(61.3), F(62.3)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const whipSwing = Math.sin(f * 0.18) * 18;
  const eyeHit = prog(f, F(19.9), F(20.3));
  const pauseDim = prog(f, F(21.74), F(22.1)) * (1 - prog(f, F(27.6), F(28.0)));
  const coachX = 1300 - (f - F(28.2)) * 9;
  const call = t > 38.2 && t < 40.3 ? 1 : 0;
  const dawn = prog(f, F(40.6), F(41.4));
  const turn = prog(f, F(43.6), F(44.3));
  const shine = prog(f, F(47.6), F(48.1));
  const under = 1 - prog(f, F(55.6), F(57.0));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright full-moon lane, the rider holding his head */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#5a7ab8" />
          <circle cx={820} cy={520} r={120} fill="#f4f6ff" />
          <circle cx={820} cy={520} r={220} fill="#f4f6ff" opacity={0.15} />
          <path d="M 0 1000 Q 300 940 540 980 T 1080 960 L 1080 1350 L 0 1350 Z" fill="#3a5a3a" />
          <path d="M 380 1350 Q 520 1100 600 990 L 680 990 Q 640 1100 760 1350 Z" fill="#b8b0a0" />
          <rect x={0} y={1060} width={300} height={60} fill="#6a6a70" />
          <Rider x={470} y={880} s={1.0} f={f} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: grandmother by the fire */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#2a1a10" />
          <circle cx={300} cy={1000} r={360} fill={AMBER} opacity={0.12 * flick} />
          <rect x={120} y={840} width={360} height={300} fill="#3a2a20" />
          <path d={`M 220 1120 Q 300 ${960 - 20 * flick} 380 1120 Z`} fill="#ff9a3a" />
          <path d={`M 260 1120 Q 300 ${1010 - 20 * flick} 340 1120 Z`} fill="#ffd060" />
          <path d="M 600 1300 L 640 820 Q 760 760 880 820 L 920 1300 Z" fill="#3a3a4a" />
          <circle cx={760} cy={730} r={80} fill="#d8b898" />
          <path d="M 670 720 Q 760 600 850 720 L 850 780 Q 760 680 670 780 Z" fill="#6a5a6a" />
          <path d="M 730 770 Q 760 760 790 770" stroke="#5a2a1a" strokeWidth={5} fill="none" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WHIP + PAUSE: the spine whip; it takes your eye */}
        <g opacity={Math.max(sceneOp(f, S.whip), sceneOp(f, S.pause))}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <g transform={`rotate(${whipSwing} 220 1200)`}>
            <rect x={190} y={1100} width={60} height={200} rx={20} fill="#1a1a24" />
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i / 15) * 1.6;
              const px = 220 + Math.sin(a) * 600;
              const py = 1120 - Math.sin(a * 0.9) * 400 - i * 6;
              return <g key={i}><ellipse cx={px} cy={py} rx={24 - i * 0.8} ry={16 - i * 0.5} fill="#e8e0c8" /><rect x={px - 6} y={py - 26} width={12} height={16} fill="#d8d0b8" /></g>;
            })}
          </g>
          <g opacity={1 - eyeHit}>
            <ellipse cx={820} cy={560} rx={90} ry={50} fill="#f4f0e8" />
            <circle cx={820} cy={560} r={34} fill="#3a6aa8" />
            <circle cx={820} cy={560} r={14} fill="#111" />
          </g>
          <ellipse cx={820} cy={560} rx={90} ry={50 * eyeHit} fill="#5a1a1a" opacity={eyeHit} />
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* COACH: black coach, six headless horses, silent */}
        <g opacity={sceneOp(f, S.coach)}>
          <rect width={1080} height={1350} fill="#0e1424" />
          <circle cx={200} cy={500} r={70} fill="#dfe8f5" opacity={0.8} />
          <rect x={0} y={1040} width={1080} height={310} fill="#1a2018" />
          <g transform={`translate(${coachX} 0)`}>
            {[0, 1, 2].map((i) => [0, 1].map((j) => (
              <g key={`${i}${j}`} transform={`translate(${-560 + i * 170 + j * 30} ${900 + j * 40})`}>
                <ellipse cx={0} cy={0} rx={70} ry={34} fill="#06060a" />
                <rect x={-50} y={20} width={14} height={90} fill="#06060a" transform={`rotate(${Math.sin(f * 0.5 + i) * 14} -43 20)`} />
                <rect x={36} y={20} width={14} height={90} fill="#06060a" transform={`rotate(${-Math.sin(f * 0.5 + i) * 14} 43 20)`} />
                <path d="M -70 -10 L -96 -40 L -80 -46 L -60 -24 Z" fill="#06060a" />
                <ellipse cx={-92} cy={-44} rx={10} ry={6} fill="#5a1a1a" />
              </g>
            )))}
            <rect x={0} y={760} width={300} height={220} rx={20} fill="#06060a" />
            <rect x={40} y={800} width={90} height={80} fill="#3a1a1a" opacity={0.6} />
            <circle cx={60} cy={1000} r={60} fill="none" stroke="#06060a" strokeWidth={14} />
            <circle cx={250} cy={1000} r={60} fill="none" stroke="#06060a" strokeWidth={14} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* STOP: at my neighbor's gate; the head calls a name */}
        <g opacity={sceneOp(f, S.stop)}>
          <rect width={1080} height={1350} fill="#101828" />
          <circle cx={900} cy={480} r={60} fill="#dfe8f5" opacity={0.85} />
          <rect x={0} y={1050} width={1080} height={300} fill="#1a2418" />
          <Cottage x={780} y={940} s={0.9} />
          <rect x={560} y={980} width={14} height={120} fill="#5a5a60" />
          <rect x={640} y={980} width={14} height={120} fill="#5a5a60" />
          <rect x={560} y={1000} width={94} height={10} fill="#5a5a60" />
          <Rider x={300} y={830} s={0.85} f={f} mouth={call ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.4)) : 0} gallop={0} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* DOOR: grey dawn; then the rider turns toward my house */}
        <g opacity={sceneOp(f, S.door)}>
          <rect width={1080} height={1350} fill="#1a2030" />
          <rect width={1080} height={1350} fill="#8a96a8" opacity={0.6 * dawn * (1 - turn)} />
          <rect x={0} y={1050} width={1080} height={300} fill="#2a3428" />
          <g opacity={1 - turn}><Cottage x={540} y={940} s={1.3} /></g>
          <g opacity={turn}>
            <Cottage x={820} y={960} s={1.0} lit={1} />
            <g transform="translate(260 840) scale(-1 1)"><Rider x={0} y={0} s={0.75} f={f} gallop={0} /></g>
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GOLD: my fist around grandmother's gold pin */}
        <g opacity={sceneOp(f, S.gold)}>
          <rect width={1080} height={1350} fill="#120c08" />
          <circle cx={540} cy={820} r={340} fill={GOLD} opacity={0.12 * shine} />
          <path d="M 300 1350 L 360 1000 Q 540 900 720 1000 L 780 1350 Z" fill="#d8b898" />
          <ellipse cx={540} cy={900} rx={190} ry={130} fill="#d8b898" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${420 + i * 70} 820 Q ${450 + i * 70} 780 ${480 + i * 70} 820`} stroke="#b89878" strokeWidth={8} fill="none" />)}
          <g opacity={shine}>
            <rect x={520} y={680} width={16} height={180} rx={6} fill={GOLD} transform="rotate(20 528 770)" />
            <circle cx={500} cy={700} r={30} fill={GOLD} />
            <circle cx={500} cy={700} r={14} fill="#fff0b0" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: inside, the door; hoof-shadow light under it fades away */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#1a120c" />
          <circle cx={540} cy={800} r={460} fill={AMBER} opacity={0.06 * flick} />
          <rect x={330} y={420} width={420} height={800} fill="#4a2e1a" stroke="#2a1a10" strokeWidth={16} />
          <rect x={330} y={1206} width={420} height={14} fill={GLOW} opacity={0.6 * under} />
          {[0, 1].map((i) => <rect key={i} x={420 + i * 170} y={1206} width={60} height={14} fill="#000" opacity={under} />)}
          <circle cx={700} cy={820} r={16} fill="#c8a050" />
          <rect x={0} y={1220} width={1080} height={130} fill="#2a1e14" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.0), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.95)' }}>THE RIDER HAD NO HEAD</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(6.5), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#c0141a', textShadow: '0 0 18px rgba(255,255,255,0.9)' }}>IT WAS SMILING AT ME</div>
        </>
      ) : null}

      {/* labels */}
      {label('GRANDMOTHER WARNED ME', 9.1, 11.7, AMBER, 56)}
      {label('THE DULLAHAN', 11.8, 12.95, PALE, 70)}
      {label('WHEN HE STOPS, SOMEONE DIES', 13.0, 15.8, RED, 50)}
      {label('A HUMAN SPINE', 16.8, 18.25, PALE, 66)}
      {label('IT TAKES YOUR EYE', 18.3, 21.4, RED, 62)}
      {label('THE BLACK COACH', 29.4, 30.3, PALE, 64)}
      {label('SIX HEADLESS HORSES', 30.35, 32.4, RED, 58)}
      {label('NO SOUND', 32.45, 34.8, PALE, 70)}
      {label("MY NEIGHBOR'S GATE", 35.85, 36.9, PALE, 60)}
      {label('IT CALLED ONE NAME', 36.95, 40.3, RED, 60)}
      {label('OLD TOM WAS DEAD', 41.25, 43.3, PALE, 62)}
      {label('TOWARD MY HOUSE', 43.35, 46.0, RED, 62)}
      {label("GRANDMOTHER'S GOLD", 47.1, 49.3, AMBER, 60)}
      {label('THE ONE THING HE FEARS', 49.35, 52.6, AMBER, 56)}
      {label('OUTSIDE MY DOOR', 53.4, 55.4, RED, 62)}
      {label('THEY RODE AWAY', 55.45, 58.5, PALE, 62)}

      <Sequence from={F(21.74)} durationInFrames={F(6.3)}>
        <PauseCard title="PAUSE" subtitle="a headless rider is coming down your road. do you hide, or do you watch?" durSec={6.3} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 70, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>THE DULLAHAN</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 8 }}>IRISH FOLKLORE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from Irish folklore · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale55Dullahan;
