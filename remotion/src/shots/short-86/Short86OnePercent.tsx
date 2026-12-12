import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #67: raise your 401k by 1% (immersive, 63.9s)
// =============================================================================
export const compositionConfig = {
  id: 'Short86OnePercent',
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

// THE MATH: 1% of $60,000 = $600/yr = $50/mo pre-tax; at 22% federal bracket take-home drops ~$39/mo.
// $50/mo for 30 years at 7% (monthly compounding) = $60,999 from $18,000 contributed. No raises assumed.

const K401 = F(2.8); // "Your 401k takes five percent" @ 2.84
const BUMP = F(5.15); // "Bumping it to six" @ 5.15
const PAYCUT = F(6.15); // "feels like a pay cut" @ 6.16
const DONT = F(7.8); // "So you don't" @ 7.80
const SETUP = F(9.95);
const K600 = F(11.5); // "six hundred dollars a year" @ 11.54
const K50 = F(13.15); // "Fifty a month" @ 13.16
const TAX = F(15.3); // "But it comes out before tax" @ 15.32
const K39 = F(18.7); // "thirty-nine dollars a month" @ 18.71
const BUNDLE = F(20.95); // "That's one streaming bundle" @ 20.97
const LUNCH = F(22.65); // "Or two lunches out" @ 22.68
const PAUSE_FROM = F(24.85);
const PAUSE_DUR = F(7.2);
const REVEAL = F(32.15); // "About sixty-one thousand" @ 32.18
const FROM18 = F(34.45); // "From eighteen thousand put in" @ 34.49
const NORAISE = F(37.4); // "And that's with no raises" @ 37.40
const GROWS = F(39.6); // "Every time your salary goes up" @ 39.64
const PRINT = F(44.7); // "Here's the fine print" @ 44.72
const AUTO = F(47.45); // "auto-increase setting" @ 47.45
const EVERY = F(49.3); // "One percent more, every year" @ 49.31
const AFTER = F(53.25); // "Turn it on right after a raise" @ 53.29
const NEVER = F(55.45); // "You'll never miss money you never saw" @ 55.45
const OUTRO = F(58.0); // loop line @ 58.05
const LOOP = F(62.4);
const END = F(63.9);

const Short86OnePercent: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);
  // in the hook the slider nudges toward 6% and snaps back at "So you don't"; frozen at 5% in the loop state
  const nudge = f < SETUP && loopState < 0.5 ? EASE_INOUT(prog(f, BUMP, BUMP + 18)) * (1 - EASE_INOUT(prog(f, DONT, DONT + 10))) : 0;

  const oneOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, TAX - 8, TAX));
  const taxOp = prog(f, TAX, TAX + 8) * (1 - prog(f, BUNDLE - 8, BUNDLE));
  const costOp = prog(f, BUNDLE, BUNDLE + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, NORAISE - 8, NORAISE));
  const raiseOp = prog(f, NORAISE, NORAISE + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, AFTER - 8, AFTER));
  const afterOp = prog(f, AFTER, AFTER + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const grow = EASE_INOUT(prog(f, REVEAL, REVEAL + 30));
  const steps = EASE_INOUT(prog(f, GROWS, GROWS + 50));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$39 A MONTH', color: '#ffffff' },
              { text: '= $61,000', color: TEAL },
            ]}
            subtitle="the 1% you didn't add to your 401k"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="THE COST" color={RED} y={200} at={SETUP} until={F(24.6)} />
        <Kicker text="30 YEARS LATER" color={TEAL} y={200} at={REVEAL} until={F(44.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.8)} />

        {/* hook: the contribution slider */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 480, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>401K CONTRIBUTION</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#1a1d24' }}>
                <span style={{ color: '#6a6458' }}>salary</span>
                <span>$60,000</span>
              </div>
              <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: '#1a7a6a', opacity: hk(K401) }}>{nudge > 0.5 ? '6%' : '5%'}</div>
              <div style={{ position: 'relative', height: 20, borderRadius: 10, background: '#d8d2c4', marginTop: 10 }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(5 + nudge) * 6}%`, borderRadius: 10, background: '#1a7a6a' }} />
                <div style={{ position: 'absolute', left: `calc(${(5 + nudge) * 6}% - 22px)`, top: -12, width: 44, height: 44, borderRadius: 22, background: '#1a7a6a', border: '5px solid #f2efe8' }} />
              </div>
            </div>
            <div style={{ marginTop: 34, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: MUTED, opacity: hk(PAYCUT) }}>"feels like a pay cut" 😣</div>
          </div>
        ) : null}

        {/* 1% = $600 = $50 */}
        {oneOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: oneOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>1% of $60,000</div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD, opacity: r(K600) }}>= $600 a year</div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: TEAL, opacity: r(K50) }}>$50/mo</div>
          </div>
        ) : null}

        {/* before tax */}
        {taxOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: taxOp, textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '16px 34px', borderRadius: 18, border: `5px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: TEAL }}>before tax</div>
            <div style={{ marginTop: 40, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED, opacity: r(K39) }}>YOUR PAYCHECK DROPS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, opacity: r(K39) }}>−$39</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(K39) }}>a month (22% bracket)</div>
          </div>
        ) : null}

        {/* what $39 is */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee' }}>📺 one streaming bundle</div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: '#e6e9ee', opacity: r(LUNCH) }}>🥪🥪 two lunches out</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}>−$39/mo · 30 years · 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>worth $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: TEAL }}>${Math.round(61000 * grow).toLocaleString('en-US')}</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 40, height: 300, marginTop: 20, opacity: r(FROM18) }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 160, height: 300 * 18 / 61, borderRadius: 12, background: MUTED }} />
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: MUTED }}>$18K in</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 160, height: 300 * grow, borderRadius: 12, background: TEAL }} />
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: TEAL }}>$61K out</div>
              </div>
            </div>
          </div>
        ) : null}

        {/* raises compound it */}
        {raiseOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: raiseOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>that's with <span style={{ color: GOLD }}>no raises</span></div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 22, height: 300, marginTop: 40, opacity: r(GROWS) }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} style={{ width: 110, height: 120 + 36 * i * steps, borderRadius: 12, background: TEAL, opacity: 0.5 + 0.1 * i }} />
              ))}
            </div>
            <div style={{ marginTop: 20, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: TEAL, opacity: r(GROWS) }}>salary ↑ → your 1% ↑</div>
          </div>
        ) : null}

        {/* fine print: auto-increase */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: printOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '28px 36px', borderRadius: 24, background: '#1d232b', border: `5px solid ${TEAL}` }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>auto-increase</span>
              <div style={{ width: 130, height: 70, borderRadius: 35, background: r(AUTO) > 0.5 ? TEAL : '#3a4250', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 7, left: r(AUTO) > 0.5 ? 67 : 7, width: 56, height: 56, borderRadius: 28, background: '#ffffff' }} />
              </div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD, opacity: r(EVERY) }}>+1% every year</div>
          </div>
        ) : null}

        {/* after a raise */}
        {afterOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 540, opacity: afterOp, textAlign: 'center' }}>
            <div style={{ fontSize: 140 }}>📈</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD }}>turn it on after a raise</div>
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: '#e6e9ee', opacity: r(NEVER) }}>you won't miss money you never saw</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$39 less a month for 30 years at 7%. what's it worth?" durSec={7.2} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · returns not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short86OnePercent;
