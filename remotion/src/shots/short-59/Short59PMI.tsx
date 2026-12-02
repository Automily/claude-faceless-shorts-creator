import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #40: the PMI you forgot about (immersive, 65.7s)
// =============================================================================
export const compositionConfig = {
  id: 'Short59PMI',
  durationInSeconds: 65.7,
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

// THE MATH: $300k home, 10% down, $270k @ 7% (30y). PMI 0.7%/yr (illustrative) = $157.50/mo.
// Auto-cancel at 78% LTV ($234k) → month 115 → $18,113. Request at 80% ($240k) → month 101 → $15,908. Keep $2,205.

const LINE = F(3.35); // "There's a line on your mortgage" @ 3.37
const COST = F(6.3); // "a hundred fifty-eight dollars a month" @ 6.30
const BANK = F(8.4); // "it protects the bank" @ 8.41
const PMI = F(10.9); // "It's called PMI" @ 10.94
const TWENTY = F(14.25); // "less than twenty percent" @ 14.29
const HOUSE = F(16.95); // "Three hundred thousand dollar house" @ 16.95
const LOAN = F(19.5); // "You borrowed two seventy" @ 19.56
const RATE = F(21.75); // "point seven percent" @ 21.79
const MONTH = F(23.55); // "a hundred fifty-eight a month" @ 23.59
const PAUSE_FROM = F(25.75);
const PAUSE_DUR = F(6.0);
const AUTO = F(34.75); // "drops off automatically at seventy-eight percent" @ 34.80
const TEN = F(38.85); // "almost ten years" @ 38.86
const N115 = F(40.5); // "A hundred fifteen payments" @ 40.50
const EIGHTEEN = F(42.2); // "About eighteen thousand dollars" @ 42.22
const NEVER = F(43.95); // "For insurance that never paid you a cent" @ 43.97
const ASK = F(47.35); // "you're allowed to ask to cancel it at eighty percent" @ 47.38
const SOONER = F(49.8); // "a year and a half sooner" @ 49.80
const REMIND = F(52.35); // "Set a calendar reminder" @ 52.35
const KEEP = F(54.35); // "keep about twenty-two hundred" @ 54.38
const APPRAISE = F(56.6); // "Some lenders even accept a new appraisal" @ 56.61
const OUTRO = F(61.6); // "A hundred fifty-eight a month." @ 61.63
const LOOP = F(64.4);
const END = F(65.7);

const Short59PMI: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  // the statement: frame 0, hook, outro
  const stmtOp = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, PMI - 8, PMI)));
  const hiPMI = Math.max(early, outro, r(LINE));
  const bankOp = Math.max(early, outro, r(BANK) * (1 - prog(f, PMI - 8, PMI)));

  // setup: what PMI is, and the numbers
  const setupOp = prog(f, PMI, PMI + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));

  // reveal + twist: the 10-year track
  const trackOp = prog(f, F(32.3), F(32.6)) * (1 - prog(f, OUTRO - 8, OUTRO));
  const fill115 = EASE_INOUT(prog(f, F(33.0), TEN + 10));
  const twist = f >= F(46.9);
  const paid = 157.5 * 115 * EASE_INOUT(prog(f, N115, EIGHTEEN + 10));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const row = (k: string, v: string, color: string, op: number, big = false) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: op }}>
      <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: big ? 42 : 38, color: '#e6e9ee' }}>{k}</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: big ? 84 : 60, color }}>{v}</span>
    </div>
  );

  const TW = 760;
  const m101 = (TW * 101) / 120;
  const m115 = (TW * 115) / 120;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$158 A MONTH', color: '#ffffff' },
              { text: 'PROTECTING THE BANK', color: RED },
            ]}
            subtitle="the PMI line on your mortgage"
            y={110}
            size={84}
            warm
          />
        </div>

        <Kicker text="WHAT IS PMI?" color={GOLD} y={200} at={PMI} until={F(25.5)} />
        <Kicker text="IF YOU DO NOTHING" color={RED} y={200} at={F(32.3)} until={F(46.7)} />
        <Kicker text="IF YOU ASK" color={TEAL} y={200} at={F(46.9)} until={F(61.4)} />

        {/* the statement */}
        {stmtOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 180, right: 220, top: 500, opacity: stmtOp }}>
            <div style={{ background: '#e9e4d6', borderRadius: 16, padding: '28px 36px', color: INK }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, opacity: 0.6 }}>MORTGAGE STATEMENT</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 34, marginTop: 14 }}><span>Principal & interest</span><b>$1,796.32</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 34 }}><span>Escrow</span><b>$410.00</b></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONT_BODY, fontSize: 36, marginTop: 6, padding: '8px 12px', borderRadius: 8, background: hiPMI > 0.5 ? '#ffd0d4' : 'transparent' }}><span>Mortgage insurance</span><b>$157.50</b></div>
            </div>
          </div>
        ) : null}
        <div style={{ position: 'absolute', left: 0, right: 40, top: 1000, textAlign: 'center', opacity: bankOp }}>
          <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>it protects</div>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 88, color: RED }}>the bank 🏦</div>
        </div>

        {/* setup */}
        {setupOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 480, opacity: setupOp }}>
            <div style={{ textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 66, color: GOLD }}>PMI</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_BODY, fontWeight: 600, fontSize: 36, color: '#e6e9ee' }}>private mortgage insurance</div>
            <div style={{ textAlign: 'center', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginTop: 10, opacity: r(TWENTY) }}>required with &lt; 20% down</div>
            <div style={{ marginTop: 30 }}>
              {row('house', '$300,000', '#ffffff', r(HOUSE))}
              {row('you borrowed', '$270,000', '#ffffff', r(LOAN))}
              {row('PMI rate', '0.7% / yr', GOLD, r(RATE))}
              {row('per month', '$158', RED, r(MONTH), true)}
            </div>
          </div>
        ) : null}

        {/* the track: months 0..120 */}
        {trackOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, top: 520, opacity: trackOp }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 12 }}>months paying PMI</div>
            <div style={{ position: 'relative', width: TW, height: 90, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: 90, width: m115 * fill115, borderRadius: 12, background: RED, opacity: twist ? 0.35 : 1 }} />
              {twist ? <div style={{ position: 'absolute', left: 0, top: 0, height: 90, width: m101 * EASE_INOUT(prog(f, ASK, ASK + 30)), borderRadius: 12, background: TEAL }} /> : null}
              <div style={{ position: 'absolute', left: m115 - 2, top: -16, width: 4, height: 122, background: RED, opacity: r(AUTO) }} />
              {twist ? <div style={{ position: 'absolute', left: m101 - 2, top: -16, width: 4, height: 122, background: TEAL }} /> : null}
            </div>
            <div style={{ position: 'relative', width: TW, height: 50, marginTop: 8, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26 }}>
              <span style={{ position: 'absolute', left: m115 - 150, color: RED, opacity: r(AUTO) }}>78% · auto</span>
              {twist ? <span style={{ position: 'absolute', left: m101 - 260, color: TEAL }}>80% · ask</span> : null}
            </div>
            {!twist ? (
              <div style={{ width: TW, textAlign: 'center', marginTop: 20 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: GOLD, opacity: r(TEN) }}>≈ 10 years</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED, opacity: r(N115) }}>115 payments × $157.50</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 120, color: RED, opacity: r(N115) }}>{'$' + Math.round(paid).toLocaleString('en-US')}</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', opacity: r(NEVER) }}>and it never paid you a cent</div>
              </div>
            ) : (
              <div style={{ width: TW, textAlign: 'center', marginTop: 20 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 60, color: TEAL, opacity: r(SOONER) }}>1.5 years sooner</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 44, color: '#e6e9ee', opacity: r(REMIND) }}>📅 set the reminder</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 100, color: GOLD, opacity: r(KEEP) }}>+$2,205</div>
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED, opacity: r(APPRAISE) }}>home value up? ask about a new appraisal</div>
              </div>
            )}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="do nothing. how much PMI before it goes away?" durSec={6.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        conventional loan · PMI rate illustrative · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short59PMI;
