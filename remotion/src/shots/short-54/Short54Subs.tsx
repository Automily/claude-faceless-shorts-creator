import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #35: subscription creep (immersive, 65.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short54Subs',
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

// THE MATH: 8 subs ≈ $12 each = $96.00/mo → $1,152/yr → $11,520 over 10 yrs.
// Invested monthly at 7%/yr for 10 yrs = $16,616. Cancel 4 ($48/mo) → ≈ $8,308.

const SUBS = [
  { n: 'Streaming service', p: 11.99, at: 6.6, cut: true },
  { n: 'Another streaming service', p: 12.49, at: 7.9, cut: false },
  { n: 'Music', p: 10.99, at: 8.75, cut: false },
  { n: 'Cloud storage', p: 9.99, at: 9.55, cut: false },
  { n: 'Fitness app (opened twice)', p: 14.99, at: 10.9, cut: true },
  { n: 'Free trial → never cancelled', p: 12.06, at: 12.9, cut: true },
  { n: 'News app', p: 12.0, at: 14.0, cut: true },
  { n: 'Meditation app', p: 11.49, at: 14.4, cut: false },
];

const TOTAL96 = F(3.8); // "ninety-six dollars" @ 3.85
const SETUP = F(6.45); // "A streaming service" @ 6.50
const EIGHT = F(15.0); // "Eight subscriptions" @ 15.06
const TWELVE = F(16.7); // "about twelve dollars each" @ 16.73
const NOTHING = F(19.4); // "feels like nothing" @ 19.44
const PAUSE_FROM = F(21.45);
const PAUSE_DUR = F(5.4);
const YEAR = F(29.15); // "eleven hundred fifty-two" @ 29.19
const DECADE = F(33.0); // "eleven thousand, five hundred twenty" @ 33.03
const INVEST = F(36.5); // "if you'd invested it instead" @ 36.54
const SIXTEEN = F(40.6); // "sixteen thousand, six hundred" @ 40.63
const TWIST = F(43.8); // "So tonight, open your bank app" @ 43.84
const SEARCH = F(46.8); // "Search every recurring charge" @ 46.84
const CANCEL = F(49.3); // "Cancel the ones you didn't use" @ 49.34
const FOUR = F(52.6); // "Cancel just four" @ 52.62
const EIGHTK = F(55.05); // "about eight thousand dollars" @ 55.09
const TEN = F(57.7); // "For ten minutes of tapping" @ 57.75
const OUTRO = F(60.45); // "Twelve dollars feels like nothing" @ 60.47
const LOOP = F(64.0);
const END = F(65.5);

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

