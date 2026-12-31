import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #29: driving to save 10¢ a gallon (immersive, 67s)
// =============================================================================
export const compositionConfig = {
  id: 'Short48Gas',
  durationInSeconds: 67.0,
  fps: 30,
  width: 1080,
  height: 1920,
};

const TEAL = '#4db8a8';
const GOLD = '#f5d76e';
const RED = '#ef5f6b';
const MUTED = '#8b96a5';
const INK = '#0f1216';
const EASE_INOUT = Easing.bezier(0.37, 0, 0.63, 1);
const F = (s: number) => Math.round(s * 30);

// THE MATH: 15 gal × $0.10 = $1.50 saved. Detour 10 mi / 25 mpg = 0.4 gal × $3.19 = $1.28.
// Net $0.22 for ~20 min → $0.67/hr. (Wear & tear makes it worse.)

// =============================================================================
// CUES — global frames from the real voice
// =============================================================================
const SIGN2_IN = F(3.0); // "it's three nineteen" @ 3.05
const DRIVE_IN = F(5.5); // "So you drive over" @ 5.52
const HOOK_OUT = F(6.8);
const BRAIN_IN = F(8.9); // "Your brain loves a lower number" @ 8.96
const TANK_IN = F(11.75); // "Your tank holds fifteen gallons" @ 11.77
const SAVE150 = F(15.5); // "a dollar fifty saved" @ 15.56
const ROUTE_IN = F(17.95); // "five miles there" @ 18.32
const BACK_IN = F(19.7); // "five miles back" @ 19.71
const TEN_IN = F(21.15); // "Ten extra miles" @ 21.15
const MPG_IN = F(23.55); // "twenty-five miles per gallon" @ 23.58
const PAUSE_FROM = F(26.9); // "Pause." @ 26.91
const PAUSE_DUR = F(4.7);
const REVEAL = F(32.25); // "Ten miles burns point four gallons" @ 32.3
const GAL_IN = F(33.3); // "point four gallons" @ 33.30
const COST_IN = F(36.45); // "a dollar twenty-eight" @ 36.46
const NET_IN = F(40.2); // "twenty-two cents" @ 40.25
const HOUR_IN = F(44.7); // "sixty-seven cents an hour" @ 44.74
const WEAR_IN = F(48.25); // "the wear on your car" @ 48.28
const TWIST = F(52.05); // "Cheap gas only wins" @ 52.1
const WAY_IN = F(54.2); // "on your way" @ 54.2
const DETOUR_IN = F(55.4); // "A detour eats the discount" @ 55.41
const LOSS_IN = F(58.9); // "turns it into a loss" @ 58.95
const OUTRO = F(62.05); // "Ten cents cheaper." @ 62.07
const LOOP = F(65.35);
const END = F(67.0);

const Sign: React.FC<{ price: string; label: string; color: string; glow?: number; op?: number }> = ({ price, label, color, glow = 0, op = 1 }) => (
  <div style={{ width: 340, opacity: op, textAlign: 'center' }}>
    <div style={{ background: '#1d232b', border: `6px solid ${color}`, borderRadius: 18, padding: '18px 10px', boxShadow: glow > 0.05 ? `0 0 ${40 * glow}px ${color}` : 'none' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>⛽ REGULAR</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 88, color }}>{price}</div>
    </div>
    <div style={{ width: 20, height: 120, background: '#2a2f38', margin: '0 auto' }} />
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#e6e9ee' }}>{label}</div>
  </div>
);

