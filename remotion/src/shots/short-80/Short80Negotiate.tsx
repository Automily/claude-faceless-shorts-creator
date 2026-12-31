import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #61: not negotiating the first offer (immersive, 65.2s)
// =============================================================================
export const compositionConfig = {
  id: 'Short80Negotiate',
  durationInSeconds: 65.2,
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

// THE MATH: a $5,000 higher base, with 3% raises applied each year for 30 years:
// sum_{k=0..29} 5000 x 1.03^k = $237,877 more pay (before investing any of it). Illustrative.

const OFFER = F(2.1); // "Sixty thousand" @ 2.16
const YES = F(4.3); // "say yes" @ 4.37
const GREEDY = F(6.65); // "feels greedy" @ 6.70
const SETUP = F(7.95);
const K65 = F(9.85); // "sixty-five" @ 9.87
const K5 = F(11.0); // "Five thousand more" @ 11.06
const PCT = F(15.95); // "percentage of that number" @ 15.99
const NEXT = F(18.05); // "next offer is often built" @ 18.09
const RIDES = F(23.45); // "rides along" @ 23.51
const PAUSE_FROM = F(26.95);
const PAUSE_DUR = F(7.2);
const REVEAL = F(34.2); // "About two hundred thirty-eight" @ 34.25
const SENTENCE = F(36.6); // "From one sentence" @ 36.66
const BEFORE = F(39.5); // "before you invest" @ 39.57
const PRINT = F(42.8); // "Here's the fine print" @ 42.83
const RANGE = F(44.8); // "pay range" @ 44.85
const STATES = F(47.15); // "A growing number of states" @ 47.18
const ANSWER = F(50.6); // "Then answer the offer" @ 50.64
const THANKS = F(52.55); // "thank you, I'm excited" @ 52.60
const FLEX = F(54.7); // "Is there any flexibility" @ 54.73
const WORST = F(57.25); // "the worst they say is no" @ 57.28
const OUTRO = F(59.95); // loop line @ 60.03
const LOOP = F(63.6);
const END = F(65.2);

const YEARS = [1, 10, 20, 30];

const Short80Negotiate: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const twoOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, F(14.2) - 8, F(14.2)));
  const chartOp = prog(f, F(14.2), F(14.2) + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const grow = EASE_INOUT(prog(f, F(14.4), RIDES + 40));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 6, REVEAL));
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const total = Math.round(237877 * EASE_INOUT(prog(f, REVEAL, REVEAL + 40)));
  const rangeOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ANSWER - 8, ANSWER));
  const scriptOp = prog(f, ANSWER, ANSWER + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const offerCard = (amt: string, color: string, op: number, tag?: string) => (
    <div style={{ opacity: op, flex: 1, textAlign: 'center', background: '#f2efe8', borderRadius: 22, padding: '26px 10px', border: `6px solid ${color}` }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>OFFER · BASE</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 78, color: '#1a1d24' }}>{amt}</div>
      {tag ? <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color }}>{tag}</div> : null}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a24" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOU SAID YES', color: '#ffffff' },
              { text: 'AND LOST $238K', color: RED },
            ]}
            subtitle="the offer you didn't negotiate"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="ONE QUESTION" color={TEAL} y={200} at={SETUP} until={F(26.6)} />
        <Kicker text="30 YEARS LATER" color={TEAL} y={200} at={REVEAL} until={F(42.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.8)} />

        {/* hook: the offer letter */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '34px 40px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', textAlign: 'left' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#6a6458' }}>OFFER LETTER</div>
              <div style={{ marginTop: 10, height: 10, width: '70%', background: '#d8d2c4', borderRadius: 5 }} />
              <div style={{ marginTop: 10, height: 10, width: '55%', background: '#d8d2c4', borderRadius: 5 }} />
              <div style={{ marginTop: 26, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>BASE SALARY</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: '#1a1d24', opacity: hk(OFFER) }}>$60,000</div>
            </div>
            <div style={{ marginTop: -40, display: 'inline-block', padding: '12px 30px', borderRadius: 14, border: `6px solid ${TEAL}`, background: 'rgba(15,18,22,0.85)', transform: 'rotate(-5deg)', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL, opacity: hk(YES) }}>✓ ACCEPTED</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: MUTED, opacity: hk(GREEDY) }}>"asking feels greedy" 😬</div>
          </div>
        ) : null}

        {/* two offers */}
        {twoOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: twoOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 26 }}>
              {offerCard('$60,000', MUTED, 1, 'you said yes')}
              {offerCard('$65,000', TEAL, r(K65), 'you asked')}
            </div>
            <div style={{ marginTop: 50, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: TEAL, opacity: r(K5) }}>+$5,000</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(K5) }}>"not life-changing"</div>
          </div>
        ) : null}

        {/* the gap rides along */}
        {chartOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 470, opacity: chartOp }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 34, height: 470, padding: '0 20px', borderBottom: '4px solid #2a323d' }}>
              {YEARS.map((y, i) => {
                const show = i === 0 ? 1 : grow >= i / 3 ? 1 : 0;
                const gap = Math.round(5000 * Math.pow(1.03, y - 1));
                const hBase = 120 + (y - 1) * 7;
                const hGap = 50 * Math.pow(1.03, y - 1);
                return (
                  <div key={y} style={{ flex: 1, opacity: show, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 34, color: TEAL, marginBottom: 6 }}>+${(gap / 1000).toFixed(1)}k</div>
                    <div style={{ width: '100%', height: hGap, background: 'rgba(77,184,168,0.55)', border: `4px solid ${TEAL}`, borderBottom: 'none', borderRadius: '12px 12px 0 0' }} />
                    <div style={{ width: '100%', height: hBase, background: '#2a323d' }} />
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 34, padding: '10px 20px 0' }}>
              {YEARS.map((y) => (
                <div key={y} style={{ flex: 1, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>YR {y}</div>
              ))}
            </div>
            <div style={{ marginTop: 26, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: '#e6e9ee', opacity: r(PCT) }}>raises = % of your base</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: GOLD, opacity: r(NEXT) }}>next offer anchors on it</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>A HIGHER BASE OF</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL }}>+$5,000</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#e6e9ee' }}>+3% a year · 30 years</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL, textShadow: '0 0 40px rgba(77,184,168,0.4)' }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>more pay over your career</div>
            <div style={{ marginTop: 50, fontSize: 110, opacity: r(SENTENCE) }}>💬</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: r(SENTENCE) }}>from one sentence</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#e6e9ee', opacity: r(BEFORE) }}>(before investing a dollar of it)</div>
          </div>
        ) : null}

        {/* fine print: the pay range */}
        {rangeOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: rangeOp, textAlign: 'center' }}>
            <div style={{ fontSize: 130 }}>🔍</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee', opacity: r(RANGE) }}>look up the pay range</div>
            <div style={{ marginTop: 30, padding: '22px 24px', borderRadius: 20, background: '#1d232b', border: `4px solid ${GOLD}`, opacity: r(STATES) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>JOB POSTING</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>$58K – $72K</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>required by law in a growing number of states</div>
            </div>
          </div>
        ) : null}

        {/* fine print: the script */}
        {scriptOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: scriptOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, textAlign: 'center' }}>REPLY TO THE OFFER</div>
            <div style={{ marginTop: 24, padding: '26px 30px', borderRadius: '30px 30px 30px 6px', background: '#1d3a34', border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6fffa', opacity: r(THANKS) }}>"Thank you, I'm excited."</div>
            <div style={{ marginTop: 20, padding: '26px 30px', borderRadius: '30px 30px 30px 6px', background: '#1d3a34', border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6fffa', opacity: r(FLEX) }}>"Is there any flexibility on the base?"</div>
            <div style={{ marginTop: 40, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(WORST) }}>usual worst case: "no"</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$5,000 more, growing 3% a year, for 30 years. total?" durSec={7.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · raises vary · not career advice
      </div>
    </AbsoluteFill>
  );
};

export default Short80Negotiate;
