import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #41: the delivered burrito (immersive, 64.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short60Delivery',
  durationInSeconds: 64.7,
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

// THE MATH (illustrative): pickup $15 + 8% tax = $16.20. App: menu $17.50 + service 15% $2.62 + delivery $3.99
// + tax $1.40 + tip $4.00 = $29.51. Extra $13.31/order × 104 = $1,384/yr. Once a week instead: ≈ $692 back.

const THIRTY = F(3.8); // "The app says thirty" @ 3.81
const YEAR = F(8.25); // "almost fourteen hundred" @ 8.28
const MENU = F(11.6); // "the menu price in the app is higher" @ 11.63
const STORE = F(13.9); // "Fifteen in the store" @ 13.92
const APP = F(15.4); // "seventeen fifty on your phone" @ 15.44
const SVC = F(18.25); // "a service fee" @ 18.27
const DELIV = F(19.5); // "A delivery fee" @ 19.55
const TAX = F(20.7); // "Tax" @ 20.75
const TIP = F(22.0); // "a four dollar tip" @ 22.06
const PAUSE_FROM = F(25.95);
const PAUSE_DUR = F(5.8);
const DELIVERED = F(32.55); // "Delivered: twenty-nine fifty-one" @ 32.58
const PICKED = F(35.1); // "Picked up: sixteen twenty" @ 35.12
const EXTRA = F(38.15); // "thirteen dollars and thirty-one cents" @ 38.19
const DOUBLE = F(40.8); // "Almost double" @ 40.82
const YEARLY = F(46.15); // "thirteen hundred eighty-four" @ 46.17
const DRIVE = F(48.9); // "For the drive you didn't make" @ 48.90
const TWIST = F(52.6); // "You don't have to quit" @ 52.64
const ONCE = F(54.2); // "Pick up once a week" @ 54.22
const BACK = F(56.3); // "almost seven hundred dollars back" @ 56.33
const OUTRO = F(59.7); // "A fifteen dollar burrito." @ 59.74
const LOOP = F(63.4);
const END = F(64.7);

const Short60Delivery: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  const payoffOp = Math.max(early, outro);
  const hookOp = prog(f, F(0.4), F(0.8)) * (1 - prog(f, MENU - 16, MENU - 8));
  const receiptOp = prog(f, MENU - 8, MENU) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const compareOp = prog(f, DELIVERED - 10, DELIVERED) * (1 - prog(f, TWIST - 8, TWIST));
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const line = (k: string, v: string, op: number, color = INK, bold = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: bold ? FONT_DISPLAY : FONT_MONO, fontWeight: 700, fontSize: bold ? 52 : 34, color, padding: '6px 0', opacity: op }}>
      <span>{k}</span><span>{v}</span>
    </div>
  );

  const BW = 760;
  const bar = (label: string, amount: number, color: string, op: number) => (
    <div style={{ marginBottom: 30, opacity: op }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: BW, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 8 }}>
        <span>{label}</span><span style={{ color }}>${amount.toFixed(2)}</span>
      </div>
      <div style={{ width: BW, height: 80, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
        <div style={{ width: (BW * amount * op) / 29.51, height: 80, borderRadius: 12, background: color }} />
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'A $15 BURRITO', color: '#ffffff' },
              { text: 'DELIVERED: $29.51', color: RED },
            ]}
            subtitle="what the app adds up"
            y={110}
            size={88}
            warm
          />
        </div>

        <Kicker text="YOUR CART" color={GOLD} y={200} at={MENU - 8} until={F(25.7)} />
        <Kicker text="DELIVERED VS PICKED UP" color={RED} y={200} at={DELIVERED - 10} until={F(52.4)} />
        <Kicker text="YOU DON'T HAVE TO QUIT" color={TEAL} y={200} at={TWIST} until={F(59.5)} />

        {/* frame 0 / outro */}
        {payoffOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 540, opacity: payoffOp }}>
            {bar('picked up', 16.2, TEAL, 1)}
            {bar('delivered', 29.51, RED, 1)}
          </div>
        ) : null}

        {/* hook: the app */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 200, right: 240, top: 520, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ fontSize: 160 }}>🌯</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>in the store: $15</div>
            <div style={{ marginTop: 20, padding: '20px 30px', borderRadius: 24, background: '#ff5a3a', color: '#fff', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, opacity: r(THIRTY) }}>Pay $29.51</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: RED, opacity: r(YEAR) }}>2×/week: ≈ −$1,400/yr</div>
          </div>
        ) : null}

        {/* the receipt */}
        {receiptOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 180, right: 220, top: 480, opacity: receiptOp }}>
            <div style={{ background: '#f4efe4', borderRadius: 16, padding: '26px 34px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>YOUR ORDER</div>
              {line('burrito (store price)', '$15.00', r(STORE) * (1 - r(APP)), '#6a6a6a')}
              {line('burrito (app price)', '$17.50', r(APP), '#c0392b')}
              {line('service fee', '$2.62', r(SVC))}
              {line('delivery fee', '$3.99', r(DELIV))}
              {line('tax', '$1.40', r(TAX))}
              {line('driver tip', '$4.00', r(TIP))}
              <div style={{ borderTop: '3px dashed #9a9a9a', marginTop: 10 }} />
              {line('TOTAL', '$29.51', r(TIP + 20), '#c0392b', true)}
            </div>
          </div>
        ) : null}

        {/* compare */}
        {compareOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: compareOp }}>
            {bar('delivered', 29.51, RED, r(DELIVERED))}
            {bar('picked up', 16.2, TEAL, r(PICKED))}
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: GOLD, opacity: r(EXTRA) }}>+$13.31 per order</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(DOUBLE) }}>almost double 🌯🌯</div>
            <div style={{ width: BW, textAlign: 'center', marginTop: 20, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(YEARLY) }}>2×/week × 52</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: RED, opacity: r(YEARLY) }}>$1,384/yr</div>
            <div style={{ width: BW, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 36, color: '#e6e9ee', opacity: r(DRIVE) }}>for the drive you didn't make 🚗</div>
          </div>
        ) : null}

        {/* twist */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 540, opacity: twistOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, opacity: r(ONCE) }}>
              <div style={{ padding: '24px 30px', borderRadius: 18, border: `4px solid ${RED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED }}>🛵 1×</div>
              <div style={{ padding: '24px 30px', borderRadius: 18, border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: TEAL }}>🚶 1×</div>
            </div>
            <div style={{ marginTop: 20, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(ONCE) }}>per week</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL, opacity: r(BACK) }}>+$692</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(BACK) }}>back every year</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="delivered vs picked up. how much more?" durSec={5.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        fees & markups illustrative, vary by app · tip your driver · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short60Delivery;
