import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #72: 15 vs 30 year mortgage (immersive, 66.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short91Fifteen',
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

// THE MATH: $300,000 @ 6.5% / 360 = $1,896.20/mo, total interest $382,633.
// $300,000 @ 5.9% / 180 = $2,515.39/mo (+$619), total interest $152,770. Difference: $229,863. Illustrative rates.

const THIRTYQ = F(4.95); // "thirty years" @ 4.96
const FIFTEENQ = F(5.85); // "or fifteen" @ 5.88
const SETUP = F(7.2);
const PAY30 = F(9.9); // "Payment: eighteen ninety-six" @ 9.95
const LOWEST = F(12.8); // "Lowest number" @ 12.84
const FIF = F(16.0);
const RATE15 = F(18.75); // "Say five point nine" @ 18.77
const PAY15 = F(20.45); // "Payment: twenty-five fifteen" @ 20.50
const MORE = F(23.05); // "Six hundred more a month" @ 23.07
const LOOK = F(25.0);
const COMPARE = F(26.8); // "Now compare the total interest" @ 26.80
const PAUSE_FROM = F(29.25);
const PAUSE_DUR = F(6.9);
const REVEAL = F(36.35); // "About two hundred thirty thousand" @ 36.37
const BAR30 = F(38.5); // "Three eighty-three" @ 38.56
const BAR15 = F(40.1); // "versus one fifty-three" @ 40.10
const SAME = F(42.3); // "Same house" @ 42.31
const HALF = F(43.2); // "Half the time" @ 43.24
const OWN = F(44.25); // "own it outright fifteen years sooner" @ 44.27
const PRINT = F(46.9); // "Here's the fine print" @ 46.92
const FITS = F(48.5); // "Only take the fifteen if the payment fits" @ 48.54
const EXTRA = F(52.0); // "Can't swing it?" @ 52.03
const PAYX = F(53.4); // "Take the thirty and pay extra" @ 53.41
const NOPEN = F(55.8); // "Most mortgages allow it, no penalty" @ 55.83
const OUTRO = F(58.1); // loop line @ 58.15
const LOOP = F(64.9);
const END = F(66.0);

const Short91Fifteen: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const t30Op = prog(f, SETUP, SETUP + 8) * (1 - prog(f, FIF - 8, FIF));
  const t15Op = prog(f, FIF, FIF + 8) * (1 - prog(f, LOOK - 8, LOOK));
  const lookOp = prog(f, LOOK, LOOK + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, EXTRA - 8, EXTRA));
  const extraOp = prog(f, EXTRA, EXTRA + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const diff = Math.round(229863 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 26)));
  const b30 = EASE_INOUT(prog(f, BAR30, BAR30 + 14));
  const b15 = EASE_INOUT(prog(f, BAR15, BAR15 + 14));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color }}>
      <span style={{ color: '#6a6458' }}>{k}</span>
      <span>{v}</span>
    </div>
  );
  const loanCard = (title: string, rate: string, rateOp: number, pay: string, payOp: number, color: string) => (
    <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏠 {title}</div>
      {row('borrowed', '$300,000')}
      {row('rate', rate, '#1a1d24', Math.max(0.3, rateOp))}
      <div style={{ marginTop: 18, paddingTop: 14, borderTop: '3px solid #d8d2c4', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: FONT_DISPLAY, fontWeight: 700, color, opacity: payOp }}>
        <span style={{ fontSize: 44 }}>monthly</span>
        <span style={{ fontSize: 76 }}>{pay}</span>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '30-YEAR OR 15-YEAR MORTGAGE?', color: '#ffffff' },
              { text: '= ~$230,000 DIFFERENCE', color: RED },
            ]}
            subtitle="same house, same $300K, very different total"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="OPTION A" color={MUTED} y={200} at={SETUP} until={F(15.7)} />
        <Kicker text="OPTION B" color={TEAL} y={200} at={FIF} until={F(28.9)} />
        <Kicker text="TOTAL INTEREST" color={GOLD} y={200} at={REVEAL} until={F(46.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.9)} />

        {/* hook: 30 or 15? */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ fontSize: 150 }}>🏠</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: '#e6e9ee' }}>$300,000 loan</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 30 }}>
              <div style={{ flex: 1 }}>{chip('30 years', MUTED, hk(THIRTYQ), 60)}</div>
              <div style={{ flex: 1 }}>{chip('15 years?', TEAL, hk(FIFTEENQ), 60)}</div>
            </div>
          </div>
        ) : null}

        {/* option A: 30 years */}
        {t30Op > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: t30Op }}>
            {loanCard('30-YEAR FIXED', '6.5%', 1, '$1,896', r(PAY30), '#1a1d24')}
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(LOWEST) }}>lowest payment ✓</div>
          </div>
        ) : null}

        {/* option B: 15 years */}
        {t15Op > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: t15Op }}>
            {loanCard('15-YEAR FIXED', '5.9%', r(RATE15), '$2,515', r(PAY15), '#c8323e')}
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(MORE) }}>+$619 a month 😬</div>
          </div>
        ) : null}

        {/* look: compare totals */}
        {lookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: lookOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>sounds like a lot…</div>
            <div style={{ display: 'flex', gap: 24, marginTop: 36, opacity: Math.max(0.3, r(COMPARE)) }}>
              <div style={{ flex: 1 }}>{chip('30-yr interest: ?', MUTED, 1, 46)}</div>
              <div style={{ flex: 1 }}>{chip('15-yr interest: ?', TEAL, 1, 46)}</div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>30 years vs 15 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED }}>extra interest on the 30?</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD }}>$?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>EXTRA INTEREST ON THE 30</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: GOLD }}>${diff.toLocaleString('en-US')}</div>
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, width: '100%', opacity: Math.max(0.25, r(BAR30)) }}>
                <span style={{ width: 120, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>30-yr</span>
                <div style={{ width: 520 * b30, height: 56, borderRadius: 12, background: RED }} />
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: RED }}>$383K</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, width: '100%', opacity: Math.max(0.25, r(BAR15)) }}>
                <span style={{ width: 120, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED }}>15-yr</span>
                <div style={{ width: 208 * b15, height: 56, borderRadius: 12, background: TEAL }} />
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: TEAL }}>$153K</span>
              </div>
            </div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('🏠 same house', TEAL, 1)}
            {chip('⏳ half the time', TEAL, r(HALF))}
            {chip('🔑 yours 15 years sooner', GOLD, r(OWN), 52)}
          </div>
        ) : null}

        {/* fine print: only if it fits */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: printOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: '#e6e9ee' }}>only if the payment fits</div>
            <div style={{ margin: '40px auto 0', width: 700, height: 60, borderRadius: 30, background: '#1d232b', overflow: 'hidden', display: 'flex', opacity: Math.max(0.3, r(FITS)) }}>
              <div style={{ width: '62%', background: TEAL }} />
              <div style={{ width: '38%', background: '#2a3a3a' }} />
            </div>
            <div style={{ marginTop: 14, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: Math.max(0.3, r(FITS)) }}>payment · room to spare ✓</div>
          </div>
        ) : null}

        {/* extra payments */}
        {extraOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: extraOp }}>
            {chip("can't swing it?", MUTED, 1)}
            {chip('30-yr + extra payments', TEAL, r(PAYX))}
            {chip('no prepay penalty ✓', GOLD, r(NOPEN))}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="30 years vs 15. how much more interest does the 30-year cost you?" durSec={6.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative rates · check your loan terms · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short91Fifteen;
