import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #95: gym cost per visit (immersive, 62.0s)
// =============================================================================
export const compositionConfig = {
  id: 'Short114Gym',
  durationInSeconds: 62.0,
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

// THE MATH: $40/mo x 12 = $480 + $49 annual fee = $529/yr. 4 visits -> $132.25 each.
// Day pass ~$15 x 4 = $60 -> $469 less. Illustrative; pricing and cancellation terms vary by gym.

const YET = F(3.4); // "You just don't know it yet" @ 3.46
const SETUP = F(5.45);
const ANNUAL = F(7.3); // "Plus a forty nine dollar annual fee" @ 7.32
const FORGOT = F(9.5); // "charged in a month you forgot about" @ 9.54
const COST = F(12.3);
const JAN = F(14.3); // "You signed up in January" @ 14.31
const HOWMANY = F(17.0); // "So how many times did you actually go" @ 17.05
const PAUSE_FROM = F(19.6);
const PAUSE_DUR = F(5.5);
const FOUR = F(21.1); // "Four times" @ 21.12
const REVEAL = F(25.1); // "About a hundred thirty two dollars" @ 25.17
const PERV = F(27.35); // "Per visit" @ 27.40
const TREAD = F(28.7); // "very expensive treadmill walk" @ 28.71
const ALT = F(31.55); // "A day pass" @ 31.65
const F15 = F(33.35); // "about fifteen dollars" @ 33.39
const S60 = F(34.55); // "Four visits, sixty bucks" @ 34.56
const SAME = F(37.15); // "Same four workouts" @ 37.24
const LESS = F(38.6); // "Four hundred sixty nine dollars less" @ 38.66
const PRINT = F(41.7); // "Here's the fine print" @ 41.79
const INPERSON = F(43.35); // "cancel in person or by mail" @ 43.39
const AFTER = F(46.45); // "the annual fee can hit right after you quit" @ 46.49
const ACTION = F(50.1); // "So divide last year's total" @ 50.17
const OVER20 = F(53.1); // "If it's over twenty dollars a visit" @ 53.11
const OUTRO = F(57.55); // loop line @ 57.65
const LOOP = F(60.6);
const END = F(62.0);

const Short114Gym: React.FC = () => {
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
  const per = Math.round(529 / 4 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 20)));
  // 12-month check-in calendar: 4 visits
  const visited = [0, 1, 2, 4];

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
      <ShortsBackdrop base={INK} glow="#1a2434" />

      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <div style={{ opacity: titleOp }}>
          <BigTitle
            lines={[
              { text: 'YOUR GYM COSTS', color: '#ffffff' },
              { text: '$132 A VISIT', color: RED },
            ]}
            subtitle="membership, divided by check-ins"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="THE MEMBERSHIP" color={TEAL} y={200} at={SETUP} until={F(19.4)} />
        <Kicker text="COMPARE" color={TEAL} y={200} at={ALT} until={F(41.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.3)} />

        {/* hook: per-visit receipt */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>🏋️ GYM · COST PER VISIT</div>
              {row('one workout', '$132', '#c0303a')}
              {row('you knew?', '✗', '#c0303a', Math.max(0.3, hk(YET)))}
            </div>
            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 50, color: GOLD, opacity: hk(YET) }}>you just don't know it yet</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: whatOp }}>
            {chip('$40 / month', TEAL, 1, 56)}
            {chip('+ $49 annual fee', RED, Math.max(0.3, r(ANNUAL)), 56)}
            {chip('billed when you forgot 🤷', MUTED, r(FORGOT), 46)}
          </div>
        ) : null}

        {/* cost: the year and the check-in calendar */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: costOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: GOLD }}>$529 / year</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: TEAL, opacity: r(JAN) }}>signed up in January 💪</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', opacity: r(HOWMANY), marginTop: 16 }}>how many visits?</div>
          </div>
        ) : null}

        {/* quiz: the calendar with 4 check-ins */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '24px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
                {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => (
                  <div key={i} style={{ width: 52, height: 52, borderRadius: 10, background: visited.includes(i) && f >= FOUR ? TEAL : '#2a323c', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: '#e6e9ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{m}</div>
                ))}
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: '#e6e9ee', marginTop: 14, opacity: r(FOUR) }}>4 visits</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 64, color: GOLD }}>$ per workout?</div>
            </div>
          </div>
        ) : null}

        {/* reveal */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 32, color: MUTED }}>$529 ÷ 4 VISITS</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED }}>~${per}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 52, color: RED, opacity: r(PERV) }}>per visit</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 44, color: GOLD, opacity: r(TREAD) }}>a very expensive treadmill walk 🚶</div>
          </div>
        ) : null}

        {/* alt */}
        {altOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: altOp }}>
            {chip('day pass', TEAL, 1, 56)}
            {chip('~$15 each', TEAL, Math.max(0.3, r(F15)), 54)}
            {chip('4 visits = $60', GOLD, r(S60), 56)}
          </div>
        ) : null}

        {/* same */}
        {sameOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: sameOp }}>
            {chip('same 4 workouts', TEAL, 1)}
            {chip('$469 less', GOLD, r(LESS))}
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('cancel in person or by mail 📮', MUTED, Math.max(0.3, r(INPERSON)), 44)}
            {chip('annual fee can hit', RED, r(AFTER), 50)}
            {chip('right after you quit', RED, r(AFTER + 30), 50)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip("last year's total ÷ check-ins", TEAL, 1, 46)}
            {chip('over $20 / visit?', GOLD, Math.max(0.3, r(OVER20)), 52)}
            {chip('cancel or downgrade ✂️', GOLD, r(OVER20 + 50), 50)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$40 a month plus a $49 annual fee. you went 4 times. what did each workout cost?" durSec={5.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative · prices and terms vary by gym · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short114Gym;
