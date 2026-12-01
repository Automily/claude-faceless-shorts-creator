import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #37: the low deductible you overpay for (immersive, 67.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short56Deductible',
  durationInSeconds: 67.9,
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

// THE MATH (illustrative premium gap): A = $500 deductible; B = $1,000 deductible, $150/yr cheaper.
// Extra risk $500 per claim ÷ $150/yr → break-even = 1 claim every 3.33 years.
// 10 years, 1 claim: 10 × $150 − $500 = $1,000 ahead with B. $150/yr reaches $1,000 in 6.67 years.

const PLANS = F(1.7); // "offers two plans" @ 1.74
const PICK = F(3.3); // "You pick the one" @ 3.33
const BACK = F(6.3); // "That might be backwards" @ 6.33
const A_IN = F(9.85); // "five hundred dollar deductible" @ 9.86
const B_IN = F(13.05); // "a thousand dollar deductible" @ 13.06
const CHEAP = F(14.55); // "a hundred and fifty dollars a year cheaper" @ 14.56
const SCARY = F(18.4); // "sounds scary" @ 18.41
const PAUSE_FROM = F(22.2);
const PAUSE_DUR = F(6.8);
const DIFF = F(30.75); // "five hundred dollars" @ 30.76
const SAVE = F(32.8); // "a hundred and fifty every single year" @ 32.84
const BREAK = F(39.5); // "once every three and a third years" @ 39.52
const TENY = F(44.4); // "Over ten years with one claim" @ 44.40
const AHEAD = F(47.55); // "a thousand dollars ahead" @ 47.57
const TWIST = F(50.05); // "The catch" @ 50.07
const BANK = F(52.8); // "Bank the hundred and fifty" @ 52.82
const SEVEN = F(55.5); // "in under seven years" @ 55.52
const DISASTER = F(58.15); // "Insurance is for disasters" @ 58.15
const NOT500 = F(60.1); // "Not for five hundred dollars" @ 60.11
const OUTRO = F(62.75); // "A hundred and fifty extra" @ 62.78
const LOOP = F(66.5);
const END = F(67.9);

const PlanCard: React.FC<{ name: string; ded: string; prem: string; color: string; premColor: string; op?: number; picked?: number; glow?: number }> = ({ name, ded, prem, color, premColor, op = 1, picked = 0, glow = 0 }) => (
  <div style={{ width: 360, opacity: op, textAlign: 'center', background: '#1d232b', border: `6px solid ${color}`, borderRadius: 22, padding: '22px 10px', position: 'relative', boxShadow: glow > 0.05 ? `0 0 ${46 * glow}px ${color}` : 'none' }}>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>{name}</div>
    <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, marginTop: 8 }}>deductible</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 86, color }}>{ded}</div>
    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: premColor }}>{prem}</div>
    {picked > 0.01 ? <div style={{ position: 'absolute', right: -18, top: -24, fontSize: 70, opacity: picked }}>✅</div> : null}
  </div>
);

