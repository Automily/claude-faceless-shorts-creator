import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #70: the insurance loyalty tax (immersive, 66.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short89LoyaltyTax',
  durationInSeconds: 66.0,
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

// THE MATH: renewal $1,900 (was $1,650, $1,500). Same coverage elsewhere: $1,450 -> $450/yr.
// $450/yr for 10 years at 7%: 450 * ((1.07^10 - 1) / 0.07) = $6,217. Illustrative; rates vary by state and driver.

const RENEW = F(1.5); // "renewed" @ 1.55
const PRICE = F(2.8); // "Nineteen hundred dollars" @ 2.85
const SAMECAR = F(4.65); // "Same car" @ 4.70
const RECORD = F(6.1); // "Same clean record" @ 6.13
const EMAIL = F(7.85); // "You didn't even open the email" @ 7.89
const SETUP = F(10.25);
const LAST = F(11.8); // "Last year, sixteen fifty" @ 11.83
const BEFORE = F(13.85); // "The year before, fifteen hundred" @ 13.86
const WHY = F(15.9); // "No tickets" @ 15.91
const CLAIMS = F(16.7); // "No claims" @ 16.72
const QUIET = F(17.75); // "Some insurers quietly raise rates" @ 17.78
const OPT = F(23.2); // "Price optimization" @ 23.24
const SHOP = F(24.75); // "So you spend ten minutes" @ 24.79
const COV = F(26.95); // "Same coverage" @ 26.99
const DED = F(27.95); // "Same deductible" @ 27.98
const QUOTE = F(29.5); // "Fourteen fifty" @ 29.53
const PAUSE_FROM = F(31.3);
const PAUSE_DUR = F(7.0);
const REVEAL = F(38.4); // "About sixty-two hundred" @ 38.44
const TEN = F(40.2); // "For ten minutes, once a year" @ 40.23
const SAME = F(42.7); // "Same car" @ 42.72
const SAMECOV = F(43.6); // "Same coverage" @ 43.63
const LOGO = F(44.85); // "Just a different logo" @ 44.86
const PRINT = F(47.2); // "Here's the fine print" @ 47.21
const COMPARE = F(48.9); // "Compare the exact same limits" @ 48.91
const LESS = F(52.2); // "A cheaper quote with less coverage" @ 52.23
const ASK = F(55.45); // "And call your insurer" @ 55.46
const MATCH = F(57.7); // "Sometimes they match it" @ 57.75
const ONLY = F(59.2); // "But only after you ask" @ 59.25
const OUTRO = F(61.0); // loop line @ 61.02
const LOOP = F(64.95);
const END = F(66.0);

