import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #98: the tax bracket myth (immersive, 63.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short117Bracket',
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

// THE MATH: 2026 single brackets: 12% on $12,401-$50,400; 22% on $50,401-$105,700 (IRS inflation adjustments).
// Taxable $49,000 -> $51,000: $1,400 x 12% = $168 + $600 x 22% = $132 -> extra federal income tax $300; you keep $1,700.

const KEEP = F(4.7); // "You just threw away seventeen hundred" @ 4.76
const SETUP = F(8.0);
const LINE = F(10.7); // "The raise would push you past the 22% line" @ 10.72
const COST = F(14.5);
const DOESNT = F(17.6); // "It doesn't" @ 17.63
const PAUSE_FROM = F(19.55);
const PAUSE_DUR = F(6.9);
const REVEAL = F(26.5); // "Seventeen hundred dollars" @ 26.58
const TAX = F(28.15); // "The extra federal tax is just three hundred" @ 28.18
const ALT = F(31.3); // "Fourteen hundred ... twelve percent" @ 31.39
const TOP = F(34.5); // "Only the top six hundred pays twenty two" @ 34.55
const SAME = F(38.1); // "Brackets are buckets" @ 38.16
const OWN = F(40.0); // "Each one only holds its own dollars" @ 40.01
const PRINT = F(43.05); // "Here's the fine print" @ 43.12
const PAYROLL = F(44.9); // "Payroll and state taxes" @ 44.93
const PHASE = F(47.8); // "some benefits phase out" @ 47.81
const ACTION = F(52.85); // "But moving up a bracket never shrinks" @ 52.94
const TAKE = F(55.95); // "Take the raise" @ 55.99
const OUTRO = F(57.8); // loop line @ 57.91
const LOOP = F(62.1);
const END = F(63.5);

const Short117Bracket: React.FC = () => {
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
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const kept = Math.round(1700 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const fill12 = EASE_INOUT(prog(f, ALT, ALT + 30));
  const fill22 = EASE_INOUT(prog(f, TOP, TOP + 24));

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

  // a bracket bucket: label on top, fill from bottom, amount below
  const bucket = (rate: string, color: string, fillPct: number, amt: string, tax: string, op: number, done: number) => (
    <div style={{ opacity: op, width: 330, textAlign: 'center' }}>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color }}>{rate}</div>
      <div style={{ position: 'relative', height: 360, marginTop: 10, borderRadius: '0 0 40px 40px', border: `6px solid ${color}`, borderTop: 'none', background: '#141920', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fillPct * 100}%`, background: color, opacity: 0.85 }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 50, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#ffffff', textShadow: '0 2px 12px rgba(0,0,0,0.8)', opacity: done }}>{amt}</div>
      </div>
      <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: '#e6e9ee', marginTop: 14, opacity: done }}>tax {tax}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'TURNED DOWN A $2,000 RAISE', color: '#ffffff' },
              { text: 'TO DODGE A BRACKET', color: RED },
            ]}
            subtitle="the tax bracket myth"
            y={110}
            size={56}
            warm
          />
        </div>

        <Kicker text="THE RAISE" color={TEAL} y={200} at={SETUP} until={F(19.3)} />
        <Kicker text="BRACKETS ARE BUCKETS" color={TEAL} y={200} at={ALT} until={F(42.8)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.6)} />

        {/* hook: declined offer card */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>✉️ RAISE OFFER · DECLINED</div>
              {row('raise', '+$2,000', '#1a1d24')}
              {row('reason', '"higher bracket"', '#1a1d24')}
              {row('you lost', '$1,700', '#c0303a', Math.max(0.3, hk(KEEP)))}
            </div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('taxable income: $49,000', MUTED, 1, 54)}
            {chip('+ raise → $51,000', TEAL, Math.max(0.3, r(LINE)), 56)}
            {chip('22% line: $50,400', RED, r(LINE + 40), 54)}
          </div>
        ) : null}

        {/* cost: the misconception */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: MUTED }}>what you pictured:</div>
            <div style={{ position: 'relative', display: 'inline-block', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: '#e6e9ee', marginTop: 10 }}>
              ALL $51K × 22%
              <div style={{ position: 'absolute', left: -10, right: -10, top: '50%', height: 10, background: RED, transform: `scaleX(${r(DOESNT)})`, transformOrigin: 'left' }} />
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: RED, opacity: r(DOESNT), marginTop: 10 }}>nope ✗</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee' }}>only dollars above the line</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>pay the higher rate</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 70, color: GOLD }}>you keep $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>OF THE $2,000 RAISE, YOU KEEP</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: TEAL }}>${kept.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, opacity: r(TAX) }}>extra federal tax: $300</div>
          </div>
        ) : null}

        {/* alt + same: the buckets */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 450, opacity: altOp }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {bucket('12%', TEAL, fill12, '$1,400', '$168', 1, prog(f, ALT + 24, ALT + 32))}
              {bucket('22%', RED, fill22 * 0.45, '$600', '$132', Math.max(0.3, r(TOP)), prog(f, TOP + 18, TOP + 26))}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: GOLD, textAlign: 'center', marginTop: 26, opacity: r(OWN) }}>each holds only its own dollars</div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('payroll + state tax take a bit more', MUTED, Math.max(0.3, r(PAYROLL)), 44)}
            {chip('some benefits phase out with income', RED, r(PHASE), 44)}
            {chip('check yours', GOLD, r(PHASE + 75), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('a higher bracket never shrinks your paycheck', TEAL, 1, 42)}
            {chip('take the raise 💸', GOLD, r(TAKE), 60)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="only the dollars above $50,400 pay 22%. how much of a $2,000 raise do you keep?" durSec={6.9} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        2026 federal brackets, single filer · illustrative · not tax advice
      </div>
    </AbsoluteFill>
  );
};

export default Short117Bracket;
