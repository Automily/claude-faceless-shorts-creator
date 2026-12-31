import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, Stamp, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #49: premium gas in a regular car (immersive, 61.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short68Premium',
  durationInSeconds: 61.2,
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

// THE MATH: premium ≈ $0.80/gal over regular × 15 gal/week = $12/week × 52 = $624/yr.
// AAA (2016): no benefit from premium in vehicles designed for regular.

const TREAT = F(2.6); // "a treat for your car" @ 2.63
const MANUAL = F(4.3); // "Your manual says regular" @ 4.30
const YEAR = F(6.95); // "over six hundred dollars a year" @ 6.99
const CENTS = F(10.8); // "about eighty cents a gallon more" @ 10.85
const GALS = F(13.15); // "Fifteen gallons a week" @ 13.18
const FEEL = F(15.8); // "protecting the engine" @ 15.82
const PAUSE_FROM = F(20.6);
const PAUSE_DUR = F(6.6);
const NOTHING = F(27.75); // "Nothing." @ 27.77
const AAA = F(29.4); // "Studies by AAA" @ 29.41
const NOPOWER = F(32.95); // "No more power" @ 32.98
const NOMPG = F(34.2); // "No better mileage" @ 34.20
const WEEK12 = F(39.0); // "twelve dollars a week" @ 39.03
const YR624 = F(41.6); // "six hundred twenty-four" @ 41.62
const REQUIRED = F(46.0); // "premium required, use it" @ 46.00
const REGULAR = F(48.85); // "If it says regular" @ 48.86
const FEELING = F(50.0); // "paying for a feeling" @ 50.04
const DOOR = F(52.7); // "fuel door" @ 52.76
const OUTRO = F(56.65); // "A treat for your car." @ 56.69
const LOOP = F(59.8);
const END = F(61.2);

const Pump: React.FC<{ label: string; price: string; color: string; op?: number; lit?: number }> = ({ label, price, color, op = 1, lit = 0 }) => (
  <div style={{ width: 230, opacity: op, textAlign: 'center', background: '#1d232b', border: `5px solid ${color}`, borderRadius: 18, padding: '18px 8px', boxShadow: lit > 0.05 ? `0 0 ${40 * lit}px ${color}` : 'none' }}>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>{label}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color }}>{price}</div>
  </div>
);

const Short68Premium: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const pumpOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)));
  const payoffOp = Math.max(early, outro, r(YEAR) * (1 - prog(f, F(9.0), F(9.4))));
  const inHook = f < F(9.2);
  const studyOp = prog(f, F(27.5), F(27.8)) * (1 - prog(f, F(36.6), F(37.0)));
  const yearOp = prog(f, F(36.8), F(37.1)) * (1 - prog(f, F(44.6), F(44.9)));
  const weeks = EASE_INOUT(prog(f, F(40.3), YR624 + 6));
  const twistOp = prog(f, F(44.7), F(45.0)) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'PREMIUM GAS', color: '#ffffff' },
              { text: '−$624 A YEAR', color: RED },
            ]}
            subtitle="in a car built for regular"
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="AT THE PUMP" color={GOLD} y={200} at={F(9.2)} until={F(20.4)} />
        <Kicker text="WHAT AAA FOUND" color={TEAL} y={200} at={F(27.5)} until={F(36.6)} />
        <Kicker text="A YEAR OF IT" color={RED} y={200} at={F(36.8)} until={F(44.6)} />
        <Kicker text="CHECK YOUR CAR" color={TEAL} y={200} at={F(44.7)} until={F(56.4)} />

        {/* the pump */}
        {pumpOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: pumpOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Pump label="REGULAR 87" price="$3.19" color={TEAL} lit={inHook ? 0 : r(MANUAL) * 0} />
              <Pump label="MID 89" price="$3.59" color={MUTED} />
              <Pump label="PREMIUM 93" price="$3.99" color={GOLD} lit={early > 0.5 || outro > 0.5 ? 0 : 1 - r(PAUSE_FROM - 10)} />
            </div>
            {!inHook && outro < 0.5 ? (
              <div style={{ marginTop: 40, textAlign: 'center' }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD, opacity: r(CENTS) }}>+80¢ a gallon</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(GALS) }}>× 15 gallons a week</div>
                <div style={{ marginTop: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(FEEL) }}>"cleaner · smoother · better" ✨</div>
              </div>
            ) : null}
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 840, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>your manual says: regular</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: RED }}>−$624 a year</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 960, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, opacity: inHook && early < 0.5 && outro < 0.5 ? r(TREAT) * (1 - r(YEAR)) : 0 }}>a treat for your car? 🚗✨</div>

        {/* what AAA found */}
        {studyOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: studyOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(AAA) }}>AAA tests · cars built for regular</div>
            {[
              { t: 'more power', at: NOPOWER },
              { t: 'better mileage', at: NOMPG },
            ].map((x) => (
              <div key={x.t} style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', padding: '18px 28px', borderRadius: 16, border: `3px solid ${RED}`, opacity: r(x.at) }}>
                <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee' }}>{x.t}</span>
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED }}>✗</span>
              </div>
            ))}
          </div>
        ) : null}
        {studyOp > 0.01 ? <Stamp text="NOTHING" color={RED} at={NOTHING} until={AAA + 12} x={540} y={760} size={110} rotate={-8} /> : null}

        {/* a year of it */}
        {yearOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: yearOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD }}>80¢ × 15 gal = $12/wk</div>
            <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(13, 1fr)', gap: 7 }}>
              {Array.from({ length: 52 }, (_, i) => (
                <div key={i} style={{ height: 50, borderRadius: 6, background: weeks * 52 > i ? RED : 'rgba(255,255,255,0.06)' }} />
              ))}
            </div>
            <div style={{ marginTop: 14, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>52 weeks</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: r(YR624) }}>${Math.round(624 * weeks)}</div>
          </div>
        ) : null}

        {/* check your car */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp }}>
            <div style={{ padding: '22px 28px', borderRadius: 18, border: `3px solid ${GOLD}`, marginBottom: 22, opacity: r(REQUIRED) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>manual says "premium required"</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD }}>use premium ✓</div>
            </div>
            <div style={{ padding: '22px 28px', borderRadius: 18, border: `3px solid ${TEAL}`, marginBottom: 22, opacity: r(REGULAR) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>manual says "regular"</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(FEELING) }}>premium = paying for a feeling</div>
            </div>
            <div style={{ textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(DOOR) }}>⛽ check inside your fuel door</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="your car needs regular. what does premium do for it?" durSec={6.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        prices illustrative · follow your owner's manual · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short68Premium;