const Short54Subs: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const r = (at: number) => prog(f, at, at + 6);

  // the list of charges: frame 0, hook, setup, outro (and the cancel step)
  const hookList = Math.max(early, outro, prog(f, F(0.4), F(0.8)) * (1 - prog(f, SETUP - 6, SETUP)));
  const setupList = prog(f, SETUP, SETUP + 4) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const cancelList = prog(f, CANCEL, CANCEL + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const listOp = Math.max(hookList, setupList, cancelList);
  const strike = prog(f, CANCEL + 10, FOUR + 10);

  // reveal
  const revOp = prog(f, YEAR - 40, YEAR - 30) * (1 - prog(f, TWIST - 8, TWIST));
  const growth = EASE_INOUT(prog(f, INVEST, SIXTEEN + 10));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  const itemOp = (at: number) => (setupList > 0.01 && hookList < 0.5 ? prog(f, F(at), F(at) + 5) : 1);
  const listTop = cancelList > 0.5 ? 600 : 500;

  return (
    <AbsoluteFill style={{ background: INK }}>
      <ShortsBackdrop base={INK} glow="#1c2a28" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: '$12 FEELS LIKE NOTHING', color: '#ffffff' },
              { text: '10 YEARS: $16,616', color: RED },
            ]}
            subtitle="the subscriptions you forgot"
            y={110}
            size={78}
            warm
          />
        </div>

        <Kicker text="YOUR RECURRING CHARGES" color={GOLD} y={200} at={SETUP} until={F(21.2)} />
        <Kicker text="TEN YEARS LATER" color={RED} y={200} at={F(27.7)} until={F(43.6)} />
        <Kicker text="TONIGHT" color={TEAL} y={200} at={TWIST} until={F(60.2)} />

        {/* the list of charges */}
        {listOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: listTop, opacity: listOp }}>
            <div style={{ background: '#161b22', borderRadius: 22, padding: '14px 28px', border: '2px solid #262d38' }}>
              {SUBS.map((s, i) => {
                const cut = s.cut && cancelList > 0.5 && strike * 4 > SUBS.filter((x) => x.cut).indexOf(s);
                return (
                  <div key={s.n} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: i < SUBS.length - 1 ? '2px solid rgba(255,255,255,0.06)' : 'none', opacity: itemOp(s.at) * (cut ? 0.45 : 1), fontFamily: FONT_BODY, fontSize: 32, color: '#e6e9ee', textDecoration: cut ? 'line-through' : 'none' }}>
                    <span>🔁 {s.n}</span>
                    <span style={{ fontFamily: FONT_MONO, fontWeight: 700, color: cut ? TEAL : RED }}>−${s.p.toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
            {cancelList < 0.5 ? (
              <div style={{ marginTop: 26, textAlign: 'center', opacity: Math.max(early, outro, r(TOTAL96)) }}>
                <span style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: MUTED }}>every month </span>
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 84, color: RED }}>−$96</span>
              </div>
            ) : null}
            {setupList > 0.5 && hookList < 0.5 ? (
              <div style={{ marginTop: 6, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: GOLD, opacity: r(NOTHING) }}>
                8 × ~$12 · feels like nothing 🤷
              </div>
            ) : null}
          </div>
        ) : null}

        {/* tonight: the steps above the list */}
        {cancelList > 0.01 || prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO)) > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 300, opacity: prog(f, TWIST, TWIST + 8) * (1 - prog(f, OUTRO - 8, OUTRO)) }}>
            {[
              { t: '1 · open your bank app 📱', at: F(44.8) },
              { t: '2 · search "recurring"', at: SEARCH },
              { t: "3 · cancel what you didn't use", at: CANCEL },
            ].map((s) => (
              <div key={s.t} style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: '#e6e9ee', padding: '6px 0', opacity: r(s.at) }}>{s.t}</div>
            ))}
          </div>
        ) : null}
        {cancelList > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 40, top: 1200, textAlign: 'center', opacity: cancelList * r(EIGHTK) }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: TEAL }}>cancel 4 → ≈ $8,300</div>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, opacity: r(TEN) }}>over 10 years · ⏱️ 10 minutes of tapping</div>
          </div>
        ) : null}

        {/* the reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, right: 180, top: 520, opacity: revOp }}>
            {[
              { k: 'per year', v: '$1,152', c: GOLD, at: YEAR },
              { k: 'over 10 years', v: '$11,520', c: RED, at: DECADE },
            ].map((x) => (
              <div key={x.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderBottom: '2px solid rgba(255,255,255,0.1)', opacity: r(x.at) }}>
                <span style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 40, color: '#e6e9ee' }}>{x.k}</span>
                <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 76, color: x.c }}>{x.v}</span>
              </div>
            ))}
            <div style={{ marginTop: 40, opacity: r(INVEST) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: MUTED, marginBottom: 10 }}>if you'd invested it at 7%</div>
              <div style={{ height: 70, borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
                <div style={{ width: `${100 * growth}%`, height: 70, borderRadius: 12, background: TEAL }} />
              </div>
              <div style={{ marginTop: 14, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 110, color: TEAL }}>{fmt(16616 * growth)}</div>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="8 subscriptions × ~$12. cost over 10 years?" durSec={5.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        7% illustrative, not guaranteed · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short54Subs;
