import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #132: vending machine vs bulk snacks (immersive, 65.5s)
// =============================================================================
export const compositionConfig = {
  id: 'Short151Vending',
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

// THE MATH: $2 x 250 workdays = $500 vs ~$0.60 x 250 = $150 -> $350/yr x 10 = $3,500. Illustrative.

const FEED = F(1.7); // "You feed the vending machine" @ 1.71
const EVERY = F(4.8); // "Every single workday" @ 4.83
const SETUP = F(6.8);
const HABIT = F(8.4); // "It's habit" @ 8.39
const WALK = F(9.75); // "The walk, the button, the thud" @ 9.76
const COST = F(14.15);
const BULK = F(17.2); // "A bulk box at sixty cents" @ 17.20
const ONE50 = F(19.4); // "About one fifty" @ 19.42
const PAUSE_FROM = F(21.85);
const PAUSE_DUR = F(5.7);
const REVEAL = F(27.7); // "Thirty-five hundred dollars" @ 27.73
const ALT = F(31.7); // "Buy a variety box" @ 31.70
const DRAWER = F(33.95); // "Keep a few in your desk drawer" @ 33.95
const FOUNTAIN = F(36.05); // "Still take the walk" @ 36.06
const PRINT = F(41.2); // "Here's the fine print" @ 41.21
const STALE = F(43.15); // "Bulk only saves..." @ 43.15
const TWICE = F(47.25); // "Don't buy the giant box" @ 47.27
const TREAT = F(50.05); // "a treat now and then" @ 50.08
const ACTION = F(54.3); // "So this weekend" @ 54.33
const MONDAY = F(56.6); // "Put it in your drawer on Monday" @ 56.65
const MISS = F(58.3); // "Let the machine miss you" @ 58.34
const OUTRO = F(60.4); // loop line @ 60.44
const LOOP = F(64.1);
const END = F(65.5);

const Short151Vending: React.FC = () => {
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
  const total = Math.round(3500 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  // CSS vending machine
  const machine = (op: number, drop: number) => (
    <div style={{ position: 'relative', width: 420, height: 560, borderRadius: 24, background: '#2a3240', border: `6px solid ${RED}`, opacity: op, margin: '0 auto' }}>
      <div style={{ position: 'absolute', left: 24, top: 24, width: 270, height: 380, borderRadius: 12, background: '#0f141c', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: 14, boxSizing: 'border-box' }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} style={{ borderRadius: 8, background: ['#ff7a3a', '#ffcf33', '#4ac0ff'][i % 3], opacity: i === 4 ? 1 - drop : 0.9 }} />
        ))}
      </div>
      <div style={{ position: 'absolute', right: 22, top: 40, width: 80, height: 60, borderRadius: 8, background: '#111', color: GOLD, fontFamily: FONT_MONO, fontWeight: 700, fontSize: 30, textAlign: 'center', lineHeight: '60px' }}>$2</div>
      <div style={{ position: 'absolute', right: 22, top: 120, width: 80, height: 180, borderRadius: 8, background: '#3a4454' }} />
      <div style={{ position: 'absolute', left: 24, bottom: 24, width: 270, height: 100, borderRadius: 10, background: '#0a0d12' }}>
        <div style={{ position: 'absolute', left: 100, top: 20 + drop * 30, width: 70, height: 50, borderRadius: 8, background: '#ffcf33', opacity: drop }} />
      </div>
    </div>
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
              { text: '$2 CHIPS', color: '#ffffff' },
              { text: 'EVERY WORKDAY', color: RED },
            ]}
            subtitle="the 3 p.m. habit"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE HABIT" color={TEAL} y={200} at={SETUP} until={F(21.6)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.0)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(60.2)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 420, opacity: hookOp, textAlign: 'center' }}>
            {machine(1, f < SETUP ? Math.max(loopState, r(FEED + 20)) : 1)}
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp, textAlign: 'center' }}>
            {chip('not hunger', MUTED, 1, 46)}
            {chip('habit', RED, r(HABIT), 52)}
            {chip('the walk · the button · the thud', GOLD, r(WALK), 42)}
            {chip('3:00 p.m. · every day', TEAL, r(WALK + 60), 44)}
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('machine: $2 × 250 days = $500', RED, 1, 42)}
            {chip('bulk box: ~60¢ a bag', TEAL, r(BULK), 44)}
            {chip('= ~$150 a year', TEAL, r(ONE50), 46)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: TEAL, marginTop: 16, opacity: r(ONE50 + 20) }}>$350/yr</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$350 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the thud: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>for the same chips</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('a variety box, once a month', TEAL, 1, 44)}
              {chip('a few in your desk drawer', TEAL, r(DRAWER), 44)}
              {chip('3 p.m. walk → water fountain', GOLD, r(FOUNTAIN), 42)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('bulk saves only if you eat it', GOLD, Math.max(0.3, r(STALE)), 42)}
            {chip('(before it goes stale)', GOLD, Math.max(0.3, r(STALE)), 38)}
            {chip("don't snack twice as much", TEAL, r(TWICE), 44)}
            {chip('a treat now and then is fine', TEAL, r(TREAT), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('this weekend: one box', GOLD, 1, 46)}
            {chip('in your drawer Monday', TEAL, r(MONDAY), 46)}
            {chip('let the machine miss you', TEAL, r(MISS), 44)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$350 a year, for ten years. what is that thud really costing you?" durSec={5.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short151Vending;
