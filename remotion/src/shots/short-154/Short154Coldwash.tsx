import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #135: hot vs cold laundry (immersive, 65.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short154Coldwash',
  durationInSeconds: 65.1,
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

// THE MATH: ~35c extra per hot load x 6 loads/wk x 50 wks = ~$105 -> ~$100/yr x 10 = ~$1,000+. Illustrative; varies by heater + rates.

const HOT = F(1.7); // "to hot" @ 1.75
const PAYING = F(4.15); // "You're paying extra" @ 4.17
const SETUP = F(7.85);
const ENERGY = F(8.8); // "energy goes into heating the water" @ 8.82
const CARE = F(10.7); // "The clothes don't care" @ 10.74
const DETERGENT = F(12.3); // "Today's detergents are made for cold" @ 12.29
const COST = F(15.35);
const CENTS = F(16.75); // "thirty-five cents more" @ 16.76
const SIX = F(18.55); // "Six loads a week" @ 18.59
const PAUSE_FROM = F(21.95);
const PAUSE_DUR = F(5.8);
const REVEAL = F(27.8); // "Over a thousand dollars" @ 27.83
const ALT = F(32.9); // "Turn the dial to cold" @ 32.93
const COLDDET = F(34.4); // "Use a cold-water detergent" @ 34.40
const FADE = F(36.25); // "Your colors fade less" @ 36.27
const PRINT = F(40.55); // "Here's the fine print" @ 40.58
const SICK = F(42.5); // "Use hot for sick days" @ 42.50
const LABEL = F(46.35); // "anything the care label says" @ 46.38
const RATES = F(48.8); // "Your savings depend" @ 48.80
const MOST = F(52.6); // "But most loads, cold is fine" @ 52.61
const ACTION = F(55.9); // "So on your next load" @ 55.95
const DIAL = F(57.4); // "turn the dial to cold" @ 57.42
const NOTICE = F(58.75); // "see if you notice" @ 58.79
const OUTRO = F(61.3); // loop line @ 61.33
const LOOP = F(63.7);
const END = F(65.1);

const Short154Coldwash: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(1050 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  // CSS washer dial: angle -60 = cold, +60 = hot
  const dial = (angle: number, op: number) => (
    <div style={{ position: 'relative', width: 420, height: 420, margin: '60px auto 0', opacity: op }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 210, background: '#e6e9ee', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} />
      <div style={{ position: 'absolute', left: 10, top: -60, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#4ac0ff' }}>COLD</div>
      <div style={{ position: 'absolute', right: 30, top: -60, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: RED }}>HOT</div>
      <div style={{ position: 'absolute', left: 110, top: 110, width: 200, height: 200, borderRadius: 100, background: '#2a3240', transform: `rotate(${angle}deg)` }}>
        <div style={{ position: 'absolute', left: 92, top: 10, width: 16, height: 80, borderRadius: 8, background: angle > 0 ? RED : '#4ac0ff' }} />
      </div>
    </div>
  );

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color }}>
      <span style={{ color: color === '#1a1d24' ? '#6a6458' : color }}>{k}</span>
      <span>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18)) }}>
          <BigTitle
            lines={[
              { text: 'HOT WASH', color: '#ffffff' },
              { text: 'EVERY LOAD?', color: RED },
            ]}
            subtitle="you're paying for the water"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE WASHER" color={TEAL} y={200} at={SETUP} until={F(21.7)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(40.3)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.1)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 440, opacity: hookOp, textAlign: 'center' }}>
            {dial(60, 1)}
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: hk(PAYING) }}>extra, every single load</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            {chip('most washer energy = heating water', RED, Math.max(0.3, r(ENERGY)), 40)}
            {chip("the clothes don't care", MUTED, r(CARE), 44)}
            {chip("today's detergents: made for cold", TEAL, r(DETERGENT), 40)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('hot load: ~35¢ more', RED, Math.max(0.3, r(CENTS)), 48)}
            {chip('× 6 loads a week', GOLD, r(SIX), 44)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: RED, marginTop: 16, opacity: r(SIX + 40) }}>~$100/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>~$100 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the dial: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}+</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>to heat water for the drain</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('turn the dial to cold', TEAL, 1, 46)}
              {chip('a cold-water detergent', TEAL, r(COLDDET), 44)}
              {chip('less fading · less shrinking', GOLD, r(FADE), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('hot: sick days · diapers · grease', GOLD, Math.max(0.3, r(SICK)), 40)}
            {chip('…and what the care label says', GOLD, r(LABEL), 40)}
            {chip('savings vary: heater + rates', MUTED, r(RATES), 42)}
            {chip('most loads: cold is fine', TEAL, r(MOST), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 440, opacity: actOp, textAlign: 'center' }}>
            {dial(60 - 120 * prog(f, DIAL, DIAL + 12), 1)}
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: TEAL, opacity: r(NOTICE) }}>see if you notice</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="~$100 a year, for ten years. what is that dial really costing you?" durSec={5.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · varies by water heater + rates
      </div>
    </AbsoluteFill>
  );
};

export default Short154Coldwash;
