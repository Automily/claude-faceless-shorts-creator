import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #30: breaking a CD early (immersive, 66s)
// =============================================================================
export const compositionConfig = {
  id: 'Short49CD',
  durationInSeconds: 66.1,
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

// THE MATH (simple interest, illustrative): $10,000. CD 4.5% × 4/12 = $150. Penalty 3 months = $112.50.
// Keep $37.50. Savings 4.0% × 4/12 = $133.33. Cost of chasing 0.5% = $95.83 ≈ $96.

// CUES — from real word times
const BEAT_IN = F(7.4); // "You just beat the bank" @ 7.44
const FIFTY_IN = F(10.55); // "fifty dollars a year" @ 10.60
const FREE_IN = F(12.35); // "Free money, right?" @ 12.38
const MONTH_IN = F(14.0); // "Month four" @ 14.06
const CAR_IN = F(15.5); // "Your transmission dies" @ 15.53
const CASH_IN = F(17.55); // "need the cash" @ 17.59
const BREAK_IN = F(19.65); // "break the CD" @ 19.69
const PAUSE_FROM = F(21.0);
const PAUSE_DUR = F(4.6);
const LEDGER = F(26.4);
const R1 = F(29.15); // "a hundred and fifty dollars" @ 29.18
const R2 = F(34.4); // "A hundred and twelve fifty" @ 34.44
const R3 = F(38.0); // "thirty-seven dollars" @ 38.03
const R4 = F(43.1); // "a hundred thirty-three" @ 43.12
const R4B = F(45.75); // "No penalty" @ 45.77
const R5 = F(49.7); // "ninety-six dollars" @ 49.71
const TWIST = F(52.45); // "A CD only wins" @ 52.49
const T2 = F(56.0); // "Keep your emergency fund liquid" @ 56.02
const T3 = F(58.2); // "lock up only what's left" @ 58.21
const OUTRO = F(61.6); // "Half a percent more" @ 61.63
const LOOP = F(64.9);
const END = F(66.1);

const RateBoard: React.FC<{ name: string; rate: string; color: string; lock?: boolean; glow?: number; broken?: number }> = ({ name, rate, color, lock, glow = 0, broken = 0 }) => (
  <div style={{ width: 360, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '26px 10px', boxShadow: glow > 0.05 ? `0 0 ${50 * glow}px ${color}` : 'none' }}>
    <div style={{ fontSize: 80, transform: `rotate(${-30 * broken}deg) translateY(${-20 * broken}px)` }}>{lock ? (broken > 0.5 ? '🔓' : '🔒') : '🏦'}</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 6 }}>{name}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color }}>{rate}</div>
  </div>
);

