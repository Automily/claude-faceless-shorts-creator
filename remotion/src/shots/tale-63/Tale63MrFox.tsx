import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #63: "Mr. Fox" (English folk tale; Lady Mary POV)
// Retention rules v2: bright sunny manor + carved "BE BOLD, BE BOLD, BUT NOT TOO BOLD" at frame 0, danger in line 1, pause at 20.28s, 64.7s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale63MrFox',
  durationInSeconds: 64.7,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const GOLD = '#ffc93a';
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const BLOOD = '#a01820';
const NIGHT = '#08070a';

const S = {
  hook: [0, 7.6],
  setup: [7.6, 12.4],
  go: [12.4, 25.0],
  room: [25.0, 33.4],
  hide: [33.4, 39.6],
  hand: [39.6, 45.3],
  feast: [45.3, 53.6],
  end: [53.6, 59.4],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// a carved stone lintel with words
const Lintel: React.FC<{ x: number; y: number; w: number; text: string; size?: number; color?: string; bg?: string }> = ({ x, y, w, text, size = 40, color = '#3a2a1a', bg = '#d8c8a8' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-44} width={w} height={88} rx={10} fill={bg} stroke="#6a5a40" strokeWidth={6} />
    <text x={0} y={size * 0.36} fill={color} fontSize={size} fontWeight={800} textAnchor="middle" fontFamily="serif" letterSpacing={2}>{text}</text>
  </g>
);

const ArchDoor: React.FC<{ x: number; y: number; s?: number; open?: number; dark?: boolean }> = ({ x, y, s = 1, open = 0, dark = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 0 L -130 -260 Q 0 -380 130 -260 L 130 0 Z" fill={dark ? '#000' : '#1a0e08'} />
    <g transform={`scale(${1 - open * 0.8} 1) translate(-130 0)`}>
      <path d="M 0 0 L 0 -260 Q 130 -380 260 -260 L 260 0 Z" fill="#5a3418" stroke="#2a180a" strokeWidth={8} />
      <path d="M 130 0 L 130 -330" stroke="#2a180a" strokeWidth={6} />
      <circle cx={210} cy={-130} r={10} fill={GOLD} />
    </g>
  </g>
);

const Bride: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 Q -70 -220 0 -250 Q 70 -220 90 0 Z" fill="#d8d4cc" opacity={0.75} />
    <circle cx={0} cy={-270} r={42} fill="#e8e4da" />
    <ellipse cx={-14} cy={-274} rx={10} ry={13} fill="#1a1010" />
    <ellipse cx={14} cy={-274} rx={10} ry={13} fill="#1a1010" />
    <path d="M -8 -246 L 8 -246" stroke="#1a1010" strokeWidth={4} />
    <path d="M -60 -300 Q 0 -340 60 -300 L 80 -120 Q 0 -150 -80 -120 Z" fill="#ffffff" opacity={0.35} />
  </g>
);

const Barrel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 -260 Q -190 -130 -150 0 L 150 0 Q 190 -130 150 -260 Z" fill="#7a4a24" />
    {[-210, -60, -10, 140].map((yy) => <rect key={yy} x={-170} y={yy - 70} width={340} height={18} fill="#3a2a1a" />)}
    {[-80, 0, 80].map((xx) => <path key={xx} d={`M ${xx} -255 Q ${xx * 1.15} -130 ${xx} -5`} stroke="#5a3418" strokeWidth={5} fill="none" />)}
  </g>
);

// stylized pale hand with a gold ring (non-graphic)
const Hand: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle cx={10} cy={-70} r={60} fill={GOLD} opacity={0.18} />
    <ellipse cx={0} cy={0} rx={46} ry={56} fill="#e8d8c8" />
    {[-30, -10, 10, 30].map((fx, i) => <rect key={fx} x={fx - 9} y={-120 + (i === 0 || i === 3 ? 16 : 0)} width={18} height={80} rx={9} fill="#e8d8c8" />)}
    <rect x={38} y={-40} width={18} height={56} rx={9} fill="#e8d8c8" transform="rotate(35 47 -12)" />
    <rect x={-1} y={-78} width={22} height={9} rx={4} fill={GOLD} />
    <circle cx={10} cy={-82} r={6} fill="#ffffff" />
    <rect x={-36} y={50} width={72} height={30} rx={8} fill="#f4f0ea" />
  </g>
);