const Short89LoyaltyTax: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const histOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, WHY - 8, WHY));
  const whyOp = prog(f, WHY, WHY + 8) * (1 - prog(f, SHOP - 8, SHOP));
  const shopOp = prog(f, SHOP, SHOP + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ASK - 8, ASK));
  const askOp = prog(f, ASK, ASK + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(6217 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 26)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const bar = (label: string, amt: number, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color }}>${amt.toLocaleString('en-US')}</div>
      <div style={{ width: 170, height: (amt - 1100) * 0.75, borderRadius: '16px 16px 0 0', background: color }} />
      <div style={{ marginTop: 12, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>{label}</div>
    </div>
  );
  const quoteCard = (name: string, amt: string, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, padding: '26px 14px', borderRadius: 24, background: '#1d232b', border: `5px solid ${color}`, textAlign: 'center' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>{name}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color }}>{amt}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>per year</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOUR CAR INSURANCE RENEWED', color: '#ffffff' },
              { text: '= ~$6,200 LOYALTY TAX', color: RED },
            ]}
            subtitle="same car, same record, bigger bill"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="AT RENEWAL" color={TEAL} y={200} at={SETUP} until={F(31.0)} />
        <Kicker text="YOU SHOPPED" color={TEAL} y={200} at={REVEAL} until={F(46.9)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.8)} />

        {/* hook: the renewal email */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>📬 POLICY RENEWAL</div>
              <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#1a1d24', opacity: hk(RENEW) }}>Your policy has renewed.</div>
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: '3px solid #d8d2c4', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FONT_DISPLAY, fontWeight: 700, color: '#c8323e', opacity: hk(PRICE) }}>
                <span style={{ fontSize: 44 }}>premium</span>
                <span style={{ fontSize: 76 }}>$1,900</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: 10 }}>
              <div style={{ flex: 1 }}>{chip('🚗 same car', TEAL, hk(SAMECAR), 40)}</div>
              <div style={{ flex: 1 }}>{chip('✓ clean record', TEAL, hk(RECORD), 40)}</div>
            </div>
            <div style={{ marginTop: 26, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: MUTED, opacity: hk(EMAIL) }}>(unopened 😶)</div>
          </div>
        ) : null}

        {/* history: creeping up */}
        {histOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 420, height: 620, opacity: histOp, display: 'flex', gap: 30, alignItems: 'flex-end' }}>
            {bar('2 yrs ago', 1500, MUTED, r(BEFORE))}
            {bar('last year', 1650, GOLD, r(LAST))}
            {bar('now', 1900, RED, 1)}
          </div>
        ) : null}

        {/* why */}
        {whyOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whyOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 20 }}>
              <div style={{ flex: 1 }}>{chip('no tickets ✓', TEAL, 1, 50)}</div>
              <div style={{ flex: 1 }}>{chip('no claims ✓', TEAL, r(CLAIMS), 50)}</div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(QUIET) }}>rates rise for people who never shop 🤫</div>
            <div style={{ marginTop: 36, display: 'inline-block', padding: '16px 30px', borderRadius: 16, border: `6px solid ${RED}`, transform: 'rotate(-4deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: RED, opacity: r(OPT) }}>"PRICE OPTIMIZATION"</div>
          </div>
        ) : null}

        {/* shop */}
        {shopOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 460, opacity: shopOp }}>
            <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee' }}>⏱️ 10 minutes of quotes</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 30 }}>
              {quoteCard('CURRENT', '$1,900', RED, 1)}
              {quoteCard('NEW QUOTE', '$1,450', TEAL, r(QUOTE))}
            </div>
            <div style={{ display: 'flex', gap: 20 }}>
              <div style={{ flex: 1 }}>{chip('same coverage ✓', TEAL, r(COV), 36)}</div>
              <div style={{ flex: 1 }}>{chip('same deductible ✓', TEAL, r(DED), 36)}</div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>$450 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED }}>× 10 years @ 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>= $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>LOYALTY TAX · 10 YEARS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: GOLD }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(TEN) }}>vs 10 minutes a year ⏱️</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('🚗 same car', TEAL, 1)}
            {chip('🛡️ same coverage', TEAL, r(SAMECOV))}
            {chip('🪪 different logo', GOLD, r(LOGO))}
          </div>
        ) : null}

        {/* fine print: compare limits */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>compare like for like</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 30, opacity: Math.max(r(COMPARE), 0.35) }}>
              <div style={{ flex: 1, padding: '22px 10px', borderRadius: 22, border: `5px solid ${TEAL}`, background: '#1d232b' }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>limits</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL }}>100/300</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>$500 deductible</div>
              </div>
              <div style={{ flex: 1, padding: '22px 10px', borderRadius: 22, border: `5px solid ${RED}`, background: '#1d232b', opacity: r(LESS) }}>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>limits</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED }}>25/50</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>cheaper ≠ a deal ✗</div>
              </div>
            </div>
          </div>
        ) : null}

        {/* ask for a match */}
        {askOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: askOp, textAlign: 'center' }}>
            {chip('📞 "can you match $1,450?"', GOLD, 1, 54)}
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: r(MATCH) }}>sometimes ✓</div>
            <div style={{ marginTop: 16, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(ONLY) }}>only if you ask</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$450 a year, invested 10 years at 7%. what is loyalty costing you?" durSec={7.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · rates vary by state and driver · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short89LoyaltyTax;