const Short49CD: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));

  // boards: frame 0, hook, half-percent beat, outro
  const boardsOp = Math.max(early, prog(f, F(0.4), F(0.8)) * (1 - prog(f, MONTH_IN - 8, MONTH_IN)), outro);
  const beatOp = prog(f, BEAT_IN, BEAT_IN + 6) * (1 - prog(f, FIFTY_IN - 6, FIFTY_IN));
  const fiftyOp = prog(f, FIFTY_IN, FIFTY_IN + 6) * (1 - prog(f, MONTH_IN - 8, MONTH_IN));
  const freeOp = prog(f, FREE_IN, FREE_IN + 6);
  const payoffOp = Math.max(early, outro);

  // the emergency
  const crisisOp = prog(f, MONTH_IN, MONTH_IN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const carOp = prog(f, CAR_IN, CAR_IN + 6);
  const shake = f > CAR_IN && f < CAR_IN + 20 ? Math.sin(f * 2.1) * 10 * (1 - (f - CAR_IN) / 20) : 0;
  const cashOp = prog(f, CASH_IN, CASH_IN + 6);
  const broken = EASE_INOUT(prog(f, BREAK_IN, BREAK_IN + 10));

  // ledger
  const ledgerOp = prog(f, LEDGER, LEDGER + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const r = (at: number) => prog(f, at, at + 6);
  const costPop = 1 + 0.12 * (1 - EASE_INOUT(prog(f, R5, R5 + 10)));

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '10px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 44 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 100 : 60, color }}>{v}</span>
    </div>
  );
  const card = (head: string, body: string, color: string, op: number) => (
    <div style={{ padding: '24px 30px', borderRadius: 18, border: `3px solid ${color}`, marginBottom: 24, opacity: op }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 38, color: '#e6e9ee' }}>{head}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color }}>{body}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'BEAT THE BANK BY 0.5%', color: '#ffffff' },
              { text: 'LOST $96', color: RED },
            ]}
            subtitle="the CD penalty math"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="THE BET" color={TEAL} y={200} at={F(0.9)} until={F(13.8)} />
        <Kicker text="MONTH 4" color={RED} y={200} at={MONTH_IN} until={F(20.8)} />
        <Kicker text="THE REAL MATH" color={GOLD} y={200} at={LEDGER} until={F(52.2)} />
        <Kicker text="WHEN A CD WINS" color={TEAL} y={200} at={TWIST} until={F(61.4)} />

        {/* the two rate boards */}
        {boardsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, display: 'flex', justifyContent: 'space-between', opacity: boardsOp }}>
            <RateBoard name="12-MONTH CD" rate="4.5%" color={TEAL} lock glow={beatOp + fiftyOp} />
            <RateBoard name="SAVINGS" rate="4.0%" color={MUTED} />
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1000, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: boardsOp * (1 - payoffOp) }}>$10,000 locked in</div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1070, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: TEAL, opacity: beatOp }}>you beat the bank ✓</div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1070, textAlign: 'center', opacity: fiftyOp }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>+$50 a year</span>
          <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 44, color: '#e6e9ee', opacity: freeOp }}>  free money? 🤑</span>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1020, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>after breaking it at month 4</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 92, color: RED }}>you lost $96</div>
        </div>

        {/* month 4: the emergency */}
        {crisisOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 470, opacity: crisisOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, width: 640, margin: '0 auto' }}>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{ height: 66, borderRadius: 10, background: i < 4 ? (i === 3 ? RED : '#3a4350') : 'rgba(255,255,255,0.06)', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#e6e9ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>
              ))}
            </div>
            <div style={{ marginTop: 40, fontSize: 150, opacity: carOp, transform: `translateX(${shake}px)` }}>🚗💥</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: carOp }}>transmission: dead</div>
            <div style={{ marginTop: 16, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 44, color: '#e6e9ee', opacity: cashOp }}>you need the cash 💸</div>
            <div style={{ marginTop: 26, display: 'inline-block', padding: '14px 34px', borderRadius: 14, border: `4px solid ${GOLD}`, opacity: broken, transform: `scale(${1 + 0.15 * (1 - broken)})` }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD }}>🔓 BREAK THE CD</span>
            </div>
          </div>
        ) : null}

        {/* the ledger */}
        {ledgerOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, right: 160, top: 480, opacity: ledgerOp }}>
            {row('4 months at 4.5%', '+$150', TEAL, r(R1))}
            {row('penalty: 3 months', '−$112.50', RED, r(R2))}
            {row('you keep', '$37.50', '#ffffff', r(R3))}
            <div style={{ height: 30 }} />
            {row('savings, 4 months at 4%', '$133', TEAL, r(R4))}
            <div style={{ textAlign: 'right', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, padding: '6px 0', opacity: r(R4B) }}>no penalty ✓</div>
            <div style={{ transform: `scale(${costPop})`, transformOrigin: 'right center' }}>{row('chasing 0.5% cost', '−$96', RED, r(R5), true)}</div>
          </div>
        ) : null}

        {/* the twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp }}>
            {card('CD wins only on', "money you won't touch", GOLD, prog(f, TWIST, TWIST + 8))}
            {card('emergency fund', 'savings · liquid 💧', TEAL, r(T2))}
            {card("what's left over", 'CD · locked 🔒', TEAL, r(T3))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="+0.5% rate, broken at month 4. still a win?" durSec={4.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        rates illustrative · penalties vary by bank · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short49CD;
