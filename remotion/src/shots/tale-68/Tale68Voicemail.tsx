import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #68: "Don't Open the Door" (ORIGINAL voicemail horror, no brands)
// Retention rules v2: bright kitchen + voicemail on the phone at frame 0, danger in line 1, pause at 20.49s, 62.8s.
// =============================================================================
export const compositionConfig = {
  id: 'Tale68Voicemail',
  durationInSeconds: 62.8,
  fps: 30,
  width: 1080,
  height: 1920,
};

const F = (s: number) => Math.round(s * 30);
const RED = '#ff4a3a';
const PALE = '#eef0f4';
const BLUE = '#8fb4ff';
const NIGHT = '#08070a';

const S = {
  hook: [0, 6.7],
  setup: [6.7, 13.2],
  odd: [13.2, 26.3],
  call: [26.3, 33.9],
  knock: [33.9, 42.4],
  wait: [42.4, 48.9],
  end: [48.9, 55.9],
  loop: [55.9, 62.8],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

const BARS = [18, 34, 52, 28, 60, 44, 22, 56, 38, 64, 30, 48, 20, 42, 58, 26, 50, 36, 24, 46];

// phone; children draw in screen coords (0..400, 0..800)
const Phone: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode; bg?: string }> = ({ x, y, s = 1, children, bg = '#0e1220' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-22} width={444} height={844} rx={60} fill="#15161a" stroke="#3a3c44" strokeWidth={6} />
    <svg x={0} y={0} width={400} height={800} viewBox="0 0 400 800">
      <rect width={400} height={800} rx={42} fill={bg} />
      {children}
    </svg>
  </g>
);

// voicemail row: name, time, waveform with playhead
const VmCard: React.FC<{ y: number; name: string; time: string; played: number; light?: boolean; accent?: string }> = ({ y, name, time, played, light = false, accent = RED }) => (
  <g transform={`translate(20 ${y})`}>
    <rect width={360} height={210} rx={26} fill={light ? '#ffffff' : '#1c2234'} />
    <circle cx={50} cy={56} r={28} fill={accent} />
    <text x={50} y={66} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill="#fff">{name[0]}</text>
    <text x={94} y={52} fontFamily="sans-serif" fontWeight={700} fontSize={30} fill={light ? '#1a1d24' : '#fff'}>{name}</text>
    <text x={94} y={86} fontFamily="monospace" fontSize={22} fill={light ? '#6a6f7a' : '#9aa3b8'}>{time}</text>
    {BARS.map((h, i) => (
      <rect key={i} x={30 + i * 15.5} y={160 - h / 1.4} width={9} height={h / 0.7} rx={4} fill={i / BARS.length < played ? accent : light ? '#c8ccd6' : '#4a5268'} />
    ))}
  </g>
);

// apartment door with peephole, light leaking under it
const Door: React.FC<{ shake: number; open?: number; leak?: string }> = ({ shake, open = 0, leak = '#d8e0ff' }) => (
  <g transform={`translate(${shake} 0)`}>
    <rect x={290} y={260} width={500} height={1000} fill="#0a0a10" />
    <rect x={290} y={1250} width={500} height={10} fill={leak} opacity={0.5} />
    <g transform={`translate(290 260) scale(${1 - 0.25 * open} 1)`}>
      <rect x={0} y={0} width={500} height={1000} fill="#2a2430" stroke="#4a4050" strokeWidth={10} />
      <rect x={60} y={80} width={380} height={360} fill="none" stroke="#3a3240" strokeWidth={8} />
      <rect x={60} y={520} width={380} height={400} fill="none" stroke="#3a3240" strokeWidth={8} />
      <circle cx={250} cy={300} r={14} fill="#0a0a0e" stroke="#7a7080" strokeWidth={4} />
      <circle cx={430} cy={520} r={20} fill="#9a8a6a" />
    </g>
    {open > 0 ? <rect x={290 + 500 * (1 - 0.25 * open)} y={260} width={500 * 0.25 * open} height={1000} fill="#d8e0ff" opacity={0.12} /> : null}
  </g>
);

