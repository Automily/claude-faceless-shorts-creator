import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #56: lifestyle creep (immersive, 63.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short75Creep',
  durationInSeconds: 63.5,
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

// THE MATH: $10,000 raise, ~30% to tax -> ~$7,000/yr ≈ $583/mo. Car lease $400 + extras eat it.
// Save half ($292/mo) at 7%/yr compounded monthly for 30 yrs = $356,231. Illustrative; not guaranteed.

const RAISE = F(0.85); // "ten-thousand-dollar raise" @ 0.86
const CAR = F(2.75); // "lease" @ 2.76
const PHONE = F(4.5); // "phone" @ 4.53
const EAT = F(5.15); // "eat out" @ 5.18
const BROKE = F(8.0); // "broke" @ 8.05
const SETUP = F(9.6);
const TAX = F(10.15); // "taxes" @ 10.19
const K7 = F(11.6); // "seven thousand" @ 11.61
const K583 = F(13.5); // "five hundred eighty" @ 13.52
const CAR400 = F(16.4); // "four hundred" @ 16.46
const EXTRAS = F(17.95); // "extras" @ 17.98
const GONE = F(18.85); // "gone" @ 18.89
const NEXT = F(21.9); // "Next year's raise" @ 22.00
const CLIMB = F(24.6); // "income climbs" @ 24.60
const NEVER = F(25.9); // "savings never move" @ 25.91
const PAUSE_FROM = F(28.0);
const PAUSE_DUR = F(6.3);
const REVEAL = F(34.45); // "About three hundred fifty-six thousand" @ 34.52
const FROM292 = F(37.0); // "From two ninety-two" @ 37.02
const TYPO = F(39.5); // "Not a typo" @ 39.52
const SPLIT = F(43.6); // "other half to enjoy" @ 43.61
const PRINT = F(46.75); // "Here's the fine print" @ 46.79
const BUMP = F(49.7); // "bump your 401k" @ 49.72
const NEVERSEE = F(52.6); // "can't spend money you never see" @ 52.65
const ENJOY = F(54.65); // "Then enjoy" @ 54.68
const GUILT = F(56.3); // "Guilt-free" @ 56.36
const OUTRO = F(57.7); // "Ten thousand dollar raise" @ 57.80
const LOOP = F(62.1);
const END = F(63.5);

