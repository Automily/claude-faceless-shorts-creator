import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #122: daily vs monthly work parking (immersive, 62.8s)
// =============================================================================
export const compositionConfig = {
  id: 'Short141Parking',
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

// THE MATH: $15 x 21 workdays = $315/mo vs $200 pass = $115/mo x 60 months = $6,900. Illustrative.

const PASS = F(3.75); // "The garage sells a monthly pass" @ 3.77
const ASKED = F(6.35); // "You've never asked" @ 6.36
const SETUP = F(8.2);
const TICKET = F(8.95); // "grab the ticket" @ 8.97
const PAYOUT = F(9.85); // "pay on the way out" @ 9.90
const BUCKS = F(11.6); // "Fifteen bucks" @ 11.61
const COST = F(13.9);
const MONTH = F(16.35); // "three fifteen a month" @ 16.37
const PASS2 = F(18.1); // "The monthly pass is two hundred" @ 18.10
const PAUSE_FROM = F(20.9);
const PAUSE_DUR = F(7.0);
const REVEAL = F(27.95); // "Sixty nine hundred" @ 28.02
const BOOTH = F(30.3); // "not asking at the booth" @ 30.36
const ALT = F(32.9); // "Ask the garage" @ 32.93
const NEARBY = F(35.15); // "Check nearby lots" @ 35.18
const EMPLOYER = F(36.95); // "ask your employer" @ 36.96
const PRINT = F(41.8); // "Here's the fine print" @ 41.84
const MOST = F(43.2); // "only wins if you go in most days" @ 43.22
const HYBRID = F(46.75); // "If you're hybrid" @ 46.76
const MATH = F(50.9); // "Do the math" @ 50.91
const ACTION = F(53.55); // "So tomorrow" @ 53.62
const ASK = F(54.65); // "ask the booth" @ 54.69
const OUTRO = F(57.95); // loop line @ 58.01
const LOOP = F(61.4);
const END = F(62.8);

const Short141Parking: React.FC = () => {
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
  const total = Math.round(6900 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const days = Math.round(21 * EASE_INOUT(prog(f, COST, MONTH)));

  const ticket = (s = 1) => (
    <svg width={220 * s} height={300 * s} viewBox="0 0 220 300" style={{ display: 'inline-block' }}>
      <rect x={10} y={10} width={200} height={280} rx={14} fill="#f2efe8" />
      <text x={110} y={70} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={28} fill="#5a5448">PARKING</text>
      <rect x={30} y={95} width={160} height={4} fill="#c8c0b0" />
      <text x={110} y={150} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={26} fill="#5a5448">IN  8:02</text>
      <text x={110} y={190} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={26} fill="#5a5448">OUT 5:31</text>
      <text x={110} y={260} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={50} fill="#d84a4a">$15</text>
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
              { text: '$15 A DAY TO PARK', color: '#ffffff' },
              { text: 'PASS: $200 A MONTH', color: TEAL },
            ]}
            subtitle="you never asked"
            y={110}
            size={62}
            warm
          />
        </div>

        <Kicker text="THE GARAGE" color={TEAL} y={200} at={SETUP} until={F(20.7)} />
        <Kicker text="FIVE YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.6)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(57.8)} />

        {/* hook: daily vs monthly */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 110, width: 860, top: 470, opacity: hookOp, display: 'flex', justifyContent: 'center', gap: 50, textAlign: 'center' }}>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${RED}` }}>
              <div style={{ fontSize: 96 }}>🅿️</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>pay daily</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: RED }}>$315/mo</div>
            </div>
            <div style={{ width: 360, padding: '30px 0', borderRadius: 26, background: '#1d232b', border: `5px solid ${TEAL}`, opacity: Math.max(0.25, hk(PASS)) }}>
              <div style={{ fontSize: 96 }}>🎫</div>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 28, color: MUTED }}>monthly pass</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 62, color: TEAL }}>$200/mo</div>
            </div>
          </div>
        ) : null}

        {/* what: the ticket */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 460, opacity: whatOp, textAlign: 'center' }}>
            <div style={{ opacity: Math.max(0.3, r(TICKET)), transform: `rotate(${-4 + 4 * r(TICKET)}deg)` }}>{ticket(1.6)}</div>
            <div style={{ marginTop: 20, opacity: r(PAYOUT) }}>{chip('pay on the way out', RED, 1, 44)}</div>
          </div>
        ) : null}

        {/* cost: 21 workdays */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 450, opacity: costOp, textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 12, padding: '0 40px' }}>
              {Array.from({ length: 21 }).map((_, i) => (
                <div key={i} style={{ height: 70, borderRadius: 12, background: i < days ? RED : '#1d232b', border: '3px solid #2a323c', fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 26, color: '#fff', lineHeight: '64px' }}>{i < days ? '$15' : ''}</div>
              ))}
            </div>
            <div style={{ marginTop: 26, opacity: r(MONTH) }}>{chip('21 workdays = $315 a month', RED, 1, 44)}</div>
            <div style={{ opacity: r(PASS2) }}>{chip('monthly pass = $200', TEAL, 1, 44)}</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$115 extra a month</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 5 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16, opacity: r(BOOTH) }}>for not asking at the booth</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip('ask for monthly rates', TEAL, 1, 46)}
              {chip('check nearby lots', TEAL, r(NEARBY), 46)}
              {chip('employer: pre-tax parking/transit?', TEAL, r(EMPLOYER), 38)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('pass wins if you go in most days', GOLD, Math.max(0.3, r(MOST)), 40)}
            {chip('hybrid, 2 days/week? daily may win', RED, r(HYBRID), 38)}
            {chip('do the math for your schedule', TEAL, r(MATH), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tomorrow:', GOLD, 1, 46)}
            {chip('ask the booth about a monthly pass', TEAL, r(ASK), 38)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$115 extra a month, for five years. what does paying daily really cost?" durSec={7.0} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · rates vary by city
      </div>
    </AbsoluteFill>
  );
};

export default Short141Parking;
