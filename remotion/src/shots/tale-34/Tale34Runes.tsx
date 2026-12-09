import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { Captions, PauseCard, ProgressBar, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_EDITORIAL, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — Candlelit Tales #34: Casting the Runes (M. R. James, 1911)
// Dunning first-person, condensed. Retention rules v2: lamplit desk + rune slip at frame 0,
// danger in line 1, pause at 22.4s, 63.6s. Karswell's death stays off-screen.
// =============================================================================
export const compositionConfig = {
  id: 'Tale34Runes',
  durationInSeconds: 63.6,
  fps: 30,
  width: 1080,
  height: 1920,
};

const EASE = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);
const AMBER = '#ffc874';
const PALE = '#f2ead8';
const RED = '#d8343a';
const NIGHT = '#06080d';

const S = {
  hook: [0, 8.15],
  karswell: [8.15, 15.35],
  tram: [15.35, 19.6],
  pillow: [19.6, 28.0],
  rule: [28.0, 34.8],
  train: [34.8, 46.2],
  church: [46.2, 51.8],
  behind: [51.8, 56.9],
} as const;
const sceneOp = (f: number, [a, b]: readonly [number, number], fade = 8) => Math.min(prog(f, F(a) - fade, F(a)), 1 - prog(f, F(b) - fade, F(b)));

// the rune slip
const RUNES = ['ᚠ', 'ᚱ', 'ᛉ', 'ᚦ', 'ᛟ', 'ᛞ', 'ᚹ', 'ᛇ', 'ᚾ', 'ᛒ', 'ᛗ', 'ᛚ'];
const Slip: React.FC<{ x: number; y: number; w: number; rot?: number; glow?: number; op?: number }> = ({ x, y, w, rot = 0, glow = 0, op = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: op, transform: `rotate(${rot}deg)`, background: '#efe2c2', borderRadius: 6, padding: `${w * 0.05}px ${w * 0.06}px`, boxShadow: `0 0 ${60 * glow}px rgba(216,52,58,${0.7 * glow}), 0 10px 30px rgba(0,0,0,0.5)` }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: w * 0.02, fontSize: w * 0.12, color: RED, fontWeight: 700, lineHeight: 1.1 }}>
      {RUNES.map((r, i) => (
        <span key={i}>{r}</span>
      ))}
    </div>
  </div>
);