const Short75Creep: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const mathOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, NEXT - 8, NEXT));
  const eaten = EASE_INOUT(prog(f, CAR400, GONE + 6));
  const nextOp = prog(f, NEXT, NEXT + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 6, REVEAL));
  const revOp = prog(f, REVEAL, REVEAL + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const total = Math.round(356231 * EASE_INOUT(prog(f, REVEAL, REVEAL + 40)));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ENJOY - 8, ENJOY));
  const enjoyOp = prog(f, ENJOY, ENJOY + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (icon: string, label: string, amt: string, op: number) => (
    <div style={{ opacity: op, transform: `translateY(${(1 - op) * 20}px)`, flex: 1, textAlign: 'center', background: '#1d232b', border: `4px solid ${RED}`, borderRadius: 20, padding: '16px 6px' }}>
      <div style={{ fontSize: 80 }}>{icon}</div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED }}>{label}</div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: RED }}>{amt}</div>
    </div>
  );

  // next year: income bars climb, savings stays flat
  const yrs = [0, 1, 2, 3];
  const climb = EASE_INOUT(prog(f, NEXT, CLIMB + 20));

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '+$10,000 RAISE', color: TEAL },
              { text: 'STILL BROKE', color: RED },
            ]}
            subtitle="lifestyle creep"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="WHERE IT WENT" color={RED} y={200} at={SETUP} until={F(27.6)} />
        <Kicker text="HALF THE RAISE" color={TEAL} y={200} at={REVEAL} until={F(46.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.5)} />

        {/* hook: raise -> upgrades -> broke */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '22px 44px', borderRadius: 22, background: '#10201d', border: `6px solid ${TEAL}`, boxShadow: '0 0 60px rgba(77,184,168,0.35)', opacity: hk(RAISE) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>YOUR RAISE</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: TEAL, lineHeight: 1.05 }}>+$10,000</div>
            </div>
            <div style={{ display: 'flex', gap: 20, marginTop: 40 }}>
              {chip('🚗', 'NICER LEASE', '-$400/mo', hk(CAR))}
              {chip('📱', 'NEW PHONE', '-$50/mo', hk(PHONE))}
              {chip('🍽️', 'EATING OUT', '-$133/mo', hk(EAT))}
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED, opacity: hk(BROKE) }}>saved: $0</div>
          </div>
        ) : null}

        {/* the after-tax math + it gets eaten */}
        {mathOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: mathOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>
              $10,000 <span style={{ color: MUTED, opacity: r(TAX) }}>− tax</span>
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: TEAL, opacity: r(K7) }}>≈ $7,000 / yr</div>
            <div style={{ marginTop: 40, opacity: r(K583) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>NEW MONEY EACH MONTH</div>
              <div style={{ position: 'relative', height: 130, marginTop: 14, borderRadius: 20, background: 'rgba(255,255,255,0.05)', border: `4px solid ${TEAL}`, overflow: 'hidden' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(1 - eaten) * 100}%`, background: 'rgba(77,184,168,0.35)' }} />
                <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: `${eaten * 100}%`, background: 'rgba(239,95,107,0.45)' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: '#ffffff' }}>
                  ${Math.round(583 * (1 - eaten))}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 24, marginTop: 34 }}>
              <div style={{ flex: 1, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED, opacity: r(CAR400) }}>🚗 −$400</div>
              <div style={{ flex: 1, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: RED, opacity: r(EXTRAS) }}>📱🍽️ −$183</div>
            </div>
            <div style={{ marginTop: 24, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(GONE) }}>gone.</div>
          </div>
        ) : null}

        {/* next year: income climbs, savings flat */}
        {nextOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: nextOp }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 30, height: 420, padding: '0 30px', borderBottom: `4px solid #2a323d` }}>
              {yrs.map((i) => {
                const h = 160 + i * 75 * climb;
                return (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: '100%', height: h, borderRadius: '14px 14px 0 0', background: 'rgba(77,184,168,0.3)', border: `4px solid ${TEAL}`, borderBottom: 'none' }} />
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 30, padding: '10px 30px 0' }}>
              {yrs.map((i) => (
                <div key={i} style={{ flex: 1, textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>YR {i + 1}</div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 30 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: TEAL, opacity: r(CLIMB) }}>income ↑</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: RED, opacity: r(NEVER) }}>savings: $0</div>
            </div>
          </div>
        ) : null}

        {/* the quiz setup during the pause */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${TEAL}` }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>SAVE HALF THE RAISE</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL }}>$292/mo</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: '#e6e9ee' }}>30 years · 7%</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL, textShadow: '0 0 40px rgba(77,184,168,0.4)' }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED, opacity: r(FROM292) }}>from $292 a month</div>
            <div style={{ marginTop: 36, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: r(TYPO) }}>money you'd already<br />learned to live without</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 40, opacity: r(SPLIT) }}>
              <div style={{ flex: 1, padding: '18px 6px', borderRadius: 18, border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: TEAL }}>½ saved</div>
              <div style={{ flex: 1, padding: '18px 6px', borderRadius: 18, border: `4px solid ${GOLD}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: GOLD }}>½ enjoyed</div>
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE DAY THE RAISE LANDS</div>
            <div style={{ marginTop: 20, padding: '28px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}`, opacity: r(BUMP) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>401(k) contribution</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: GOLD }}>+ ½ raise</div>
            </div>
            <div style={{ marginTop: 40, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: TEAL, opacity: r(NEVERSEE) }}>can't spend what<br />you never see</div>
          </div>
        ) : null}

        {enjoyOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 600, opacity: enjoyOp, textAlign: 'center' }}>
            <div style={{ fontSize: 180 }}>🎉</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: GOLD }}>enjoy the other half</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: TEAL, opacity: r(GUILT) }}>guilt-free</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="save half the raise for 30 years at 7%. how much?" durSec={6.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · returns not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short75Creep;
