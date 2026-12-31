import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #53: cashing out a 401(k) (immersive, 67.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short72Cashout',
  durationInSeconds: 67.0,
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

// THE MATH (example): $20,000. 22% bracket ($4,400) + 10% additional tax under 59½ ($2,000) = $6,400 -> $13,600 net.
// Left at 7% for 30 years: 20,000 x 1.07^30 = $152,245. Gap: $138,645.

const CASH = F(4.65); // "You cash it out" @ 4.70
const NET = F(6.15); // "thirteen thousand six hundred" @ 6.19
const TAX = F(10.1); // "twenty-two percent" @ 10.13
const PEN = F(11.95); // "ten percent penalty" @ 11.96
const GONE = F(15.2); // "Six thousand four hundred" @ 15.21
const BONUS = F(18.35); // "a bonus" @ 18.38
const PAUSE_FROM = F(21.4);
const PAUSE_DUR = F(5.9);
const K152 = F(27.95); // "a hundred fifty-two thousand" @ 27.98
const TRADED = F(30.6); // "thirteen thousand six hundred" @ 30.61
const GAP = F(33.6); // "a hundred thirty-eight thousand" @ 33.62
const NOTTAX = F(39.4); // "The tax isn't the real cost" @ 39.42
const YEARS = F(41.6); // "The thirty years are" @ 41.64
const PRINT = F(43.45); // "Here's the fine print" @ 43.49
const DIRECT = F(46.65); // "direct rollover" @ 46.68
const NOTAX = F(49.85); // "No tax" @ 49.86
const NOPEN = F(50.8); // "no penalty" @ 50.80
const GROW = F(51.9); // "keeps growing" @ 51.94
const CHECK = F(53.6); // "make sure the check" @ 53.61
const WITHHOLD = F(58.4); // "twenty percent" @ 58.41
const DAYS60 = F(59.85); // "sixty days" @ 59.85
const OUTRO = F(62.85); // "Twenty thousand dollars." @ 62.88
const LOOP = F(65.4);
const END = F(67.0);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short72Cashout: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, F(8.4), F(8.65))));
  const cashed = Math.max(loopState, f < F(9) ? r(CASH) : 0);
  const netOp = Math.max(loopState, f < F(9) ? r(NET) : 0);

  const waterOp = prog(f, F(8.65), F(8.95)) * (1 - prog(f, BONUS - 8, BONUS));
  const bonusOp = prog(f, BONUS, BONUS + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const growOp = prog(f, F(27.5), F(27.8)) * (1 - prog(f, NOTTAX - 8, NOTTAX));
  const g = EASE_INOUT(prog(f, F(27.6), K152 + 30));
  const yearsOp = prog(f, NOTTAX, NOTTAX + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const rollOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, CHECK - 8, CHECK));
  const checkOp = prog(f, CHECK, CHECK + 8) * (1 - prog(f, OUTRO - 8, OUTRO));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const BW = 800;
  const row = (label: string, amt: string, color: string, op: number, big = false) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '18px 28px', borderBottom: '2px solid rgba(255,255,255,0.06)' }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: big ? 44 : 36, color: big ? '#ffffff' : '#e6e9ee' }}>{label}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 70 : 52, color }}>{amt}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$20,000 401(K)', color: '#ffffff' },
              { text: 'CASHED OUT: $13,600', color: RED },
            ]}
            subtitle="what leaving a job can cost"
            y={110}
            size={80}
            warm
          />
        </div>

        <Kicker text="WHAT YOU KEEP" color={RED} y={200} at={F(8.65)} until={F(21.1)} />
        <Kicker text="WHAT IT COULD BECOME" color={TEAL} y={200} at={F(27.5)} until={F(43.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(62.6)} />

        {/* hook: the old 401(k) and the check */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 480, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ background: '#171c23', borderRadius: 24, padding: '28px 20px' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>OLD EMPLOYER · 401(k) BALANCE</div>
              <div style={{ position: 'relative', display: 'inline-block', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: '#e6e9ee' }}>
                $20,000
                <div style={{ position: 'absolute', left: -10, right: -10, top: '52%', height: 10, borderRadius: 5, background: RED, transform: `scaleX(${cashed})`, transformOrigin: 'left' }} />
              </div>
              <div style={{ marginTop: 10, display: 'inline-block', padding: '14px 40px', borderRadius: 16, background: cashed > 0.5 ? RED : '#2a323d', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: '#fff' }}>CASH OUT</div>
            </div>
            <div style={{ marginTop: 40, opacity: netOp, transform: `rotate(-3deg) translateY(${(1 - netOp) * 30}px)`, background: '#eef3ea', borderRadius: 14, padding: '24px 34px', textAlign: 'left', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: '#55606e' }}>PAY TO THE ORDER OF: YOU</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: '#1a1f26' }}>$13,600</div>
            </div>
          </div>
        ) : null}

        {/* where it went */}
        {waterOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: waterOp, background: '#171c23', borderRadius: 24, overflow: 'hidden' }}>
            {row('balance', '$20,000', '#e6e9ee', 1)}
            {row('income tax (22% example)', '−$4,400', RED, r(TAX))}
            {row('10% early penalty', '−$2,000', RED, r(PEN))}
            {row('you keep', '$13,600', TEAL, r(GONE), true)}
            <div style={{ padding: '22px 28px', textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(GONE) }}>−$6,400 gone</div>
          </div>
        ) : null}

        {bonusOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 620, opacity: bonusOp, textAlign: 'center' }}>
            <div style={{ fontSize: 180 }}>🎉</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: '#e6e9ee' }}>a going-away bonus?</div>
          </div>
        ) : null}

        {/* growth vs cash */}
        {growOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: growOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 12 }}>left alone · 7% · 30 years</div>
            <div style={{ width: BW, height: 90, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ width: (BW * (20000 + 132245 * g)) / 152245, height: 90, borderRadius: 12, background: TEAL }} />
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL, textAlign: 'center' }}>{fmt(20000 * Math.pow(1.07, 30 * g))}</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 20, opacity: r(TRADED) }}>cashed out</div>
            <div style={{ width: (BW * 13600) / 152245, height: 90, borderRadius: 12, background: RED, opacity: r(TRADED), marginTop: 10 }} />
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: RED, opacity: r(TRADED) }}>$13,600</div>
            <div style={{ marginTop: 30, padding: '20px 24px', borderRadius: 16, border: `3px solid ${GOLD}`, textAlign: 'center', opacity: r(GAP), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: GOLD }}>$138,645 of future money</div>
          </div>
        ) : null}

        {yearsOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 600, opacity: yearsOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: MUTED }}>the real cost isn't the tax</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: GOLD, marginTop: 20, opacity: r(YEARS) }}>30 YEARS</div>
          </div>
        ) : null}

        {/* rollover */}
        {rollOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: rollOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ width: 300, padding: '26px 10px', borderRadius: 20, border: `4px solid ${MUTED}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#e6e9ee' }}>old 401(k)</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 80, color: TEAL, opacity: r(DIRECT) }}>→</div>
              <div style={{ width: 300, padding: '26px 10px', borderRadius: 20, border: `4px solid ${TEAL}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: TEAL, opacity: r(F(48.0)) }}>new plan or IRA</div>
            </div>
            <div style={{ marginTop: 26, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 36, color: TEAL, opacity: r(DIRECT) }}>DIRECT ROLLOVER</div>
            {[
              { t: 'no tax ✓', at: NOTAX },
              { t: 'no penalty ✓', at: NOPEN },
              { t: 'keeps growing ✓', at: GROW },
            ].map((x) => (
              <div key={x.t} style={{ marginTop: 22, opacity: r(x.at), fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD }}>{x.t}</div>
            ))}
          </div>
        ) : null}

        {/* the check */}
        {checkOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: BW, top: 520, opacity: checkOp, textAlign: 'center' }}>
            <div style={{ background: '#eef3ea', borderRadius: 14, padding: '24px 34px', textAlign: 'left', transform: 'rotate(-2deg)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#55606e' }}>PAY TO THE ORDER OF</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#1a1f26' }}>YOU <span style={{ color: '#c8323f' }}>✗</span></div>
            </div>
            <div style={{ marginTop: 40, opacity: r(F(56.4)) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED, opacity: r(WITHHOLD) }}>20% withheld</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: GOLD, marginTop: 10, opacity: r(DAYS60) }}>60 days to put it all back</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$20,000 left alone at 7% for 30 years becomes...?" durSec={5.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        example bracket · state tax may apply · exceptions exist · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short72Cashout;
