import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #62: co-signing a loan (immersive, 63.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short81Cosign',
  durationInSeconds: 63.9,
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

// THE MATH: $25,000 at 9% for 60 months = $518.96/mo. FTC co-signer notice: you may owe the full debt,
// and it becomes part of your credit record. That $519/mo of debt, at a 7% 30-yr mortgage rate,
// is ~$78,000 of borrowing capacity (PV of $519/mo). Illustrative; lender DTI rules vary.

const COSIGN = F(2.4); // "co-sign" @ 2.42
const SIGN = F(4.05); // "signature" @ 4.07
const NOTPAY = F(4.9); // "You're not the one paying" @ 4.91
const SETUP = F(7.1);
const OWE = F(10.6); // "you owe the whole loan" @ 10.64
const K25 = F(14.6); // "Twenty-five thousand" @ 14.66
const RATE = F(16.1); // "nine percent" @ 16.12
const YRS = F(17.0); // "five years" @ 17.04
const PMT = F(18.7); // "five hundred nineteen" @ 18.72
const REPORT = F(21.45); // "credit report" @ 21.48
const EVEN = F(23.25); // "Even if he never misses" @ 23.27
const COUNTS = F(25.45); // "counts against you" @ 25.48
const PAUSE_FROM = F(28.3);
const PAUSE_DUR = F(8.6);
const REVEAL = F(37.0); // "At seven percent" @ 37.06
const K78 = F(38.4); // "seventy-eight thousand" @ 38.42
const MISS = F(41.0); // "if he misses a payment" @ 41.06
const SCORE = F(43.1); // "credit score" @ 43.14
const PRINT = F(45.6); // "Here's the fine print" @ 45.62
const ACCESS = F(48.45); // "online access" @ 48.48
const ALERTS = F(50.4); // "alerts" @ 50.46
const SKIP = F(52.1); // "Or skip the signature" @ 52.11
const GIFT = F(54.0); // "Give him an amount" @ 54.04
const CHEAPER = F(57.1); // "It's cheaper" @ 57.11
const OUTRO = F(59.7); // loop line @ 59.76
const LOOP = F(62.6);
const END = F(63.9);

const Short81Cosign: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);
  const sig = Math.max(loopState, f < SETUP ? EASE_INOUT(prog(f, SIGN, SIGN + 20)) : 0);

  const oweOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, K25 - 8, K25));
  const loanOp = prog(f, K25, K25 + 8) * (1 - prog(f, EVEN - 8, EVEN));
  const dtiOp = prog(f, EVEN, EVEN + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 8, REVEAL - 2));
  const revOp = prog(f, REVEAL - 8, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const shrink = EASE_INOUT(prog(f, K78, K78 + 24));
  const score = Math.round(760 - 90 * EASE_INOUT(prog(f, SCORE, SCORE + 24)));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, SKIP - 8, SKIP));
  const giftOp = prog(f, SKIP, SKIP + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const person = (name: string, color: string, op: number) => (
    <div style={{ opacity: op, flex: 1, textAlign: 'center', background: '#1d232b', border: `5px solid ${color}`, borderRadius: 22, padding: '24px 8px' }}>
      <div style={{ fontSize: 110 }}>👤</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: '#e6e9ee' }}>{name}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color, opacity: r(OWE) }}>OWES $25,000</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1c22" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '"JUST A SIGNATURE"', color: '#ffffff' },
              { text: '= $25,000 OF DEBT', color: RED },
            ]}
            subtitle="co-signing a loan"
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="TO THE LENDER" color={RED} y={200} at={SETUP} until={F(28.0)} />
        <Kicker text="YOUR MORTGAGE" color={RED} y={200} at={REVEAL} until={F(45.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.5)} />

        {/* hook: the loan paper and your signature */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 480, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ borderRadius: 24, background: '#f2efe8', padding: '30px 40px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', textAlign: 'left' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: '#6a6458' }}>AUTO LOAN AGREEMENT</div>
              {[0.8, 0.65, 0.75].map((w, i) => (
                <div key={i} style={{ marginTop: 12, height: 10, width: `${w * 100}%`, background: '#d8d2c4', borderRadius: 5 }} />
              ))}
              <div style={{ marginTop: 40, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#c8323e', opacity: hk(COSIGN) }}>CO-SIGNER</div>
              <svg width={560} height={110}>
                <path d="M 10 80 C 60 10, 90 100, 140 50 S 220 20, 250 70 S 330 90, 370 40 S 460 30, 540 70" fill="none" stroke="#1a2a6a" strokeWidth={6} strokeDasharray={700} strokeDashoffset={700 * (1 - sig)} />
                <line x1={0} y1={100} x2={560} y2={100} stroke="#6a6458" strokeWidth={3} />
              </svg>
            </div>
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: hk(NOTPAY) }}>"I'm not the one paying" 🙂</div>
          </div>
        ) : null}

        {/* you owe it all */}
        {oweOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: oweOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 26 }}>
              {person('your brother', MUTED, 1)}
              {person('you', RED, r(F(8.2)))}
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(OWE) }}>every dollar, if he stops</div>
          </div>
        ) : null}

        {/* the loan */}
        {loanOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: loanOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>
              <span>$25,000</span>
              <span style={{ opacity: r(RATE), color: GOLD }}>9%</span>
              <span style={{ opacity: r(YRS) }}>5 yrs</span>
            </div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: RED, opacity: r(PMT) }}>$519/mo</div>
            <div style={{ marginTop: 30, padding: '24px 24px', borderRadius: 20, background: '#f2efe8', textAlign: 'left', opacity: r(REPORT) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>YOUR CREDIT REPORT</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#1a1d24' }}>
                <span>auto loan (co-signed)</span>
                <span style={{ color: '#c8323e' }}>$25,000</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* it counts even if he pays */}
        {dtiOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: dtiOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL }}>he pays on time ✓</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(COUNTS) }}>still YOUR debt</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(COUNTS) }}>in every application you make</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontSize: 110 }}>🏠</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>−$519/mo of room</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD }}>mortgage shrinks by ?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontSize: 220 - 70 * shrink, height: 230, lineHeight: '230px' }}>🏠</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: r(K78) }}>−$78,000</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(K78) }}>of house you can borrow for (at 7%)</div>
            <div style={{ marginTop: 40, display: 'inline-block', padding: '18px 34px', borderRadius: 20, border: `4px solid ${RED}`, opacity: r(MISS) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>YOUR CREDIT SCORE</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: score < 740 ? RED : '#e6e9ee' }}>{score}</div>
            </div>
          </div>
        ) : null}

        {/* fine print: alerts */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>IF YOU CO-SIGN</div>
            <div style={{ marginTop: 26, padding: '26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(ACCESS) }}>💻 your own online access</div>
            <div style={{ marginTop: 22, padding: '26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee', opacity: r(ALERTS) }}>🔔 alerts on every payment</div>
          </div>
        ) : null}

        {/* or: a gift */}
        {giftOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: giftOp, textAlign: 'center' }}>
            <div style={{ fontSize: 160 }}>🎁</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(GIFT) }}>give what you can afford to lose</div>
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', opacity: r(CHEAPER) }}>cheaper than owing <span style={{ color: RED }}>$25,000</span></div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$519 a month counts as your debt. how much smaller can your mortgage get?" durSec={8.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · lender rules vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short81Cosign;
