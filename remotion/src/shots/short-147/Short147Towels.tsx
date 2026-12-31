import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #128: paper towels vs washable cloths (immersive, 62.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short147Towels',
  durationInSeconds: 62.8,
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

// THE MATH: $25 x 12 = $300/yr; cloths cut ~75% = $225/yr x 10 = $2,250. Illustrative.

const TWENTY5 = F(3.05); // "Twenty five dollars" @ 3.06
const THROW = F(5.4); // "throw away" @ 5.43
const SETUP = F(7.15);
const SPILL = F(7.2); // "A spill" @ 7.22
const TEAR1 = F(8.15); // "Tear" @ 8.17
const TEAR2 = F(8.8);
const TEAR3 = F(9.35);
const TEAR4 = F(10.95);
const COST = F(13.2);
const YEAR = F(14.3); // "three hundred a year" @ 14.31
const CLOTH = F(15.85); // "Washable cloths" @ 15.88
const SAVE = F(18.5); // "Over two hundred a year" @ 18.54
const PAUSE_FROM = F(21.1);
const PAUSE_DUR = F(5.3);
const REVEAL = F(26.4); // "Twenty two hundred fifty" @ 26.45
const ALT = F(31.0); // "Buy a stack" @ 31.00
const SHIRT = F(33.6); // "cut up old t-shirts" @ 33.61
const BASKET = F(35.35); // "Keep a basket" @ 35.35
const LAUNDRY = F(37.05); // "Toss them in with the laundry" @ 37.05
const PRINT = F(39.2); // "Here's the fine print" @ 39.20
const WASH = F(40.9); // "Cloths need washing" @ 40.91
const MEAT = F(44.1); // "Keep paper for raw meat" @ 44.13
const HIDE = F(46.3); // "hide the roll" @ 46.34
const ACTION = F(50.25); // "So tonight" @ 50.28
const STACK = F(51.25); // "put a stack of cloths" @ 51.27
const MOVE = F(54.85); // "move the roll" @ 54.88
const OUTRO = F(58.25); // loop line @ 58.30
const LOOP = F(61.4);
const END = F(62.8);

const Short147Towels: React.FC = () => {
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
  const total = Math.round(2250 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const sheets = [TEAR1, TEAR2, TEAR3, TEAR4].filter((x) => f >= x).length;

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
              { text: 'PAPER TOWELS: $25', color: '#ffffff' },
              { text: 'CLOTHS: REUSED', color: TEAL },
            ]}
            subtitle="every month"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="THE SPILL" color={TEAL} y={200} at={SETUP} until={F(20.9)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(39.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(58.1)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}`, opacity: Math.max(0.6, hk(TWENTY5)) }}>
              <div style={{ height: 128, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: 84, height: 116, background: '#f4f6fa', borderRadius: 10 }}>
                  <div style={{ position: 'absolute', left: 0, right: 0, top: -14, height: 28, borderRadius: '50%', background: '#e2e6ee', border: '3px solid #f4f6fa' }} />
                  <div style={{ position: 'absolute', left: 30, top: -6, width: 24, height: 12, borderRadius: '50%', background: '#8a7a64' }} />
                  <div style={{ position: 'absolute', left: 60, top: 70, width: 50, height: 60, background: '#f4f6fa', borderRadius: '0 0 8px 8px', transform: 'rotate(-8deg)' }} />
                </div>
              </div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>use + toss</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: RED }}>$25/mo</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(THROW)) }}>
              <div style={{ fontSize: 110 }}>🧽</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>wash + reuse</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL }}>~$0</div>
            </div>
          </div>
        ) : null}

        {/* what: tear tear tear */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontSize: 140, opacity: Math.max(0.3, r(SPILL)) }}>🥤💦</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 30 }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{ width: 150, height: 170, borderRadius: 10, background: '#e8ecf2', opacity: i < sheets ? 1 : 0.1, transform: `rotate(${(i - 1.5) * 6}deg)` }} />
              ))}
            </div>
            <div style={{ marginTop: 30, opacity: r(TEAR1) }}>{chip('tear · wipe · toss', RED, 1, 48)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('$25 × 12 months', GOLD, 1, 50)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: RED, marginTop: 14, opacity: r(YEAR) }}>$300/yr</div>
            <div style={{ marginTop: 20, opacity: r(CLOTH) }}>{chip('cloths cut ~¾', TEAL, 1, 48)}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL, marginTop: 10, opacity: r(SAVE) }}>+$225/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$225 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>on paper</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('cheap microfiber cloths', TEAL, 1, 46)}
              {chip('or cut-up old t-shirts', TEAL, r(SHIRT), 44)}
              {chip('basket by the sink', TEAL, r(BASKET), 44)}
              {chip('wash with the laundry', TEAL, r(LAUNDRY), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('washing costs a little water + power', GOLD, Math.max(0.3, r(WASH)), 38)}
            {chip('keep paper for raw meat + grease', GOLD, r(MEAT), 40)}
            {chip('hide the roll → reach for a cloth', TEAL, r(HIDE), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip('cloths where the roll sits', TEAL, r(STACK), 44)}
            {chip('roll → into a cabinet', TEAL, r(MOVE), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$225 a year, for ten years. what do paper towels really cost?" durSec={5.3} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short147Towels;
