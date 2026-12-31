import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #87: dealer add-ons (immersive, 66.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short106Addons',
  durationInSeconds: 66.1,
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

// THE MATH (illustrative): paint protection $800 + etching $300 + nitrogen $200 + fabric guard $500 = $1,800.
// Financed at 7% APR for 72 months: $30.69/mo, total $2,209.55 (~$2,200). Air is ~78% nitrogen; DIY etch kits ~$25.

const PAGE = F(2.1); // "slides over one more page" @ 2.12
const PAINT = F(5.0); // "Paint protection" @ 5.00
const ETCH = F(6.2); // "Etching" @ 6.24
const N2 = F(7.05); // "Nitrogen in the tires" @ 7.08
const SETUP = F(8.9);
const P800 = F(9.9); // "eight hundred" @ 9.93
const E300 = F(11.55); // "three hundred" @ 11.59
const N200 = F(13.75); // "two hundred" @ 13.77
const F500 = F(15.15); // "Fabric guard, five hundred" @ 15.16
const COST = F(17.6); // "Eighteen hundred dollars of extras" @ 17.68
const ROLL = F(21.3); // "They roll it into the loan" @ 21.31
const MO31 = F(22.9); // "Thirty one dollars a month" @ 22.90
const PAUSE_FROM = F(24.5);
const PAUSE_DUR = F(6.8);
const REVEAL = F(31.45); // "About twenty two hundred dollars" @ 31.48
const DIY = F(33.6); // "For things you could mostly do yourself" @ 33.64
const ALT = F(36.3);
const AIR = F(36.4); // "Regular air is already 78% nitrogen" @ 36.41
const KIT = F(39.45); // "An etching kit is about twenty five bucks" @ 39.47
const WAX = F(41.95); // "A good wax is one weekend" @ 41.97
const SAME = F(43.6); // "Same car" @ 43.65
const LOAN = F(44.7); // "Same loan" @ 44.73
const MORE = F(45.65); // "Twenty two hundred dollars more" @ 45.68
const PRINT = F(47.45); // "Here's the fine print" @ 47.56
const OPT = F(49.35); // "These add-ons are usually optional" @ 49.37
const INST = F(52.95); // "If they say it's already installed" @ 52.96
const WALK = F(55.0); // "you can still negotiate it off, or walk" @ 55.05
const ACTION = F(57.05); // "So ask for the out the door price" @ 57.14
const LINE = F(59.15); // "line by line" @ 59.17
const CROSS = F(60.65); // "Cross off anything you didn't ask for" @ 60.69
const OUTRO = F(63.05); // loop line @ 63.13
const LOOP = F(64.7);
const END = F(66.1);

const Short106Addons: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, COST - 8, COST));
  const costOp = prog(f, COST, COST + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(2200 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const chip = (text: string, color: string, op: number, size = 56) => (
    <div style={{ opacity: op, marginTop: 22, padding: '20px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${color}`, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: size, color: '#e6e9ee', textAlign: 'center' }}>{text}</div>
  );
  const row = (k: string, v: string, color = '#1a1d24', op = 1) => (
    <div style={{ opacity: op, display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color }}>
      <span style={{ color: color === '#1a1d24' ? '#6a6458' : color }}>{k}</span>
      <span>{v}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#2a1e1e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'THE LAST PAGE', color: '#ffffff' },
              { text: '= +$2,200', color: RED },
            ]}
            subtitle="dealer add-ons, financed"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE EXTRAS" color={TEAL} y={200} at={SETUP} until={F(24.3)} />
        <Kicker text="DIY INSTEAD" color={TEAL} y={200} at={ALT} until={F(43.4)} />
        <Kicker text="SAME CAR" color={GOLD} y={200} at={SAME} until={F(47.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(62.8)} />

        {/* hook: the last page */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458', opacity: Math.max(0.3, hk(PAGE)) }}>🚗 F&amp;I · PAGE 7 OF 7</div>
              {row('paint protection', '✓', '#c8323e', Math.max(0.25, hk(PAINT)))}
              {row('VIN etching', '✓', '#c8323e', Math.max(0.25, hk(ETCH)))}
              {row('nitrogen tires', '✓', '#c8323e', Math.max(0.25, hk(N2)))}
            </div>
          </div>
        ) : null}

        {/* what: itemized */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {row('paint protection', '$800', '#e6e9ee', Math.max(0.3, r(P800)))}
            {row('etching', '$300', '#e6e9ee', r(E300))}
            {row('nitrogen', '$200', '#e6e9ee', r(N200))}
            {row('fabric guard', '$500', '#e6e9ee', r(F500))}
          </div>
        ) : null}

        {/* cost: rolled in */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 140, color: '#e6e9ee' }}>$1,800</div>
            {chip('rolled into the loan 🌀', RED, r(ROLL), 48)}
            <div style={{ marginTop: 10, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD, opacity: r(MO31) }}>+$31/mo</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: '#e6e9ee' }}><span style={{ color: GOLD }}>$31</span> × 72 months</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: MUTED }}>at 7%</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>real cost $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>THE EXTRAS COST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>~${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: MUTED, opacity: r(DIY) }}>for mostly DIY stuff 🧽</div>
          </div>
        ) : null}

        {/* alt: DIY */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('air is already 78% nitrogen 💨', TEAL, Math.max(0.3, r(AIR)), 44)}
            {chip('etching kit ≈ $25', TEAL, r(KIT), 50)}
            {chip('a good wax = one weekend', GOLD, r(WAX), 46)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same car', TEAL, 1)}
            {chip('same loan', TEAL, r(LOAN))}
            {chip('+$2,200', RED, r(MORE))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('usually optional, even pre-printed', MUTED, Math.max(0.3, r(OPT)), 42)}
            {chip('"already installed"?', RED, r(INST), 50)}
            {chip('negotiate it off, or walk 🚶', TEAL, r(WALK), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('out-the-door price', TEAL, 1, 54)}
            {chip('line by line 🧾', TEAL, r(LINE), 52)}
            {chip('✂️ cross off what you didn\u2019t ask for', GOLD, r(CROSS), 40)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$31 a month for 72 months at 7%. what do those extras really cost?" durSec={6.8} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · prices vary by dealer · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short106Addons;
