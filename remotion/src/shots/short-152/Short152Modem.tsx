import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #133: renting vs buying your modem (immersive, 66.4s)
// =============================================================================
export const compositionConfig = {
  id: 'Short152Modem',
  durationInSeconds: 66.4,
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

// THE MATH: $15/mo rental x 12 = $180/yr x 10 = $1,800; compatible modem ~$150 once. Illustrative.

const LINE = F(2.2); // "a line for equipment rental" @ 2.23
const FIFTEEN = F(4.0); // "Fifteen dollars" @ 4.03
const SETUP = F(7.4);
const MODEM = F(7.85); // "The little blinking modem" @ 7.88
const RENT = F(10.0); // "You've been renting it" @ 10.04
const COST = F(13.0);
const C180 = F(14.0); // "one eighty a year" @ 14.02
const C150 = F(15.7); // "A compatible modem costs about one fifty" @ 15.71
const ONCE = F(18.5); // "Once." @ 18.54
const PAUSE_FROM = F(20.25);
const PAUSE_DUR = F(6.7);
const REVEAL = F(27.0); // "Eighteen hundred dollars" @ 27.00
const ALT = F(31.9); // "Check your provider's list" @ 31.91
const SPEED = F(34.85); // "Buy one that matches" @ 34.88
const RETURN = F(37.6); // "Return the rental" @ 37.62
const PRINT = F(41.65); // "Here's the fine print" @ 41.66
const FREE = F(43.5); // "Some plans include the equipment free" @ 43.53
const FIBER = F(46.05); // "some fiber and phone service" @ 46.06
const BREAKS = F(49.3); // "If your own modem breaks" @ 49.32
const KEEP = F(52.45); // "So check the list, and keep that receipt" @ 52.47
const ACTION = F(56.3); // "So tonight" @ 56.31
const FIND = F(57.45); // "find that line" @ 57.48
const LIST = F(59.3); // "Then check the list" @ 59.32
const OUTRO = F(61.85); // loop line @ 61.90
const LOOP = F(65.0);
const END = F(66.4);

const Short152Modem: React.FC = () => {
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
  const total = Math.round(1800 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));

  const blink = (i: number) => (Math.floor(f / 7 + i * 3) % 4 === 0 ? 0.3 : 1);
  const modem = (op: number) => (
    <div style={{ position: 'relative', width: 200, height: 320, borderRadius: 22, background: '#e6e9ee', margin: '0 auto', opacity: op, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: 'absolute', left: 90, top: 50 + i * 50, width: 20, height: 20, borderRadius: 10, background: i === 3 ? TEAL : '#4ade80', opacity: blink(i) }} />
      ))}
    </div>
  );
  const bill = (op: number) => (
    <div style={{ width: 760, margin: '0 auto', padding: '26px 34px', borderRadius: 18, background: '#f4f2ec', opacity: op, textAlign: 'left', fontFamily: FONT_MONO, fontWeight: 700, fontSize: 34, color: '#2a2e36' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Internet service</span><span>$60.00</span></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, padding: '6px 10px', borderRadius: 8, background: hk(LINE) > 0.5 ? 'rgba(255,59,59,0.18)' : 'transparent', color: RED, opacity: Math.max(0.35, hk(LINE)) }}><span>Equipment rental</span><span>$15.00</span></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, color: '#6b7280' }}><span>Taxes &amp; fees</span><span>$4.12</span></div>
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
              { text: '$15 A MONTH', color: '#ffffff' },
              { text: 'FOR A RENTED BOX', color: RED },
            ]}
            subtitle="check your bill"
            y={110}
            size={64}
            warm
          />
        </div>

        <Kicker text="THE BOX" color={TEAL} y={200} at={SETUP} until={F(20.0)} />
        <Kicker text="TEN YEARS" color={TEAL} y={200} at={REVEAL} until={F(41.4)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(61.6)} />

        {/* hook */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 500, opacity: hookOp, textAlign: 'center' }}>
            {bill(1)}
            <div style={{ marginTop: 30, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 54, color: GOLD, opacity: hk(FIFTEEN) }}>a box you could own</div>
          </div>
        ) : null}

        {/* what */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 440, opacity: whatOp, textAlign: 'center' }}>
            {modem(Math.max(0.3, r(MODEM)))}
            <div style={{ marginTop: 30, opacity: r(RENT) }}>{chip('rented every month since move-in', RED, 1, 40)}</div>
          </div>
        ) : null}

        {/* cost */}
        {costOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 470, opacity: costOp, textAlign: 'center' }}>
            {chip('rent: $15 × 12 = $180/yr', RED, Math.max(0.3, r(C180)), 44)}
            {chip('own: ~$150', TEAL, r(C150), 48)}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 104, color: TEAL, marginTop: 16, opacity: r(ONCE) }}>once.</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$180 a year</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>× 10 years</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>the box: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 440, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 48, color: MUTED, marginTop: 16 }}>for a box you never owned</div>
            <div style={{ marginTop: 50, opacity: r(ALT) }}>
              {chip("your provider's approved list", TEAL, 1, 44)}
              {chip("match your plan's speed", TEAL, r(SPEED), 44)}
              {chip('return the rental · get a receipt', GOLD, r(RETURN), 40)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp, textAlign: 'center' }}>
            {chip('some plans include it free', TEAL, Math.max(0.3, r(FREE)), 44)}
            {chip('some fiber + phone need their box', GOLD, r(FIBER), 40)}
            {chip('yours breaks? it\'s on you', RED, r(BREAKS), 44)}
            {chip('check the list · keep the receipt', TEAL, r(KEEP), 40)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('tonight:', GOLD, 1, 46)}
            {chip('find the rental line', TEAL, r(FIND), 46)}
            {chip('then check the list', TEAL, r(LIST), 46)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$180 a year, for ten years. what has that blinking box really cost you?" durSec={6.7} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short152Modem;
