import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #121: gas-station energy drinks (immersive, 63.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short140Energy',
  durationInSeconds: 63.8,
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

// THE MATH: $4 x 5 workdays x 52 = $1,040/yr x 10 = $10,400. Illustrative.

const PRICE = F(3.6); // "Four dollars a can" @ 3.62
const YEAR = F(4.95); // "over a thousand dollars a year" @ 4.99
const SETUP = F(7.65);
const FILL = F(9.15); // "Fill up" @ 9.17
const GRAB = F(10.5); // "grab the cold can" @ 10.51
const COST = F(12.9);
const HALF = F(14.45); // "half the price" @ 14.47
const PACK = F(15.35); // "twelve pack" @ 15.36
const COFFEE = F(17.45); // "coffee you make at home" @ 17.48
const PENNIES = F(18.75); // "pennies a cup" @ 18.78
const PAUSE_FROM = F(20.8);
const PAUSE_DUR = F(6.7);
const REVEAL = F(27.6); // "Ten thousand four hundred" @ 27.68
const REG = F(30.1); // "cold cans by the register" @ 30.15
const ALT = F(33.05); // "Buy the twelve pack" @ 33.09
const MUG = F(35.75); // "brew coffee at home" @ 35.77
const SAME = F(38.8); // "Same caffeine" @ 38.81
const PRINT = F(42.4); // "Here's the fine print" @ 42.44
const MORE = F(43.75); // "only saves money if you don't drink more" @ 43.79
const TREAT = F(47.9); // "the one treat you really enjoy" @ 47.94
const PURPOSE = F(50.45); // "budget for it on purpose" @ 50.47
const ACTION = F(54.05); // "So this week" @ 54.12
const TALLY = F(55.1); // "keep a tally" @ 55.13
const OUTRO = F(59.3); // loop line @ 59.34
const LOOP = F(62.4);
const END = F(63.8);

const Short140Energy: React.FC = () => {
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
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(10400 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const can = (c: string, s = 1) => (
    <svg width={90 * s} height={170 * s} viewBox="0 0 90 170" style={{ display: 'inline-block' }}>
      <rect x={6} y={14} width={78} height={150} rx={10} fill={c} />
      <rect x={14} y={4} width={62} height={14} rx={5} fill="#b8bcc4" />
      <path d="M 30 70 L 52 70 L 40 96 L 58 96 L 30 136 L 38 106 L 24 106 Z" fill="#ffffff" opacity={0.9} />
      <rect x={6} y={150} width={78} height={14} rx={6} fill="#b8bcc4" />
    </svg>
  );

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
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18)) }}>
          <BigTitle
            lines={[
              { text: '$4 A CAN', color: '#ffffff' },
              { text: '$1,040 A YEAR', color: RED },
            ]}
            subtitle="the gas-station energy drink"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE ROUTINE" color={TEAL} y={200} at={SETUP} until={F(20.6)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(42.2)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.1)} />

        {/* hook: five cans a week */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 90, width: 900, top: 460, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 22 }}>{['MON', 'TUE', 'WED', 'THU', 'FRI'].map((d) => (
              <div key={d}>{can('#1fae6a', 1.1)}<div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: MUTED }}>{d}</div></div>
            ))}</div>
            <div style={{ marginTop: 20, opacity: Math.max(0.25, hk(PRICE)) }}>{chip('$4 × 5 days × 52 weeks', RED, 1, 44)}</div>
            <div style={{ opacity: hk(YEAR) }}>{chip('= $1,040 a year', RED, 1, 50)}</div>
          </div>
        ) : null}

        {/* what: fill up, walk in, grab */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 110, opacity: Math.max(0.3, r(FILL)) }}>⛽</div>
            <div style={{ marginTop: 10, opacity: Math.max(0.3, r(GRAB)) }}>{can('#1fae6a', 2.2)}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: RED, opacity: r(GRAB) }}>$4.00</div>
          </div>
        ) : null}

        {/* cost: same can half price; coffee pennies */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: costOp, display: 'flex', justifyContent: 'center', gap: 30, textAlign: 'center' }}>
            {[
              { k: 'gas station', v: '$4.00', c: RED, at: COST, icon: can('#1fae6a', 0.9) },
              { k: '12-pack', v: '~$2', c: GOLD, at: PACK, icon: can('#1fae6a', 0.9) },
              { k: 'home coffee', v: 'pennies', c: TEAL, at: COFFEE, icon: <div style={{ fontSize: 100, height: 153 }}>☕</div> },
            ].map((x, i) => (
              <div key={i} style={{ width: 260, padding: '24px 0', borderRadius: 22, background: '#1d232b', border: `5px solid ${x.c}`, opacity: Math.max(0.2, r(x.at)) }}>
                {x.icon}
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>{x.k}</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: x.c, opacity: i === 2 ? Math.max(0.2, r(PENNIES)) : i === 1 ? Math.max(0.2, r(HALF)) : 1 }}>{x.v}</div>
              </div>
            ))}
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$4 × 5 days a week</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(REG) }}>for cans by the register</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('12-pack in your fridge', TEAL, 1, 46)}
              {chip('or coffee in a travel mug', TEAL, r(MUG), 46)}
              {chip('same caffeine, fraction of the price', TEAL, r(SAME), 36)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip("only saves if you don't drink more", GOLD, Math.max(0.3, r(MORE)), 40)}
            {chip('the one treat you love?', TEAL, r(TREAT), 44)}
            {chip('budget it on purpose', RED, r(PURPOSE), 46)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('this week:', GOLD, 1, 46)}
            {chip('tally every can + what you paid', TEAL, r(TALLY), 40)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$4 a can, five days a week, for ten years. what does that habit cost?" durSec={6.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short140Energy;
