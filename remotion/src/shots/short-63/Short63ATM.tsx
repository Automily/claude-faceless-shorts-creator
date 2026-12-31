import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #44: out-of-network ATM fees (immersive, 63.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short63ATM',
  durationInSeconds: 63.0,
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

// THE MATH (illustrative): ATM operator $3 + your bank $2 = $5 on a $40 withdrawal = 12.5%.
// Weekly for a year: 52 × $5 = $260.

const SCREEN = F(3.2); // "The screen says the fee is three dollars" @ 3.23
const BANK2 = F(6.35); // "Your bank quietly adds another two" @ 6.37
const PCT = F(8.3); // "twelve and a half percent" @ 8.34
const OWNER = F(13.45); // "the ATM owner charges you" @ 13.47
const LEAVE = F(15.3); // "Then your own bank charges you" @ 15.31
const FIVE40 = F(18.35); // "Five dollars on forty" @ 18.36
const NEVER = F(19.95); // "You'd never accept a twelve percent fee" @ 19.98
const PAUSE_FROM = F(24.4);
const PAUSE_DUR = F(6.8);
const N52 = F(32.75); // "Fifty-two withdrawals" @ 32.78
const D260 = F(34.35); // "Two hundred sixty dollars" @ 34.37
const ALREADY = F(36.4); // "For cash that was already yours" @ 36.44
const CAR = F(39.4); // "That's a car payment" @ 39.43
const GROC = F(40.75); // "Or a month of groceries" @ 40.75
const TWIST = F(46.45); // "Use your own bank's ATMs" @ 46.48
const CASHBACK = F(48.85); // "Get cash back at the grocery register" @ 48.86
const REFUND = F(52.25); // "switch to a bank that refunds ATM fees" @ 52.25
const OUTRO = F(59.05); // "Forty dollars." @ 59.06
const LOOP = F(61.6);
const END = F(63.0);

const Short63ATM: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const atmOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)));
  const showFee3 = Math.max(early, outro, r(SCREEN));
  const showFee2 = Math.max(early, outro, r(BANK2));
  const pctOp = Math.max(early, outro, r(PCT) * (1 - prog(f, F(11.5), F(11.7))));
  const whoOp = prog(f, F(11.7), F(11.9)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));

  const yearOp = prog(f, N52 - 10, N52) * (1 - prog(f, TWIST - 8, TWIST));
  const weeks = EASE_INOUT(prog(f, N52, D260 + 6));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$40 FROM AN ATM', color: '#ffffff' },
              { text: 'FEE: 12.5%', color: RED },
            ]}
            subtitle="paying to touch your own money"
            y={110}
            size={90}
            warm
          />
        </div>

        <Kicker text="TWO FEES, ONE WITHDRAWAL" color={GOLD} y={200} at={F(11.7)} until={F(24.2)} />
        <Kicker text="ONCE A WEEK, FOR A YEAR" color={RED} y={200} at={N52 - 10} until={F(46.2)} />
        <Kicker text="HOW TO PAY $0" color={TEAL} y={200} at={TWIST} until={F(58.8)} />

        {/* the ATM screen */}
        {atmOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 200, right: 240, top: 500, opacity: atmOp }}>
            <div style={{ background: '#2a3240', borderRadius: 24, padding: 24, border: '8px solid #3a4454' }}>
              <div style={{ background: '#0c2a3a', borderRadius: 12, padding: '26px 30px', fontFamily: FONT_MONO, color: '#9ae0ff' }}>
                <div style={{ fontSize: 28, opacity: 0.8 }}>WITHDRAWAL</div>
                <div style={{ fontSize: 64, fontWeight: 700 }}>$40.00</div>
                <div style={{ fontSize: 32, marginTop: 10, color: '#ffd27a', opacity: showFee3 }}>ATM fee: $3.00</div>
                <div style={{ fontSize: 30, marginTop: 6, color: '#ff9aa4', opacity: showFee2 }}>+ your bank: $2.00 (not shown)</div>
              </div>
              <div style={{ marginTop: 18, height: 16, borderRadius: 8, background: '#0a0e14', width: '60%', marginLeft: '20%' }} />
            </div>
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1000, textAlign: 'center', opacity: pctOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$5 to get $40</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: RED }}>12.5% fee</div>
        </div>
        <div style={{ position: 'absolute', left: 140, right: 180, top: 980, opacity: whoOp }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee', opacity: r(OWNER) }}><span>🏧 ATM owner</span><span style={{ color: GOLD, fontFamily: FONT_DISPLAY, fontWeight: 700 }}>$3</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee', marginTop: 10, opacity: r(LEAVE) }}><span>🏦 your bank, "for leaving"</span><span style={{ color: RED, fontFamily: FONT_DISPLAY, fontWeight: 700 }}>$2</span></div>
          <div style={{ marginTop: 20, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: r(FIVE40) }}>$5 on $40</div>
          <div style={{ textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 36, color: MUTED, opacity: r(NEVER) }}>you'd never accept 12% anywhere else</div>
        </div>

        {/* a year of it */}
        {yearOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: yearOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(13, 1fr)', gap: 7 }}>
              {Array.from({ length: 52 }, (_, i) => (
                <div key={i} style={{ height: 56, borderRadius: 6, background: weeks * 52 > i ? RED : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 16, color: INK }}>$5</div>
              ))}
            </div>
            <div style={{ marginTop: 14, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>52 withdrawals</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: r(D260) }}>${Math.round(260 * weeks)}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(ALREADY) }}>for cash that was already yours</div>
            <div style={{ marginTop: 30, display: 'flex', justifyContent: 'center', gap: 30 }}>
              <div style={{ opacity: r(CAR), padding: '18px 26px', borderRadius: 16, border: `3px solid ${GOLD}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: GOLD }}>🚗 a car payment</div>
              <div style={{ opacity: r(GROC), padding: '18px 26px', borderRadius: 16, border: `3px solid ${GOLD}`, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 36, color: GOLD }}>🛒 a month of groceries</div>
            </div>
          </div>
        ) : null}

        {/* how to pay $0 */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: twistOp }}>
            {[
              { t: "🏦 your own bank's ATMs", at: TWIST },
              { t: '🛒 cash back at the register', at: CASHBACK },
              { t: '🔁 a bank that refunds ATM fees', at: REFUND },
            ].map((x) => (
              <div key={x.t} style={{ padding: '24px 30px', borderRadius: 18, border: `3px solid ${TEAL}`, marginBottom: 22, opacity: r(x.at), display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee' }}>{x.t}</span>
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL }}>$0</span>
              </div>
            ))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$5 per withdrawal, once a week. a year of it?" durSec={6.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        fees illustrative, vary by bank & ATM · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short63ATM;
