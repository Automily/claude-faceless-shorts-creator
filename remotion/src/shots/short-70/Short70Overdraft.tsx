import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #51: the overdraft fee (immersive, 61.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short70Overdraft',
  durationInSeconds: 61.7,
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

// THE MATH: $35 fee to "borrow" $4 for 3 days -> 35/4 x 365/3 = ~106,458% APR.
// 3 purchases (~$4 + $12 + $4 = $20) x $35 = $105 in fees at banks that charge per item.

const COFFEE = F(1.5); // "four-dollar coffee" @ 1.53
const SHORT = F(3.0); // "three dollars short" @ 3.05
const APPROVED = F(5.5); // "approves it anyway" @ 5.55
const FEE1 = F(7.75); // "thirty-five dollars" @ 7.78
const LUNCH = F(10.05); // "Then lunch" @ 10.07
const PARK = F(11.45); // "parking app" @ 11.47
const FEES = F(13.15); // "a fee for each one" @ 13.16
const T105 = F(14.35); // "A hundred and five dollars" @ 14.36
const T20 = F(16.0); // "twenty dollars of stuff" @ 16.02
const FAVOR = F(18.3); // "doing you a favor" @ 18.33
const PAUSE_FROM = F(21.6);
const PAUSE_DUR = F(5.8);
const REVEAL = F(27.45); // "Thirty-five dollars to borrow" @ 27.50
const YEARLY = F(31.4); // "As a yearly rate" @ 31.41
const CARD = F(35.6); // "A credit card" @ 35.65
const TWENTY = F(38.3); // "twenty percent" @ 38.32
const PRINT = F(40.35); // "Here's the fine print" @ 40.41
const OPTIN = F(45.3); // "opt-in" @ 45.36
const OPTOUT = F(47.8); // "opt out" @ 47.83
const DECLINED = F(49.55); // "declined" @ 49.58
const FREE = F(51.1); // "usually free" @ 51.13
const ALERT = F(53.1); // "low-balance alert" @ 53.11
const LINK = F(55.1); // "link a savings account" @ 55.16
const OUTRO = F(57.2); // "A four-dollar coffee." @ 57.23
const LOOP = F(60.2);
const END = F(61.7);

const money = (n: number) => (n < 0 ? '−$' : '$') + Math.abs(n).toFixed(2);

const Row: React.FC<{ icon: string; name: string; amt: number; op: number; fee?: boolean; badge?: number }> = ({ icon, name, amt, op, fee, badge = 0 }) =>
  op > 0.01 ? (
    <div style={{ opacity: op, transform: `translateY(${(1 - op) * 18}px)`, display: 'flex', alignItems: 'center', height: 82, padding: '0 26px', borderTop: '2px solid rgba(255,255,255,0.06)', background: fee ? 'rgba(239,95,107,0.12)' : 'transparent' }}>
      <div style={{ fontSize: 42, width: 64 }}>{icon}</div>
      <div style={{ flex: 1, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 34, color: fee ? RED : '#e6e9ee' }}>{name}</div>
      {badge > 0.01 ? (
        <div style={{ opacity: badge, marginRight: 18, padding: '4px 14px', borderRadius: 10, background: 'rgba(77,184,168,0.18)', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 22, color: TEAL }}>APPROVED ✓</div>
      ) : null}
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 36, color: fee ? RED : '#e6e9ee' }}>{money(amt)}</div>
    </div>
  ) : null;