// =============================================================================
const Tale34Runes: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;

  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopIn = prog(f, F(56.8), F(57.1));
  const loopState = Math.max(early, loopIn);
  const hookOp = Math.max(sceneOp(f, S.hook), loopIn);
  const hk = (s: number) => Math.max(loopState, t < 8.2 ? prog(f, F(s), F(s) + 5) : 0);
  const titleOp = Math.max(1 - prog(f, F(4.3), F(4.9)), prog(f, F(62.0), F(63.0)));

  const label = (text: string, at: number, until: number, color = PALE, size = 64, top = 300) => (
    <div style={{ position: 'absolute', left: 40, right: 40, top, textAlign: 'center', fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: size, color, textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: prog(f, F(at), F(at) + 5) * (1 - prog(f, F(until) - 4, F(until))) }}>
      {text}
    </div>
  );

  const pauseDim = prog(f, F(22.4), F(22.8)) * (1 - prog(f, F(27.5), F(27.9)));
  const teeth = prog(f, F(20.9), F(21.3));
  const accept = prog(f, F(33.1), F(33.4));
  const caseOn = prog(f, F(40.4), F(40.8));
  const handBack = EASE(prog(f, F(42.8), F(43.6)));
  const stone = EASE(prog(f, F(47.9), F(49.2)));
  const follower = prog(f, F(52.8), F(53.6));

  return (
    <AbsoluteFill style={{ background: NIGHT }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {/* ---------- HOOK / LOOP: the lamplit library desk ---------- */}
        <g opacity={hookOp}>
          <rect width={1080} height={1920} fill="#2a1a10" />
          <circle cx={540} cy={820} r={640} fill={AMBER} opacity={0.22} />
          <circle cx={540} cy={820} r={360} fill={AMBER} opacity={0.2} />
          {/* shelves */}
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <rect x={0} y={120 + k * 180} width={1080} height={14} fill="#3a2414" />
              {Array.from({ length: 18 }, (_, i) => (
                <rect key={i} x={20 + i * 58} y={40 + k * 180} width={44} height={80} fill={['#5a2a20', '#2a3a2a', '#3a2a40', '#6a4a20'][(i + k) % 4]} opacity={0.6} />
              ))}
            </g>
          ))}
          {/* desk */}
          <rect x={0} y={1000} width={1080} height={360} fill="#4a2c18" />
          <rect x={0} y={1000} width={1080} height={16} fill="#6a4026" />
          {/* lamp */}
          <rect x={150} y={760} width={16} height={240} fill="#8a6a3a" />
          <polygon points="90,760 226,760 190,680 126,680" fill="#2a5a3a" />
          {/* papers */}
          <rect x={300} y={930} width={420} height={120} fill="#e8e0cc" transform="rotate(-6 510 990)" />
          <rect x={360} y={920} width={420} height={130} fill="#f2ead8" transform="rotate(4 570 985)" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- KARSWELL ---------- */}
        <g opacity={sceneOp(f, S.karswell)}>
          <rect width={1080} height={1920} fill="#1a1410" />
          <rect x={290} y={440} width={500} height={620} fill="#3a2a1a" stroke="#8a6a3a" strokeWidth={16} />
          <rect x={320} y={470} width={440} height={560} fill="#241a12" />
          <g fill="#0c0806">
            <ellipse cx={540} cy={680} rx={110} ry={130} />
            <path d="M 380 1030 Q 400 840 540 820 Q 680 840 700 1030 Z" />
          </g>
          <ellipse cx={500} cy={670} rx={14} ry={6} fill={AMBER} opacity={0.5} />
          <ellipse cx={580} cy={670} rx={14} ry={6} fill={AMBER} opacity={0.5} />
          {/* the critic's gravestone */}
          <g opacity={prog(f, F(13.5), F(13.9))}>
            <path d="M 840 1340 L 840 1170 Q 840 1110 900 1110 Q 960 1110 960 1170 L 960 1340 Z" fill="#5a5a60" />
            <rect x={880} y={1190} width={40} height={8} fill="#3a3a40" />
            <rect x={896} y={1170} width={8} height={60} fill="#3a3a40" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE TRAM WINDOW ---------- */}
        <g opacity={sceneOp(f, S.tram)}>
          <rect width={1080} height={1920} fill="#14161c" />
          <rect x={120} y={480} width={840} height={600} rx={20} fill="#2a2e38" stroke="#4a4e58" strokeWidth={14} />
          <rect x={150} y={510} width={780} height={540} fill="#0a0c12" />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE PILLOW ---------- */}
        <g opacity={sceneOp(f, S.pillow)}>
          <rect width={1080} height={1920} fill="#0a0c14" />
          <rect x={120} y={860} width={840} height={360} rx={30} fill="#1a2030" />
          <rect x={200} y={780} width={600} height={200} rx={70} fill="#d8d4c8" opacity={0.85} />
          {/* something under the pillow */}
          <g opacity={teeth}>
            <path d="M 300 975 Q 500 1010 700 975" fill="#120a08" />
            {Array.from({ length: 12 }, (_, i) => (
              <polygon key={i} points={`${320 + i * 32},978 ${336 + i * 32},978 ${328 + i * 32},1004`} fill="#e8e2d0" />
            ))}
            {Array.from({ length: 16 }, (_, i) => (
              <line key={i} x1={290 + i * 26} y1={982} x2={284 + i * 26} y2={1010} stroke="#2a1a10" strokeWidth={4} />
            ))}
          </g>
          <rect width={1080} height={1920} fill="#000" opacity={0.5 * pauseDim} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE RULE ---------- */}
        <g opacity={sceneOp(f, S.rule)}>
          <rect width={1080} height={1920} fill="#1a1410" />
          <circle cx={540} cy={820} r={420} fill={RED} opacity={0.08} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE TRAIN CARRIAGE ---------- */}
        <g opacity={sceneOp(f, S.train)}>
          <rect width={1080} height={1920} fill="#1e1612" />
          <rect x={200} y={380} width={680} height={340} rx={24} fill="#0a0e18" stroke="#5a3a24" strokeWidth={18} />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={260 + i * 110} cy={560 + (i % 2) * 30} r={4} fill={AMBER} opacity={0.5} />
          ))}
          {/* seat back */}
          <rect x={140} y={760} width={800} height={420} rx={30} fill="#5a2020" />
          {/* Karswell, opposite */}
          <g fill="#0c0806">
            <ellipse cx={540} cy={820} rx={80} ry={95} />
            <path d="M 400 1180 Q 410 940 540 920 Q 670 940 680 1180 Z" />
          </g>
          {/* ticket case on the seat */}
          <g opacity={caseOn * (1 - handBack)}>
            <rect x={720} y={1110} width={130} height={80} rx={10} fill="#7a4a22" />
            <rect x={740} y={1090} width={90} height={30} fill="#efe2c2" />
          </g>
          {/* handing it back */}
          <g opacity={handBack} transform={`translate(${-200 * handBack} 0)`}>
            <rect x={760} y={1060} width={130} height={80} rx={10} fill="#7a4a22" />
            <rect x={860} y={1070} width={160} height={60} rx={28} fill="#c9a98a" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- THE CHURCH TOWER ---------- */}
        <g opacity={sceneOp(f, S.church)}>
          <rect width={1080} height={1920} fill="#8a96a8" />
          <rect x={0} y={1000} width={1080} height={400} fill="#6a7080" />
          <g fill="#2a2e36">
            <rect x={380} y={360} width={320} height={980} />
            <polygon points="380,360 540,140 700,360" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={i} x={380 + i * 40} y={330} width={24} height={34} />
            ))}
          </g>
          <rect x={480} y={520} width={120} height={180} rx={60} fill="#14161c" />
          {/* the stone */}
          <rect x={640} y={360 + 560 * stone} width={70} height={50} fill="#4a4e56" opacity={1 - prog(f, F(49.3), F(49.6))} transform={`rotate(${stone * 40} 675 ${385 + 560 * stone})`} />
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>

        {/* ---------- SOMEONE BEHIND HIM ---------- */}
        <g opacity={sceneOp(f, S.behind)}>
          <rect width={1080} height={1920} fill="#b8c0cc" />
          <rect x={0} y={1080} width={1080} height={300} fill="#8a909a" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={i * 100} y1={1080} x2={i * 100 - 80} y2={1350} stroke="#7a808a" strokeWidth={4} />
          ))}
          {/* Karswell walking */}
          <g fill="#14100c">
            <ellipse cx={420} cy={760} rx={44} ry={52} />
            <path d="M 350 1100 Q 360 830 420 815 Q 480 830 490 1100 Z" />
            <rect x={380} y={1090} width={26} height={130} />
            <rect x={436} y={1090} width={26} height={130} />
          </g>
          {/* the follower: faceless, close behind */}
          <g opacity={follower} fill="#040404">
            <ellipse cx={640} cy={720} rx={64} ry={78} />
            <path d="M 540 1230 Q 560 820 640 790 Q 720 820 740 1230 Z" />
          </g>
          <rect x={0} y={1350} width={1080} height={570} fill={NIGHT} />
        </g>
      </svg>

      {/* hook: the rune slip */}
      {hookOp > 0.01 ? <Slip x={400} y={790} w={300} rot={-8} glow={hk(4.6)} op={hk(3.85)} /> : null}
      {hookOp > 0.01 ? (
        <div style={{ position: 'absolute', left: 40, right: 40, top: 560, textAlign: 'center', opacity: hookOp * hk(6.3), fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 92, color: RED, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>3 MONTHS</div>
      ) : null}

      {/* tram advertisement */}
      {sceneOp(f, S.tram) > 0.01 ? (
        <div style={{ position: 'absolute', left: 180, width: 720, top: 560, opacity: sceneOp(f, S.tram), textAlign: 'center', fontFamily: FONT_EDITORIAL, color: PALE }}>
          <div style={{ fontSize: 40, fontWeight: 700, opacity: prog(f, F(17.4), F(17.8)) }}>IN MEMORY OF</div>
          <div style={{ fontSize: 64, fontWeight: 900, opacity: prog(f, F(17.6), F(18.0)) }}>JOHN HARRINGTON</div>
          <div style={{ fontSize: 36, fontWeight: 700, color: '#a8a090', marginTop: 10, opacity: prog(f, F(17.8), F(18.2)) }}>DIED SEPT. 18TH, 1889</div>
          <div style={{ fontSize: 54, fontWeight: 900, color: RED, marginTop: 40, opacity: prog(f, F(18.4), F(18.8)) }}>THREE MONTHS<br />WERE ALLOWED.</div>
        </div>
      ) : null}

      {/* the rule */}
      {sceneOp(f, S.rule) > 0.01 ? (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 480, opacity: sceneOp(f, S.rule), textAlign: 'center' }}>
          <div style={{ position: 'relative', height: 260 }}>
            <Slip x={390} y={0} w={300} rot={-4} glow={0.5} />
          </div>
          <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 64, color: PALE, opacity: prog(f, F(30.0), F(30.4)) }}>↩ back to the caster</div>
          <div style={{ marginTop: 30, fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 78, color: RED, opacity: accept }}>AND HE MUST<br />ACCEPT IT</div>
        </div>
      ) : null}

      {/* labels */}
      {label('KARSWELL', 10.6, 13.3, AMBER, 84)}
      {label('THE LAST CRITIC DIED', 13.5, 15.2, PALE, 60)}
      {label('UNDER MY PILLOW', 19.7, 22.3, PALE, 66)}
      {label('KARSWELL FLED TO FRANCE', 35.0, 37.6, PALE, 56)}
      {label('I SAT ACROSS FROM HIM', 37.6, 40.3, PALE, 56)}
      {label('IN HIS TICKET CASE', 40.4, 42.7, AMBER, 60)}
      {label('"THANK YOU."', 45.0, 46.1, PALE, 84)}
      {label('ABBEVILLE, FRANCE', 46.5, 49.9, PALE, 64, 1170)}
      {label('ONTO KARSWELL.', 50.1, 51.7, PALE, 70, 1170)}
      {label('NOBODY SAW ITS FACE', 54.9, 56.7, '#14161c', 64, 220)}

      <Sequence from={F(22.4)} durationInFrames={F(5.5)}>
        <PauseCard title="PAUSE" subtitle="a curse, written on a slip of paper. how do you give it back?" durSec={5.5} accent={AMBER} y={1110} />
      </Sequence>

      {/* title on the hook / loop */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: titleOp }}>
        <div style={{ fontFamily: FONT_EDITORIAL, fontWeight: 900, fontSize: 104, color: PALE, lineHeight: 1.0, textShadow: `0 0 40px ${AMBER}` }}>CASTING<br />THE RUNES</div>
        <div style={{ marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: AMBER, letterSpacing: 6 }}>M. R. JAMES · 1911</div>
      </div>

      <Captions lines={VO} y={1500} accent={AMBER} />
      <ProgressBar color={AMBER} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 250, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: '#6b7280', opacity: 0.7 }}>
        retold from M. R. James (1911)
      </div>
    </AbsoluteFill>
  );
};

export default Tale34Runes;
