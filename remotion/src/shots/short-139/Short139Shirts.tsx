import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #120: dress shirts at the cleaners (immersive, 64.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short139Shirts',
  durationInSeconds: 64.4,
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

// THE MATH: 5 shirts x $3.50 = $17.50/week x 52 = $910/yr x 10 = $9,100. Illustrative.

const YEAR = F(3.2); // "That's about nine hundred dollars a year" @ 3.23
const HOME = F(5.5); // "wash at home" @ 5.52
const SETUP = F(7.25);
const PRICE = F(8.55); // "Three fifty a shirt" @ 8.60
const HANGER = F(10.35); // "on a hanger" @ 10.37
const COST = F(13.9);
const WASHER = F(15.7); // "in a washer" @ 15.74
const TAG = F(16.9); // "Check the tag" @ 16.94
const MACHINE = F(18.85); // "machine wash, warm" @ 18.88
const PAUSE_FROM = F(21.95);
const PAUSE_DUR = F(6.5);
const REVEAL = F(28.45); // "Nine thousand one hundred" @ 28.49
const PRESS = F(30.75); // "someone else press your shirts" @ 30.77
const ALT = F(33.55); // "Wash them on a gentle cycle" @ 33.58
const HANG = F(35.75); // "hang them up right away" @ 35.80
const STEAM = F(37.35); // "use a steamer or an iron" @ 37.39
const NONIRON = F(39.75); // "buy non iron shirts" @ 39.77
const PRINT = F(42.75); // "Here's the fine print" @ 42.81
const WOOL = F(44.6); // "Wool suits, silk" @ 44.64
const DCO = F(46.35); // "anything labeled dry clean only" @ 46.37
const TIME = F(50.65); // "if your time is worth more" @ 50.70
const ACTION = F(56.1); // "So tonight" @ 56.13
const READ = F(57.1); // "read the tag" @ 57.12
const OUTRO = F(59.95); // loop line @ 60.02
const LOOP = F(63.0);
const END = F(64.4);

const Short139Shirts: React.FC = () => {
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
  const total = Math.round(9100 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const shirt = (c: string, s = 1) => (
    <svg width={120 * s} height={140 * s} viewBox="0 0 120 140" style={{ display: 'inline-block' }}>
      <path d="M 60 6 L 50 12 L 70 12 Z" fill="#8a8a90" />
      <path d="M 40 14 L 10 30 L 2 62 L 22 68 L 28 50 L 28 136 L 92 136 L 92 50 L 98 68 L 118 62 L 110 30 L 80 14 L 60 30 Z" fill={c} stroke="rgba(0,0,0,0.25)" strokeWidth={3} />
      <path d="M 40 14 L 60 30 L 80 14 L 70 10 L 60 20 L 50 10 Z" fill="#fff" stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
      {[50, 72, 94, 116].map((y) => <circle key={y} cx={60} cy={y} r={3} fill="#9aa0aa" />)}
    </svg>
  );
  const COLORS = ['#e8eef6', '#a8c8ec', '#f0f0f0', '#c8d8b8', '#e8d0d8'];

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
              { text: '5 SHIRTS A WEEK', color: '#ffffff' },
              { text: '~$900 A YEAR', color: RED },
            ]}
            subtitle="at the cleaners"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE CLEANERS" color={TEAL} y={200} at={SETUP} until={F(21.8)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(42.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(59.8)} />

        {/* hook: five shirts on hangers + $910/yr */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 90, width: 900, top: 470, opacity: hookOp, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>{COLORS.map((c, i) => <div key={i}>{shirt(c, 1.35)}</div>)}</div>
            <div style={{ marginTop: 26, opacity: Math.max(0.25, hk(YEAR)) }}>{chip('$3.50 × 5 × 52 = $910 a year', RED, 1, 46)}</div>
            <div style={{ opacity: hk(HOME) }}>{chip('…for shirts you could wash at home', TEAL, 1, 38)}</div>
          </div>
        ) : null}

        {/* what: one shirt, $3.50, pressed on a hanger */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 450, opacity: whatOp, textAlign: 'center' }}>
            <svg width={300} height={60} viewBox="0 0 300 60" style={{ display: 'block', margin: '0 auto' }}>
              <path d="M 150 6 Q 168 6 168 20 Q 168 30 150 34 L 20 56 L 280 56 L 150 34" stroke="#9aa0aa" strokeWidth={6} fill="none" opacity={r(HANGER)} />
            </svg>
            <div style={{ marginTop: -10 }}>{shirt('#e8eef6', 2.6)}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED, opacity: r(PRICE) }}>$3.50</div>
          </div>
        ) : null}

        {/* cost: the care tag */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 190, width: 700, top: 460, opacity: costOp }}>
            <div style={{ textAlign: 'center', opacity: r(WASHER) }}>{chip('most cotton shirts: washer OK', TEAL, 1, 36)}</div>
            <div style={{ marginTop: 26, borderRadius: 18, background: '#f2efe8', padding: '30px 36px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', opacity: Math.max(0.3, r(TAG)) }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, color: '#6a6458' }}>CARE LABEL</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: '#1a1d24', marginTop: 10 }}>100% COTTON</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: '#1f8a5a', marginTop: 14, whiteSpace: 'nowrap', opacity: r(MACHINE) }}>MACHINE WASH WARM</div>
            </div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>5 × $3.50, every week</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(PRESS) }}>to have someone press them</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('gentle cycle', TEAL, 1, 46)}
              {chip('hang right away', TEAL, r(HANG), 46)}
              {chip('steamer or iron', TEAL, r(STEAM), 46)}
              {chip('or buy non-iron shirts', TEAL, r(NONIRON), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('wool suits & silk: go to a pro', GOLD, Math.max(0.3, r(WOOL)), 42)}
            {chip('"dry clean only" means it', RED, r(DCO), 44)}
            {chip('your time has value too', TEAL, r(TIME), 44)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip('read your shirt\'s care tag', TEAL, r(READ), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="five shirts at $3.50, every week, for ten years. what does that add up to?" durSec={6.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · follow care labels
      </div>
    </AbsoluteFill>
  );
};

export default Short139Shirts;