const Short56Deductible: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  // plan cards: frame 0, hook, setup, outro
  const cardsOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)));
  const inHook = f < A_IN;
  const aOp = Math.max(early, outro, inHook ? r(PLANS) : 1);
  const bOp = Math.max(early, outro, inHook ? r(PLANS) : r(B_IN));
  const picked = early > 0.5 || outro > 0.5 ? 0 : r(PICK);
  const payoffOp = Math.max(early, outro);

  // reveal
  const revOp = prog(f, DIFF - 36, DIFF - 28) * (1 - prog(f, TENY - 8, TENY));
  const tenOp = prog(f, TENY, TENY + 8) * (1 - prog(f, TWIST - 8, TWIST));
  const years = EASE_INOUT(prog(f, TENY + 6, AHEAD));

  // twist
  const twistOp = prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const jar = EASE_INOUT(prog(f, BANK, SEVEN + 12));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 42 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 84 : 60, color }}>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '+$150 EVERY YEAR', color: '#ffffff' },
              { text: 'FOR A RARE CLAIM', color: RED },
            ]}
            subtitle="the low-deductible trap"
            y={110}
            size={84}
            warm
          />
        </div>

        <Kicker text="YOUR TWO PLANS" color={TEAL} y={200} at={PLANS} until={F(22.0)} />
        <Kicker text="THE BREAK-EVEN" color={GOLD} y={200} at={F(29.6)} until={F(44.2)} />
        <Kicker text="TEN YEARS, ONE CLAIM" color={TEAL} y={200} at={TENY} until={F(49.9)} />
        <Kicker text="THE CATCH" color={GOLD} y={200} at={TWIST} until={F(62.5)} />

        {/* plan cards */}
        {cardsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, display: 'flex', justifyContent: 'space-between', opacity: cardsOp }}>
            <PlanCard name="PLAN A" ded="$500" prem="+$150/yr" color={GOLD} premColor={RED} op={aOp} picked={picked} glow={r(A_IN) * (1 - r(B_IN))} />
            <PlanCard name="PLAN B" ded="$1,000" prem="cheaper" color={TEAL} premColor={TEAL} op={bOp} glow={r(CHEAP)} />
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1020, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD, opacity: r(BACK) * (1 - r(A_IN)) * (1 - payoffOp) }}>backwards? 🤔</div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1020, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(SCARY) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM)) }}>$1,000 sounds scary 😱</div>
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1010, textAlign: 'center', opacity: payoffOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>low deductible only wins if you claim</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>every 3.3 years</div>
        </div>

        {/* reveal: break-even */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: revOp }}>
            {row('extra cost per claim (B)', '$500', RED, r(DIFF))}
            {row('saved every year (B)', '$150', TEAL, r(SAVE))}
            {row('$500 ÷ $150', '3.3 yrs', GOLD, r(BREAK), true)}
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(BREAK + 8) }}>A wins only with a claim every 3.3 years</div>
          </div>
        ) : null}

        {/* ten years, one claim */}
        {tenOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: tenOp }}>
            <div style={{ display: 'flex', gap: 8 }}>
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} style={{ flex: 1, height: 120, borderRadius: 10, background: years * 10 > i ? (i === 5 ? RED : TEAL) : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 26, color: INK }}>{i === 5 ? '💥' : '+150'}</div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED, marginTop: 10 }}>
              <span>year 1</span><span>one claim: −$500</span><span>year 10</span>
            </div>
            <div style={{ marginTop: 40 }}>
              {row('saved (10 × $150)', '+$1,500', TEAL, r(TENY + 20))}
              {row('extra on the claim', '−$500', RED, r(TENY + 40))}
              {row('plan B ahead', '+$1,000', GOLD, r(AHEAD), true)}
            </div>
          </div>
        ) : null}

        {/* the catch */}
        {twistOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 500, opacity: twistOp }}>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 44, color: '#e6e9ee', textAlign: 'center', opacity: r(F(51.2)) }}>keep $1,000 ready 🏦</div>
            <div style={{ marginTop: 24, height: 90, borderRadius: 14, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
              <div style={{ width: `${100 * jar}%`, height: 90, background: TEAL }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>
              <span>$150/yr saved</span><span style={{ color: TEAL }}>{'$' + Math.round(1000 * jar).toLocaleString('en-US')}</span>
            </div>
            <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(SEVEN) }}>fully covered in ~6.7 years</div>
            <div style={{ marginTop: 40, padding: '24px 30px', borderRadius: 18, border: `3px solid ${GOLD}`, opacity: r(DISASTER), textAlign: 'center' }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD }}>insurance is for disasters</div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(NOT500) }}>not for $500</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="how often must you claim for the low deductible to pay?" durSec={6.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        premium gap illustrative · varies by insurer · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short56Deductible;
