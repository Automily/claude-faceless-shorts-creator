import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #75: dealer GAP insurance (immersive, 65.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short94Gap',
  durationInSeconds: 65.5,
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

// THE MATH: dealer GAP $900 rolled into 72 mo @ 8% = $15.78/mo x 72 = $1,136.
// Insurer GAP add-on ~$40/yr x 3 yrs = $120 (typical $20-60/yr). Keep ~$1,016. Illustrative; prices vary.

const GAPLINE = F(5.1); // "GAP insurance" @ 5.12
const NINE = F(6.35); // "Nine hundred dollars" @ 6.36
const ROLLED = F(7.6); // "Rolled into your loan" @ 7.60
const SETUP = F(9.5);
const OWE = F(12.25); // "you owe more than it's worth" @ 12.27
const REAL = F(13.8); // "That part is real" @ 13.80
const LOANS = F(15.25);
const BECOMES = F(19.0); // "becomes about eleven forty" @ 19.01
const INS = F(21.8);
const FORTY = F(25.25); // "Often around forty dollars a year" @ 25.28
const THREE = F(27.1); // "You need it for maybe three years" @ 27.12
const PAUSE_FROM = F(29.5);
const PAUSE_DUR = F(7.6);
const REVEAL = F(37.2); // "About a thousand dollars" @ 37.25
const CALL = F(39.25); // "For one phone call" @ 39.29
const SAME = F(41.6); // "Same coverage" @ 41.66
const SAMECAR = F(42.65); // "Same car" @ 42.68
const LINE = F(44.0); // "One less line" @ 44.04
const PRINT = F(46.8); // "Here's the fine print" @ 46.84
const LITTLE = F(48.2); // "If you put little or nothing down" @ 48.24
const WANT = F(50.1); // "you probably do want GAP" @ 50.11
const NOTFI = F(51.6); // "Just not from the finance office" @ 51.64
const CANCEL = F(53.95); // "Already bought it?" @ 53.98
const REFUND = F(55.3); // "You can usually cancel" @ 55.35
const ASK = F(58.7); // "Ask" @ 58.73
const OUTRO = F(59.7); // loop line @ 59.75
const LOOP = F(64.25);
const END = F(65.5);

const Short94Gap: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, LOANS - 8, LOANS));
  const loanOp = prog(f, LOANS, LOANS + 8) * (1 - prog(f, INS - 8, INS));
  const insOp = prog(f, INS, INS + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, SAME - 8, SAME));
  const sameOp = prog(f, SAME, SAME + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, CANCEL - 8, CANCEL));
  const cancelOp = prog(f, CANCEL, CANCEL + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const kept = Math.round(1016 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 24)));
  const grown = Math.round(900 + 236 * EASE_INOUT(prog(f, BECOMES - 4, BECOMES + 20)));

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
      <ShortsBackdrop base={INK} glow="#1c2a2e" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'GAP INSURANCE AT THE DEALER?', color: '#ffffff' },
              { text: '= ~$1,000 TOO MUCH', color: RED },
            ]}
            subtitle="same coverage, one phone call"
            y={110}
            size={60}
            warm
          />
        </div>

        <Kicker text="WHAT IT IS" color={TEAL} y={200} at={SETUP} until={F(15.0)} />
        <Kicker text="DEALER vs INSURER" color={GOLD} y={200} at={LOANS} until={F(29.2)} />
        <Kicker text="ONE PHONE CALL" color={TEAL} y={200} at={REVEAL} until={F(46.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.5)} />

        {/* hook: the contract */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🚗 FINANCE CONTRACT</div>
              {row('vehicle', '$32,000')}
              {row('fees + tax', '$2,400')}
              {row('GAP insurance', '$900', '#c8323e', Math.max(hk(GAPLINE), 0))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: RED, opacity: hk(ROLLED) }}>↳ rolled into the loan</div>
          </div>
        ) : null}

        {/* what GAP is */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, textAlign: 'center' }}>IF THE CAR IS TOTALED</div>
            {[['you owe', 28, RED, 1], ['it\'s worth', 22, TEAL, 1]].map(([k, v, c]) => (
              <div key={k as string} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 22 }}>
                <span style={{ width: 200, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: MUTED }}>{k}</span>
                <div style={{ width: (v as number) * 18, height: 60, borderRadius: 12, background: c as string }} />
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: c as string }}>${v}K</span>
              </div>
            ))}
            <div style={{ marginTop: 26, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: Math.max(0.3, r(OWE)) }}>GAP pays the $6K</div>
            <div style={{ marginTop: 10, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: TEAL, opacity: r(REAL) }}>that part is real ✓</div>
          </div>
        ) : null}

        {/* rolled into the loan */}
        {loanOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: loanOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>DEALER GAP · 72 MO @ 8%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: grown > 905 ? RED : '#e6e9ee' }}>${grown.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: MUTED, opacity: r(BECOMES) }}>with interest 📈</div>
          </div>
        ) : null}

        {/* the insurer */}
        {insOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 470, opacity: insOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🛡️ YOUR CAR INSURER</div>
              {row('GAP add-on', '~$40/yr', '#1f8a70', Math.max(0.3, r(FORTY)))}
              {row('needed for', '~3 years', '#1a1d24', Math.max(0.3, r(THREE)))}
            </div>
            <div style={{ marginTop: 30, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: TEAL, opacity: r(THREE) }}>= $120</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 520, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>dealer <span style={{ color: RED }}>$1,136</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 58, color: '#e6e9ee' }}>insurer <span style={{ color: TEAL }}>$120</span></div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>you keep $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>YOU KEEP</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: GOLD }}>${kept.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(CALL) }}>📞 one phone call</div>
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same coverage', TEAL, 1)}
            {chip('same car', TEAL, r(SAMECAR))}
            {chip('one less line ✂️', GOLD, r(LINE))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('little or nothing down?', MUTED, Math.max(0.3, r(LITTLE)), 52)}
            {chip('→ you probably want GAP ✓', TEAL, r(WANT), 50)}
            {chip('just not from the finance office ✗', RED, r(NOTFI), 44)}
          </div>
        ) : null}

        {/* cancel */}
        {cancelOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: cancelOp, textAlign: 'center' }}>
            {chip('already bought it?', MUTED, 1)}
            {chip('cancel → partial refund', TEAL, r(REFUND))}
            <div style={{ marginTop: 34, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 80, color: GOLD, opacity: r(ASK) }}>ask ✓</div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$1,136 at the dealer vs $40 a year for 3 years. how much do you keep?" durSec={7.6} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · GAP prices vary by insurer and state · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short94Gap;