const Short48Gas: React.FC = () => {
  const f = useCurrentFrame();

  const punch =
    f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));

  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));

  // the two signs (f0, hook, brain beat, outro)
  const signsOp = Math.max(early, prog(f, F(0.4), F(0.8)) * (1 - prog(f, TANK_IN - 8, TANK_IN)), outro);
  const sign2 = Math.max(early, prog(f, SIGN2_IN, SIGN2_IN + 6), outro);
  const brain = prog(f, BRAIN_IN, BRAIN_IN + 8) * (1 - prog(f, TANK_IN - 8, TANK_IN));
  const payoffOp = Math.max(early, outro);

  // the tank
  const tankOp = prog(f, TANK_IN, TANK_IN + 8) * (1 - prog(f, ROUTE_IN - 8, ROUTE_IN));
  const save150 = prog(f, SAVE150, SAVE150 + 6);

  // the route map
  const routeOp = Math.max(prog(f, ROUTE_IN, ROUTE_IN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)), 0);
  const there = EASE_INOUT(prog(f, ROUTE_IN, BACK_IN));
  const back = EASE_INOUT(prog(f, BACK_IN, TEN_IN));
  const tenOp = prog(f, TEN_IN, TEN_IN + 6);
  const mpgOp = prog(f, MPG_IN, MPG_IN + 6);

  // the math ledger
  const ledgerOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const galOp = prog(f, GAL_IN, GAL_IN + 6);
  const costOp = prog(f, COST_IN, COST_IN + 6);
  const netOp = prog(f, NET_IN, NET_IN + 6);
  const netPop = 1 + 0.12 * (1 - EASE_INOUT(prog(f, NET_IN, NET_IN + 10)));
  const hourOp = prog(f, HOUR_IN, HOUR_IN + 6);
  const wearOp = prog(f, WEAR_IN, WEAR_IN + 6);

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const wayOp = prog(f, WAY_IN, WAY_IN + 6);
  const detourOp = prog(f, DETOUR_IN, DETOUR_IN + 6);
  const lossOp = prog(f, LOSS_IN, LOSS_IN + 6);

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  // route geometry (map)
  const HOME = { x: 260, y: 1040 };
  const STN = { x: 820, y: 640 };
  const carPos = f < BACK_IN
    ? { x: HOME.x + (STN.x - HOME.x) * there, y: HOME.y + (STN.y - HOME.y) * there }
    : { x: STN.x + (HOME.x - STN.x) * back, y: STN.y + (HOME.y - STN.y) * back };

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 46 : 40, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 110 : 64, color }}>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '10¢ CHEAPER GAS', color: '#ffffff' },
              { text: 'SAVED: 22¢', color: RED },
            ]}
            subtitle="the detour math nobody does"
            y={110}
            size={84}
            warm
          />
        </div>

        <Kicker text="THE TANK" color={TEAL} y={200} at={TANK_IN} until={F(17.8)} />
        <Kicker text="THE DETOUR" color={GOLD} y={200} at={ROUTE_IN} until={F(26.7)} />
        <Kicker text="THE REAL SAVINGS" color={RED} y={200} at={REVEAL} until={F(51.9)} />
        <Kicker text="WHEN IT WINS" color={TEAL} y={200} at={TWIST} until={F(61.9)} />

        {/* the signs */}
        {signsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, display: 'flex', justifyContent: 'space-between', opacity: signsOp }}>
            <Sign price="$3.29" label="here" color={MUTED} />
            <Sign price="$3.19" label="5 miles away" color={TEAL} glow={brain} op={sign2} />
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: brain }}>10¢ cheaper! 🧠✨</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>after the 10-mile detour</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED }}>you saved $0.22</div>
        </div>

        {/* the tank */}
        {tankOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 540, opacity: tankOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, width: 600, margin: '0 auto' }}>
              {Array.from({ length: 15 }, (_, i) => (
                <div key={i} style={{ height: 90, borderRadius: 10, background: i < 15 * EASE_INOUT(prog(f, TANK_IN, TANK_IN + 40)) ? GOLD : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: INK }}>10¢</div>
              ))}
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 44, color: '#e6e9ee' }}>15 gallons × 10¢</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: TEAL, opacity: save150 }}>$1.50</div>
          </div>
        ) : null}

        {/* the map */}
        {routeOp > 0.01 ? (
          <div style={{ opacity: routeOp }}>
            <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
              {[0, 1, 2, 3, 4].map((i) => <line key={`h${i}`} x1={120} y1={540 + i * 140} x2={940} y2={540 + i * 140} stroke="#1f262e" strokeWidth={22} />)}
              {[0, 1, 2, 3, 4].map((i) => <line key={`v${i}`} x1={180 + i * 180} y1={480} x2={180 + i * 180} y2={1160} stroke="#1f262e" strokeWidth={22} />)}
              <path d={`M ${HOME.x} ${HOME.y} L ${STN.x} ${STN.y}`} stroke={GOLD} strokeWidth={10} strokeDasharray="20 14" />
              <text x={HOME.x} y={HOME.y + 70} textAnchor="middle" fontSize={60}>🏠</text>
              <text x={STN.x} y={STN.y - 30} textAnchor="middle" fontSize={60}>⛽</text>
              <circle cx={carPos.x} cy={carPos.y} r={26} fill={TEAL} />
            </svg>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 1190, textAlign: 'center' }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD, opacity: tenOp }}>+10 miles</span>
              <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, color: MUTED, opacity: mpgOp }}>  · 25 mpg</span>
            </div>
          </div>
        ) : null}

        {/* the ledger */}
        {ledgerOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: ledgerOp }}>
            {row('10 mi ÷ 25 mpg', '0.4 gal', '#ffffff', galOp)}
            {row('× $3.19', '−$1.28', RED, costOp)}
            {row('cheaper fill-up', '+$1.50', TEAL, costOp)}
            <div style={{ transform: `scale(${netPop})`, transformOrigin: 'right center' }}>{row('you saved', '$0.22', GOLD, netOp, true)}</div>
            <div style={{ marginTop: 20, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: hourOp }}>≈ 67¢ an hour 🕒</div>
            <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: MUTED, opacity: wearOp }}>+ wear on your car 🔧 (worse)</div>
          </div>
        ) : null}

        {/* the twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 560, opacity: twistOp }}>
            <div style={{ padding: '26px 30px', borderRadius: 18, border: `3px solid ${TEAL}`, marginBottom: 24, opacity: wayOp }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee' }}>already on your way</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: TEAL }}>+$1.50 ✓</div>
            </div>
            <div style={{ padding: '26px 30px', borderRadius: 18, border: `3px solid ${GOLD}`, marginBottom: 24, opacity: detourOp }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee' }}>small detour</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>≈ $0</div>
            </div>
            <div style={{ padding: '26px 30px', borderRadius: 18, border: `3px solid ${RED}`, opacity: lossOp }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee' }}>bigger detour</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED }}>you lose money</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="10¢ off, 10-mile detour. did you save?" durSec={4.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        prices illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short48Gas;