const Short70Overdraft: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);
  const loopState = Math.max(early, outro);

  const appOp = Math.max(loopState, prog(f, F(0.6), F(0.9)) * (1 - prog(f, FAVOR - 8, FAVOR)));
  const inSetup = f >= LUNCH - 2 && f < OUTRO;

  // rows: coffee + fee are the loop state; the rest only in the build-up
  const coffeeOp = Math.max(loopState, r(COFFEE));
  const feeOp = Math.max(loopState, r(FEE1));
  const lunchOp = inSetup ? r(LUNCH) : 0;
  const parkOp = inSetup ? r(PARK) : 0;
  const fee2Op = inSetup ? r(FEES) : 0;
  const fee3Op = inSetup ? r(FEES + 10) : 0;

  const rows = [
    { amt: -4, op: coffeeOp },
    { amt: -35, op: feeOp },
    { amt: -12, op: lunchOp },
    { amt: -4, op: parkOp },
    { amt: -35, op: fee2Op },
    { amt: -35, op: fee3Op },
  ];
  const shown = loopState > 0.5 ? rows.slice(0, 2) : rows.filter((x) => x.op > 0.5);
  const balance = 1 + shown.reduce((s, x) => s + x.amt, 0);
  const totalsOp = inSetup ? r(T105) : 0;

  const favorOp = prog(f, FAVOR, FAVOR + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const aprOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const apr = 106458 * EASE_INOUT(prog(f, YEARLY, F(33.9)));
  const optOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ALERT - 8, ALERT));
  const toggleOff = EASE_INOUT(prog(f, OPTOUT, OPTOUT + 8));
  const tipsOp = prog(f, ALERT, ALERT + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c20" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'A $4 COFFEE', color: '#ffffff' },
              { text: '+ A $35 FEE', color: RED },
            ]}
            subtitle="the overdraft trap"
            y={110}
            size={84}
            warm
          />
        </div>

        <Kicker text="ONE FEE PER PURCHASE" color={RED} y={200} at={LUNCH} until={F(18.1)} />
        <Kicker text="AS AN INTEREST RATE" color={GOLD} y={200} at={REVEAL} until={F(40.1)} />
        <Kicker text="THE FINE PRINT" color={TEAL} y={200} at={PRINT} until={F(57.0)} />

        {/* the bank app */}
        {appOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: appOp, background: '#171c23', borderRadius: 28, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
            <div style={{ padding: '26px 26px 20px' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>CHECKING · AVAILABLE</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: balance < 0 ? RED : '#e6e9ee' }}>{money(balance)}</div>
            </div>
            <Row icon="☕" name="Coffee" amt={-4} op={coffeeOp} badge={Math.max(loopState, r(APPROVED))} />
            <Row icon="⚠️" name="Overdraft fee" amt={-35} op={feeOp} fee />
            <Row icon="🥪" name="Lunch" amt={-12} op={lunchOp} />
            <Row icon="🅿️" name="Parking app" amt={-4} op={parkOp} />
            <Row icon="⚠️" name="Overdraft fee" amt={-35} op={fee2Op} fee />
            <Row icon="⚠️" name="Overdraft fee" amt={-35} op={fee3Op} fee />
            {totalsOp > 0.01 ? (
              <div style={{ display: 'flex', justifyContent: 'space-around', padding: '22px 10px', borderTop: '2px solid rgba(255,255,255,0.1)', opacity: totalsOp }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>STUFF</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee', opacity: r(T20) }}>$20</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>FEES</div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED }}>$105</div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', opacity: Math.min(r(SHORT), 1 - r(APPROVED)) * (loopState > 0.5 ? 0 : 1), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD }}>
          $3 short…
        </div>

        {/* "a favor" */}
        {favorOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 600, textAlign: 'center', opacity: favorOp }}>
            <div style={{ fontSize: 180 }}>🤝</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>"we covered it for you"</div>
          </div>
        ) : null}

        {/* the rate */}
        {aprOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, textAlign: 'center', opacity: aprOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>$35 to borrow $4 for 3 days</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, marginTop: 20, opacity: r(YEARLY) }}>{Math.round(apr).toLocaleString('en-US')}%</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(YEARLY) }}>as a yearly rate (APR)</div>
            <div style={{ marginTop: 60, display: 'inline-block', padding: '20px 34px', borderRadius: 18, border: `3px solid ${TEAL}`, opacity: r(CARD), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL }}>
              credit card: {r(TWENTY) > 0.5 ? '~20%' : '…'}
            </div>
          </div>
        ) : null}

        {/* opt-in */}
        {optOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: optOp }}>
            <div style={{ background: '#171c23', borderRadius: 24, padding: '30px 30px' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>SETTINGS · DEBIT CARD</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 }}>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: '#e6e9ee' }}>Overdraft coverage</div>
                <div style={{ width: 150, height: 80, borderRadius: 40, background: toggleOff > 0.5 ? '#3a424d' : RED, position: 'relative' }}>
                  <div style={{ position: 'absolute', top: 8, left: 8 + 70 * (1 - toggleOff), width: 64, height: 64, borderRadius: 32, background: '#fff' }} />
                </div>
              </div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: r(OPTIN) > 0.5 ? GOLD : MUTED, marginTop: 14 }}>{toggleOff > 0.5 ? 'OFF' : 'ON'} · {r(OPTIN) > 0.5 ? 'you had to opt in' : ''}</div>
            </div>
            <div style={{ marginTop: 50, textAlign: 'center', opacity: r(DECLINED) }}>
              <div style={{ display: 'inline-block', padding: '16px 36px', border: `6px solid ${MUTED}`, borderRadius: 14, transform: 'rotate(-4deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: '#e6e9ee', letterSpacing: 4 }}>DECLINED</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, marginTop: 26, opacity: r(FREE) }}>fee: usually $0</div>
            </div>
          </div>
        ) : null}

        {/* tips */}
        {tipsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 600, opacity: tipsOp }}>
            {[
              { text: '🔔 low-balance alert', at: ALERT, color: GOLD },
              { text: '🔗 link a savings account', at: LINK, color: TEAL },
            ].map((x) => (
              <div key={x.text} style={{ opacity: r(x.at), marginTop: 30, padding: '26px 30px', borderRadius: 18, border: `3px solid ${x.color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: x.color, textAlign: 'center' }}>
                {x.text}
              </div>
            ))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$35 fee, $4 paid back in 3 days. what's the interest rate?" durSec={5.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        fees vary by bank; many have cut them · illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short70Overdraft;