// =============================================================================
const Tale63MrFox: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(59.4), F(59.7));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 7.65 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(61.6), F(62.6)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const flick = 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13);
  const atDoor = prog(f, F(17.3), F(17.8));
  const pauseDim = prog(f, F(20.28), F(20.6)) * (1 - prog(f, F(24.7), F(25.0)));
  const roomOpen = prog(f, F(29.1), F(29.8));
  const climb = prog(f, F(35.2), F(37.4));
  const swing = prog(f, F(42.1), F(42.5));
  const fly = prog(f, F(43.1), F(43.9));
  const smile = prog(f, F(49.2), F(49.7));
  const raise = prog(f, F(54.3), F(55.0));
  const swords = prog(f, F(57.8), F(58.3));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright sunny garden, the manor door with the carved warning */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#9ad0f0" />
          <circle cx={880} cy={160} r={90} fill="#fff6c8" />
          <rect x={120} y={360} width={840} height={760} fill="#c8b490" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={120} y={360 + i * 95} width={840} height={5} fill="#a8946e" />)}
          <path d="M 90 370 L 540 220 L 990 370 Z" fill="#6a4a3a" />
          <rect x={190} y={470} width={130} height={170} fill="#2a3a5a" stroke="#8a7a5a" strokeWidth={10} />
          <rect x={760} y={470} width={130} height={170} fill="#2a3a5a" stroke="#8a7a5a" strokeWidth={10} />
          <ArchDoor x={540} y={1120} s={1.05} />
          <Lintel x={540} y={700} w={820} text="BE BOLD, BE BOLD, BUT NOT TOO BOLD" size={36} />
          <rect x={0} y={1120} width={1080} height={230} fill="#5a9a4a" />
          {[80, 230, 850, 1000].map((x) => <circle key={x} cx={x} cy={1110} r={70} fill="#3a7a3a" />)}
          {[70, 240, 860, 990].map((x, i) => <circle key={x} cx={x + 20} cy={1080} r={12} fill={i % 2 ? '#ff7a9a' : '#ffffff'} />)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: Mr. Fox's portrait, with a fox-shaped shadow behind him */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#3a2418" />
          <path d="M 300 980 L 360 640 L 300 480 L 420 560 L 540 520 L 660 560 L 780 480 L 720 640 L 780 980 Z" fill="#1a0e08" opacity={0.5 + 0.5 * prog(f, F(10.1), F(10.8))} />
          <rect x={330} y={460} width={420} height={560} fill="#8a6a2a" />
          <rect x={355} y={485} width={370} height={510} fill="#2a3048" />
          <circle cx={540} cy={660} r={80} fill="#e8c4a0" />
          <path d="M 460 620 Q 540 540 620 620 L 620 590 Q 540 520 460 590 Z" fill="#8a4a1e" />
          <path d="M 510 700 Q 540 720 570 700" stroke="#5a2a1a" strokeWidth={5} fill="none" />
          <path d="M 400 995 Q 420 780 540 760 Q 660 780 680 995 Z" fill="#6a1a20" />
          <path d="M 520 770 L 540 830 L 560 770 Z" fill="#f2f2f2" />
          <rect x={0} y={1270} width={1080} height={80} fill="#1e140c" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* GO + PAUSE: the gate (BE BOLD, BE BOLD) then the door (BUT NOT TOO BOLD) */}
        <g opacity={sceneOp(f, S.go)}>
          <rect width={1080} height={1350} fill="#5a6a80" />
          <rect x={0} y={1000} width={1080} height={350} fill="#4a5a3a" />
          <g opacity={1 - atDoor}>
            <path d="M 230 1000 L 230 520 Q 540 340 850 520 L 850 1000" stroke="#2a2a30" strokeWidth={30} fill="none" />
            {[290, 380, 470, 560, 650, 740].map((x) => <rect key={x} x={x} y={600} width={14} height={400} fill="#2a2a30" />)}
            <Lintel x={540} y={470} w={560} text="BE BOLD, BE BOLD" size={46} />
          </g>
          <g opacity={atDoor}>
            <rect x={200} y={300} width={680} height={700} fill="#8a7a60" />
            <ArchDoor x={540} y={1000} s={1.3} />
            <Lintel x={540} y={480} w={600} text="BUT NOT TOO BOLD" size={46} />
          </g>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ROOM: the last door, then the brides */}
        <g opacity={sceneOp(f, S.room)}>
          <rect width={1080} height={1350} fill="#140808" />
          <circle cx={540} cy={800} r={460} fill={BLOOD} opacity={0.22 * roomOpen} />
          <g opacity={1 - roomOpen}>
            <ArchDoor x={540} y={1060} s={1.4} />
            <Lintel x={540} y={470} w={900} text="LEST THAT YOUR HEART'S BLOOD" size={36} bg="#a8987a" />
            <Lintel x={540} y={570} w={600} text="SHOULD RUN COLD" size={40} bg="#a8987a" />
          </g>
          <g opacity={roomOpen}>
            <Bride x={260} y={1150} s={0.95} />
            <Bride x={540} y={1120} s={1.1} />
            <Bride x={820} y={1150} s={0.95} />
            <rect x={0} y={1150} width={1080} height={200} fill="#2a1010" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HIDE: stairs, two figures climbing, a barrel in front */}
        <g opacity={sceneOp(f, S.hide)}>
          <rect width={1080} height={1350} fill="#1a1412" />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={560 + i * 70} y={1100 - i * 110} width={520 - i * 70} height={110} fill={i % 2 ? '#3a2a20' : '#2e2018'} />)}
          <g transform={`translate(${600 + 160 * climb} ${980 - 300 * climb})`}>
            <circle cx={0} cy={-160} r={34} fill="#0a0808" />
            <path d="M -40 -126 L 40 -126 L 50 0 L -50 0 Z" fill="#0a0808" />
            <path d="M 50 -110 L 120 -90" stroke="#0a0808" strokeWidth={18} strokeLinecap="round" />
            <circle cx={150} cy={-140} r={30} fill="#2a2228" />
            <path d="M 110 -110 Q 150 -120 190 -110 L 210 20 L 90 20 Z" fill="#e8e0d4" opacity={0.85} />
          </g>
          <Barrel x={300} y={1300} s={1.3} />
          <circle cx={300} cy={940} r={26} fill="#e8c4a0" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* HAND: sword arc, the ringed hand flies into my lap */}
        <g opacity={sceneOp(f, S.hand)}>
          <rect width={1080} height={1350} fill="#140e0c" />
          <path d="M 150 300 Q 540 120 930 420" stroke="#e8eef4" strokeWidth={14} fill="none" opacity={swing * (1 - prog(f, F(42.6), F(43.2)))} strokeLinecap="round" />
          <rect x={0} y={1000} width={1080} height={350} fill="#5a3a5a" />
          <path d="M 120 1000 Q 540 900 960 1000" fill="#6a4a6a" />
          <g opacity={fly}>
            <Hand x={700 - 160 * fly} y={500 + 440 * fly} s={1.4} r={-200 + 230 * fly} />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* FEAST: long table, candles, Mr. Fox smiling at the head */}
        <g opacity={sceneOp(f, S.feast)}>
          <rect width={1080} height={1350} fill="#2a1a12" />
          <circle cx={540} cy={700} r={480} fill={GOLD} opacity={0.08 * flick} />
          <path d="M 340 760 L 740 760 L 1000 1200 L 80 1200 Z" fill="#e8dcc4" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={400 + i * 90} y={700 - (3 - i) * 0} width={14} height={60} fill="#f2ead8" />
              <ellipse cx={407 + i * 90} cy={692} rx={7} ry={14 * flick} fill="#ffb23a" />
            </g>
          ))}
          <g transform="translate(540 660)">
            <circle cx={0} cy={-80} r={56} fill="#e8c4a0" />
            <path d="M -50 -110 Q 0 -160 50 -110 L 50 -130 Q 0 -180 -50 -130 Z" fill="#8a4a1e" />
            <path d={`M -22 -60 Q 0 ${-60 + 18 * smile} 22 -60`} stroke="#5a2a1a" strokeWidth={5} fill="none" />
            <path d="M -90 100 Q -80 -20 0 -20 Q 80 -20 90 100 Z" fill="#6a1a20" />
          </g>
          {[160, 300, 780, 920].map((x, i) => <circle key={x} cx={x} cy={900 + (i % 2) * 30} r={40} fill="#1a100c" />)}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: the hand held up with the ring; swords drawn */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#1a100c" />
          <circle cx={540} cy={700} r={420} fill={GOLD} opacity={0.08} />
          <g opacity={raise}><Hand x={540} y={900 - 200 * raise} s={2.2} r={0} /></g>
          {[-1, 0.6, 1].map((k) => (
            <g key={k} opacity={swords} transform={`translate(${540 + k * 330} 1300) rotate(${k * 18})`}>
              <rect x={-10} y={-520 * swords} width={20} height={520 * swords} fill="#d8e0e8" />
              <rect x={-50} y={0} width={100} height={18} fill="#8a6a2a" />
            </g>
          ))}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1180, textAlign: 'center', opacity: hookOp * hk(1.84), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>CARVED OVER MY FIANCÉ'S DOOR</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1260, textAlign: 'center', opacity: hookOp * hk(5.42), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 56, color: '#ff5a5a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>BEHIND IT: HIS OTHER BRIDES</div>
        </>
      ) : null}

      {/* labels */}
      {label('MR. FOX', 7.95, 9.9, GOLD, 72)}
      {label('NEVER LET ME SEE HIS HOUSE', 10.09, 12.3, PALE, 52)}
      {label('I WENT ALONE', 13.47, 14.5, PALE, 60, 200)}
      {label('ONLY BONES', 31.49, 33.3, RED, 70, 200)}
      {label('BRIDES IN THEIR DRESSES', 29.98, 31.45, PALE, 54, 200)}
      {label('THE GATE CREAKED', 34.12, 35.15, PALE, 60)}
      {label('I HID BEHIND A BARREL', 37.96, 39.5, GOLD, 56)}
      {label("HER RING WOULDN'T COME OFF", 40.2, 41.4, GOLD, 52)}
      {label('INTO MY LAP', 43.44, 45.2, RED, 66)}
      {label('"IT IS NOT SO"', 50.39, 51.65, PALE, 62)}
      {label('"NOR IT WAS NOT SO"', 51.68, 53.5, RED, 62)}
      {label('THE RING STILL ON IT', 55.29, 57.0, GOLD, 58, 180)}
      {label('MY BROTHERS DREW THEIR SWORDS', 57.05, 59.3, RED, 48, 180)}

      <Sequence from={F(20.28)} durationInFrames={F(4.7)}>
        <PauseCard title="PAUSE" subtitle="he never let you see his house. do you open the last door?" durSec={4.7} accent={GOLD} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 72, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>MR. FOX</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: GOLD, letterSpacing: 8 }}>ENGLISH FOLK TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={GOLD} />
      <ProgressBar color={GOLD} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        from English folk tradition · public domain
      </div>
    </AbsoluteFill>
  );
};

export default Tale63MrFox;
