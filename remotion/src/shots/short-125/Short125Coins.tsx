import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #106: coin-counting kiosk fee (immersive, 64.1s)
// =============================================================================
export const compositionConfig = {
  id: 'Short125Coins',
  durationInSeconds: 64.1,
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

// THE MATH (illustrative): kiosk cash fee ~12%. $200 jar -> $24 fee, $176 voucher. 1 jar/yr x 20 yrs = $480.

const VOUCHER = F(6.05); // "It handed you a voucher" @ 6.07
const SETUP = F(9.8);
const PCT = F(11.75); // "about twelve percent" @ 11.78
const COST = F(15.8);
const FEE = F(17.2); // "twenty four dollars" @ 17.22
const PAUSE_FROM = F(20.95);
const PAUSE_DUR = F(5.4);
const REVEAL = F(26.4); // "About four hundred eighty" @ 26.45
const OWN = F(28.1); // "For counting your own money" @ 28.16
const ALT = F(30.95); // "Many banks and credit unions" @ 31.00
const ROLL = F(35.0); // "Or roll them yourself" @ 35.06
const GIFT = F(38.3); // "Some kiosks even waive" @ 38.36
const PRINT = F(43.8); // "Here's the fine print" @ 43.88
const VARY = F(45.8); // "Fees vary by location" @ 45.87
const ROLLED = F(49.85); // "some banks only accept rolled" @ 49.91
const ACTION = F(53.65); // "So before you dump the jar" @ 53.70
const FREE = F(56.7); // "Free beats twelve percent" @ 56.73
const OUTRO = F(59.4); // loop line @ 59.45
const LOOP = F(62.7);
const END = F(64.1);

const Short125Coins: React.FC = () => {
  const f = useCurrentFrame();

  const punch = f < LOOP ? 1.05 - 0.05 * EASE_INOUT(prog(f, 0, 28)) : 1.0 + 0.05 * EASE_INOUT(prog(f, LOOP, END));
  const outro = prog(f, OUTRO, OUTRO + 14);
  const early = 1 - prog(f, F(0.3), F(0.7));
  const loopState = Math.max(early, outro);
  const r = (at: number) => prog(f, at, at + 6);

  const hookOp = Math.max(loopState, prog(f, F(0.5), F(0.8)) * (1 - prog(f, SETUP - 8, SETUP)));
  const hk = (at: number) => Math.max(loopState, f < SETUP ? r(at) : 0);

  const whatOp = prog(f, SETUP, SETUP + 8) * (1 - prog(f, PAUSE_FROM - 8, PAUSE_FROM));
  const quizOp = prog(f, PAUSE_FROM, PAUSE_FROM + 8) * (1 - prog(f, REVEAL - 12, REVEAL - 6));
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, ALT - 8, ALT));
  const altOp = prog(f, ALT, ALT + 8) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const lost = Math.round(480 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const titleOp = Math.min(1, 1 - prog(f, F(0.3), F(0.7)) + prog(f, LOOP + 6, LOOP + 18));

  // coin pile: 24 coins, the kiosk keeps 3 of them (12.5% ~ 12%)
  const coins = Array.from({ length: 24 }).map((_, i) => ({ x: (i % 8) * 92, y: Math.floor(i / 8) * 92, kept: i >= 21 }));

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
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'THE COIN MACHINE CUT', color: '#ffffff' },
              { text: '~12% OF YOUR JAR', color: RED },
            ]}
            subtitle="paying to count your own money"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE COUNTING FEE" color={TEAL} y={200} at={SETUP} until={F(20.8)} />
        <Kicker text="THE FREE WAYS" color={TEAL} y={200} at={ALT} until={F(43.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.3)} />

        {/* hook: the kiosk voucher */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🪙 COIN KIOSK · VOUCHER</div>
              {row('coins counted', '$200.00', '#1a1d24')}
              {row('processing fee', '−$24.00', '#c0303a')}
              {row('voucher (cash)', '$176.00', '#c0303a', Math.max(0.3, hk(VOUCHER)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: 24 coins, machine keeps 3 */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 450, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 130, color: RED, opacity: Math.max(0.25, r(PCT)) }}>~12%</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 42, color: '#e6e9ee', opacity: r(PCT) }}>kept by the machine (cash option)</div>
            <svg width={800} height={300} style={{ marginTop: 30 }}>
              <g transform="translate(78 40)">
                {coins.map((c, i) => (
                  <g key={i} opacity={c.kept ? 1 - 0.75 * r(FEE) : 1} transform={`translate(${c.x} ${c.y + (c.kept ? -30 * r(FEE) : 0)})`}>
                    <circle cx={0} cy={0} r={38} fill={c.kept ? RED : '#d9a21e'} />
                    <circle cx={0} cy={0} r={28} fill="none" stroke={c.kept ? '#ffd0c8' : '#fff0a8'} strokeWidth={4} opacity={0.6} />
                  </g>
                ))}
              </g>
            </svg>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: RED, opacity: r(FEE) }}>−$24 on $200</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$24 a jar</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED }}>1 jar a year × 20 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>machine keeps $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>20 × $24</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 160, color: RED }}>−${lost}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: GOLD, opacity: r(OWN) }}>for counting your own money</div>
          </div>
        ) : null}

        {/* alt + gift */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('banks + credit unions: often free 🏦', TEAL, 1, 44)}
            {chip('roll them yourself, deposit', GOLD, r(ROLL), 48)}
            {chip('gift card option: fee often waived', TEAL, r(GIFT), 44)}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('fees vary: read the screen first', GOLD, Math.max(0.3, r(VARY)), 46)}
            {chip('some banks only take rolled coins', MUTED, r(ROLLED), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('call your bank before you pour', GOLD, 1, 48)}
            {chip('free beats 12%', TEAL, r(FREE), 60)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$24 a jar, one jar a year, for twenty years. how much did the machine keep?" durSec={5.4} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · kiosk fees vary by location · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short125Coins;