// =============================================================================
const Tale68Voicemail: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(60.75), F(61.05));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 6.75 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(2.4), F(3.0)), prog(f, F(60.9), F(61.8)));

  const label = (text: string, at: number, until: number, color = PALE, size = 62, top = 240) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.95)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  // playhead: 0 at frame 0 and at the loop frame
  const hookPlay = loopIn > 0 ? 0 : prog(f, F(1.0), F(6.4));
  const pauseDim = prog(f, F(20.49), F(20.8)) * (1 - prog(f, F(25.9), F(26.2)));
  const knockAt = [35.51, 35.84, 36.17];
  const shake = knockAt.reduce((a, k) => a + (t > k && t < k + 0.18 ? Math.sin((t - k) * 90) * 10 : 0), 0);
  const knockRing = (k: number) => (t > k && t < k + 0.6 ? (t - k) / 0.6 : -1);
  const buzz = t > 45.75 && t < 46.6 ? Math.sin(f * 2.4) * 8 : 0;
  const openDoor = prog(f, F(53.4), F(55.4));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* HOOK / LOOP: bright kitchen morning; phone on the counter playing grandma's voicemail */}
        <g opacity={hookOp}>
          <rect width={1080} height={1350} fill="#fff3dc" />
          <rect x={620} y={150} width={360} height={380} fill="#bfe6ff" stroke="#ffffff" strokeWidth={18} />
          <line x1={800} y1={150} x2={800} y2={530} stroke="#fff" strokeWidth={10} />
          <circle cx={900} cy={240} r={46} fill="#fff4b0" />
          <rect x={0} y={1040} width={1080} height={310} fill="#d8b890" />
          <rect x={0} y={1030} width={1080} height={20} fill="#c09a70" />
          <g transform="translate(860 900)">
            <path d="M -60 0 L 60 0 L 50 130 L -50 130 Z" fill="#f2f2f2" />
            <path d="M 60 30 Q 100 40 90 80 Q 80 100 55 95" fill="none" stroke="#f2f2f2" strokeWidth={14} />
          </g>
          <Phone x={150} y={400} s={0.78} bg="#f4f5f8">
            <text x={200} y={70} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={40} fill="#1a1d24">8:12 AM</text>
            <text x={30} y={150} fontFamily="sans-serif" fontWeight={700} fontSize={40} fill="#1a1d24">Voicemail</text>
            <VmCard y={190} name="Grandma" time="1 new message" played={hookPlay} light />
            <rect x={20} y={430} width={360} height={90} rx={22} fill="#e8eaf0" />
            <rect x={20} y={540} width={360} height={90} rx={22} fill="#e8eaf0" />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* SETUP: favorites list, grandma at the top, eleven years untouched */}
        <g opacity={sceneOp(f, S.setup)}>
          <rect width={1080} height={1350} fill="#dfe6f2" />
          <Phone x={250} y={300} s={0.95} bg="#f4f5f8">
            <text x={30} y={90} fontFamily="sans-serif" fontWeight={700} fontSize={44} fill="#1a1d24">Favorites</text>
            {['Grandma', 'Mom', 'Work', 'Sam'].map((n, i) => (
              <g key={n} transform={`translate(20 ${130 + i * 110})`}>
                <rect width={360} height={96} rx={20} fill={i === 0 ? '#ffe2dc' : '#ffffff'} />
                <circle cx={52} cy={48} r={30} fill={i === 0 ? RED : '#9aa3b8'} />
                <text x={52} y={58} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill="#fff">{n[0]}</text>
                <text x={100} y={i === 0 ? 50 : 58} fontFamily="sans-serif" fontWeight={700} fontSize={32} fill="#1a1d24">{n}</text>
                {i === 0 ? <text x={100} y={86} fontFamily="monospace" fontSize={20} fill="#9a5a50" opacity={prog(f, F(9.6), F(10.0))}>last call 2015</text> : null}
              </g>
            ))}
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ODD + PAUSE: the voicemail is stamped 9:47 PM tonight; knocking under her voice */}
        <g opacity={sceneOp(f, S.odd)}>
          <rect width={1080} height={1350} fill="#0a0c14" />
          <Phone x={250} y={300} s={0.95}>
            <text x={200} y={70} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={40} fill="#cfd8ff">8:13 AM</text>
            <VmCard y={130} name="Grandma" time="" played={prog(f, F(13.4), F(19.6))} />
            <text x={114} y={216} fontFamily="monospace" fontWeight={700} fontSize={24} fill={RED} opacity={prog(f, F(14.75), F(15.1))}>TODAY · 9:47 PM</text>
            {[0, 1, 2].map((i) => {
              const k = ((f - F(18.87) + i * 12) % 36) / 36;
              return t > 18.87 ? <circle key={i} cx={200} cy={520} r={30 + k * 140} fill="none" stroke={RED} strokeWidth={5} opacity={(1 - k) * 0.8} /> : null;
            })}
            <text x={200} y={534} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={36} fill={RED} opacity={prog(f, F(18.87), F(19.1))}>knock</text>
          </Phone>
          <rect width={1080} height={1350} fill="#000" opacity={0.45 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* CALL: calling grandma, disconnected, breathing under the static */}
        <g opacity={sceneOp(f, S.call)}>
          <rect width={1080} height={1350} fill="#06070c" />
          <Phone x={250} y={300} s={0.95} bg="#101420">
            <circle cx={200} cy={190} r={80} fill={RED} opacity={0.85} />
            <text x={200} y={212} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill="#fff">G</text>
            <text x={200} y={330} textAnchor="middle" fontFamily="sans-serif" fontWeight={700} fontSize={40} fill="#fff">Grandma</text>
            <text x={200} y={380} textAnchor="middle" fontFamily="monospace" fontSize={26} fill={t > 28.5 ? RED : '#9aa3b8'}>{t > 28.5 ? 'number disconnected' : 'calling...'}</text>
            {Array.from({ length: 24 }).map((_, i) => {
              const breath = t > 30.7 ? 0.5 + 0.5 * Math.sin(t * 2.2) : 0;
              const h = 8 + Math.abs(Math.sin(i * 7.3 + f * 1.7)) * 30 + breath * 60 * Math.exp(-Math.pow((i - 12) / 6, 2));
              return <rect key={i} x={30 + i * 14.5} y={520 - h / 2} width={8} height={h} rx={4} fill={breath > 0 ? '#d8c8ff' : '#4a5268'} />;
            })}
            <circle cx={200} cy={700} r={46} fill="#d83a3a" />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* KNOCK: front door at 9:47, three knocks, her voice through the door */}
        <g opacity={sceneOp(f, S.knock)}>
          <rect width={1080} height={1350} fill="#0c0b12" />
          <rect x={0} y={1260} width={1080} height={90} fill="#16141c" />
          <Door shake={shake} />
          <g transform="translate(900 400)">
            <rect x={-90} y={-46} width={180} height={92} rx={14} fill="#111" stroke="#333" strokeWidth={4} />
            <text x={0} y={18} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={52} fill={RED}>9:47</text>
          </g>
          {knockAt.map((k, i) => {
            const p = knockRing(k);
            return p >= 0 ? <circle key={i} cx={540} cy={700} r={60 + p * 260} fill="none" stroke={PALE} strokeWidth={6} opacity={1 - p} /> : null;
          })}
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* WAIT: dark hallway, phone buzzes on the floor — a voicemail from my own number */}
        <g opacity={sceneOp(f, S.wait)}>
          <rect width={1080} height={1350} fill="#050508" />
          <Phone x={290 + buzz} y={380} s={0.8} bg={t > 45.75 ? '#0e1220' : '#020203'}>
            <g opacity={prog(f, F(45.75), F(46.0))}>
              <text x={200} y={110} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={56} fill="#cfd8ff">9:51</text>
              <rect x={20} y={200} width={360} height={170} rx={26} fill="#e8ecf4" />
              <text x={44} y={250} fontFamily="monospace" fontWeight={700} fontSize={24} fill="#333">NEW VOICEMAIL</text>
              <text x={44} y={300} fontFamily="sans-serif" fontWeight={700} fontSize={32} fill="#1a1d24">from: Me</text>
              <text x={44} y={340} fontFamily="monospace" fontSize={22} fill="#c03030" opacity={prog(f, F(47.14), F(47.4))}>(your own number)</text>
            </g>
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* END: my own voice plays; the door behind it starts to open */}
        <g opacity={sceneOp(f, S.end)}>
          <rect width={1080} height={1350} fill="#0c0b12" />
          <g opacity={0.55}>
            <Door shake={0} open={openDoor} />
          </g>
          <Phone x={330} y={560} s={0.6}>
            <VmCard y={60} name="Me" time="9:51 PM" played={prog(f, F(49.1), F(55.2))} accent={BLUE} />
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* LOOP: next morning, kitchen light returns, one new voicemail */}
        <g opacity={sceneOp(f, S.loop) * (1 - loopIn)}>
          <rect width={1080} height={1350} fill="#2a2a34" />
          <rect width={1080} height={1350} fill="#fff3dc" opacity={prog(f, F(57.7), F(60.5))} />
          <Phone x={250} y={320} s={0.95} bg="#f4f5f8">
            <text x={200} y={70} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={40} fill="#1a1d24">8:12 AM</text>
            <g opacity={prog(f, F(59.5), F(59.9))}>
              <VmCard y={160} name="Grandma" time="1 new message" played={0} light />
            </g>
          </Phone>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook labels */}
      {hookOp > 0.01 ? (
        <>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1110, textAlign: 'center', opacity: hookOp * hk(3.02), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 58, color: '#ffffff', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>SHE DIED 11 YEARS AGO</div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 1200, textAlign: 'center', opacity: hookOp * hk(5.07), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 62, color: '#e8202a', textShadow: '0 0 18px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.95)' }}>"DON'T OPEN THE DOOR"</div>
        </>
      ) : null}

      {/* labels */}
      {label('NEVER DELETED', 7.53, 9.5, '#1a2a4a', 58, 150)}
      {label('11 YEARS. SILENT.', 9.63, 13.1, '#1a2a4a', 58, 150)}
      {label('STAMPED TONIGHT', 14.75, 18.7, PALE, 60, 150)}
      {label('UNDER HER VOICE: KNOCKING', 18.87, 20.4, RED, 50, 150)}
      {label('DISCONNECTED', 28.51, 30.6, PALE, 62, 150)}
      {label('SOMETHING WAS BREATHING', 30.71, 33.8, '#d8c8ff', 54, 150)}
      {label('THREE SLOW KNOCKS', 35.51, 37.1, PALE, 60, 120)}
      {label('"IT\'S COLD. LET ME IN."', 39.31, 42.3, RED, 58, 120)}
      {label('THE KNOCKING STOPPED', 43.74, 45.6, PALE, 56, 200)}
      {label('FROM MY OWN NUMBER', 47.14, 48.8, RED, 60, 200)}
      {label('MY VOICE. SMILING.', 49.47, 51.7, BLUE, 60, 200)}
      {label('"I OPENED IT."', 53.36, 54.4, RED, 70, 200)}
      {label('"COME OUTSIDE."', 54.44, 55.85, RED, 70, 200)}
      {label('ANOTHER VOICEMAIL', 59.52, 60.75, RED, 60, 160)}

      <Sequence from={F(20.49)} durationInFrames={F(5.6)}>
        <PauseCard title="PAUSE" subtitle="a dead woman says don't open the door. do you listen, or call her back?" durSec={5.6} accent={RED} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(8,8,12,0.84)' }}>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 68, whiteSpace: 'nowrap', color: '#ffffff', textShadow: `0 0 30px ${RED}` }}>DON'T OPEN THE DOOR</div>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: BLUE, letterSpacing: 8 }}>AN ORIGINAL TALE</div>
        </div>
      </div>

      <Captions lines={VO} y={1500} accent={RED} />
      <ProgressBar color={RED} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        an original Candlelit tale · fiction
      </div>
    </AbsoluteFill>
  );
};

export default Tale68Voicemail;
