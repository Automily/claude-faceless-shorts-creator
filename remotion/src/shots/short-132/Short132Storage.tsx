import React from 'react';
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from 'remotion';
import { BigTitle, Captions, Kicker, PauseCard, ProgressBar, ShortsBackdrop, prog } from '../../lib/shorts';
import { FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../fonts';
import { VO } from './vo.gen';

// =============================================================================
// COMPOSITION CONFIG — The Fine Print #113: self-storage (immersive, 62.6s)
// =============================================================================
export const compositionConfig = {
  id: 'Short132Storage',
  durationInSeconds: 62.6,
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

// THE MATH: $150/mo x 36 months = $5,400 to store ~$1,000 of replaceable stuff (5.4x). Illustrative.

const THOUSAND = F(3.7); // "replace for about a thousand" @ 3.74
const SETUP = F(7.25);
const TEMP = F(7.9); // "temporary" @ 7.95
const BOXES = F(10.2); // "a few boxes" @ 10.24
const COST = F(13.95);
const YEARS = F(15.1); // "turn into years" @ 15.15
const NOTOPEN = F(17.85); // "whether you open that unit or not" @ 17.91
const PAUSE_FROM = F(20.4);
const PAUSE_DUR = F(6.5);
const REVEAL = F(26.95); // "Fifty four hundred" @ 27.02
const FIVE = F(29.1); // "five times" @ 29.12
const ALT = F(32.55); // "Sell what you can" @ 32.62
const AHEAD = F(37.45); // "still come out thousands ahead" @ 37.50
const PRINT = F(40.65); // "Here's the fine print" @ 40.69
const INTRO = F(43.3); // "cheap intro rate" @ 43.35
const SENSE = F(46.8); // "sometimes storage makes sense" @ 46.84
const ACTION = F(51.65); // "So this weekend" @ 51.69
const PRICE = F(53.6); // "price what's actually inside" @ 53.62
const OUTRO = F(56.45); // loop line @ 56.50
const LOOP = F(61.2);
const END = F(62.6);

const Short132Storage: React.FC = () => {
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
  const revOp = prog(f, REVEAL - 6, REVEAL) * (1 - prog(f, PRINT - 8, PRINT));
  const printOp = prog(f, PRINT, PRINT + 8) * (1 - prog(f, ACTION - 8, ACTION));
  const actOp = prog(f, ACTION, ACTION + 8) * (1 - prog(f, OUTRO - 8, OUTRO));
  const total = Math.round(5400 * EASE_INOUT(prog(f, REVEAL - 4, REVEAL + 22)));
  const months = Math.round(36 * EASE_INOUT(prog(f, YEARS - 4, NOTOPEN + 20)));

  // storage unit with roll-up door
  const unit = (doorUp: number, w = 520) => (
    <svg width={w} height={w * 0.78} viewBox="0 0 520 404" style={{ display: 'block', margin: '0 auto' }}>
      <rect x={0} y={0} width={520} height={404} rx={12} fill="#c8ccd4" />
      <rect x={30} y={40} width={460} height={340} fill="#1a1d24" />
      {[0, 1, 2].map((i) => <rect key={i} x={60 + i * 140} y={240} width={120} height={140} fill="#a87a4a" stroke="#6a4a2a" strokeWidth={4} />)}
      <rect x={130} y={150} width={140} height={90} fill="#b8884a" stroke="#6a4a2a" strokeWidth={4} />
      <rect x={30} y={40} width={460} height={340 * (1 - doorUp)} fill="#e06a3a" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={30} x2={490} y1={40 + i * 34 * (1 - doorUp)} y2={40 + i * 34 * (1 - doorUp)} stroke="#b04a2a" strokeWidth={3} />)}
      <rect x={200} y={6} width={120} height={28} rx={6} fill="#2a2e38" />
      <text x={260} y={27} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={20} fill="#fff">UNIT 42</text>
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
              { text: '$150 A MONTH', color: '#ffffff' },
              { text: 'TO STORE $1,000 OF STUFF', color: RED },
            ]}
            subtitle="the storage unit"
            y={110}
            size={58}
            warm
          />
        </div>

        <Kicker text="TEMPORARY" color={TEAL} y={200} at={SETUP} until={F(20.25)} />
        <Kicker text="THREE YEARS" color={TEAL} y={200} at={REVEAL} until={F(40.5)} />
        <Kicker text="THE FINE PRINT" color={GOLD} y={200} at={PRINT} until={F(56.3)} />

        {/* hook: monthly bill vs value inside */}
        {hookOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 170, width: 740, top: 460, opacity: hookOp }}>
            <div style={{ borderRadius: 26, background: '#f2efe8', padding: '30px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 26, color: '#6a6458' }}>STORAGE · UNIT 42</div>
              {row('monthly rent', '$150', '#c0303a')}
              {row('stuff inside, to replace', '~$1,000', '#1a1d24', Math.max(0.3, hk(THOUSAND)))}
            </div>
          </div>
        ) : null}

        {/* what + cost: the unit, month counter */}
        {whatOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 430, opacity: whatOp, textAlign: 'center' }}>
            {unit(0.15 + 0.85 * r(BOXES))}
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 90, color: RED, marginTop: 24, opacity: r(YEARS) }}>month {Math.max(1, months)}</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: MUTED, opacity: r(NOTOPEN) }}>opened or not, the bill comes</div>
          </div>
        ) : null}

        {/* quiz */}
        {quizOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: quizOp, textAlign: 'center' }}>
            <div style={{ padding: '30px 26px', borderRadius: 22, background: '#1d232b', border: `5px solid ${GOLD}` }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 56, color: '#e6e9ee' }}>$150 × 36 months</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 46, color: MUTED }}>for $1,000 of stuff</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 72, color: GOLD }}>real cost: $?</div>
            </div>
          </div>
        ) : null}

        {/* reveal + alt */}
        {revOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 120, width: 840, top: 430, opacity: revOp, textAlign: 'center' }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 150, color: RED, lineHeight: 1 }}>${total.toLocaleString('en-US')}</div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 50, height: 260, marginTop: 70 }}>
              <div style={{ width: 180 }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: TEAL }}>$1,000</div>
                <div style={{ height: 40, background: TEAL, borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>the stuff</div>
              </div>
              <div style={{ width: 180, opacity: r(FIVE) }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, color: RED }}>5.4×</div>
                <div style={{ height: 216 * r(FIVE) + 2, background: RED, borderRadius: '8px 8px 0 0' }} />
                <div style={{ fontFamily: FONT_MONO, fontWeight: 700, fontSize: 24, color: MUTED, marginTop: 8 }}>the rent</div>
              </div>
            </div>
            <div style={{ marginTop: 40, opacity: r(ALT) }}>
              {chip('sell · donate · rebuy if needed', TEAL, 1, 44)}
              {chip('still thousands ahead', TEAL, r(AHEAD), 44)}
            </div>
          </div>
        ) : null}

        {/* fine print */}
        {printOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 480, opacity: printOp }}>
            {chip('cheap intro rate, then it rises', RED, Math.max(0.3, r(INTRO)), 42)}
            {chip('short move or deployment? fair', TEAL, r(SENSE), 42)}
          </div>
        ) : null}

        {/* action */}
        {actOp > 0.01 ? (
          <div style={{ position: 'absolute', left: 140, width: 800, top: 500, opacity: actOp, textAlign: 'center' }}>
            {chip('this weekend: open the unit', GOLD, 1, 46)}
            {chip('price what is inside', TEAL, r(PRICE), 48)}
          </div>
        ) : null}
      </AbsoluteFill>

      <Sequence from={PAUSE_FROM} durationInFrames={PAUSE_DUR}>
        <PauseCard title="PAUSE" subtitle="$150 a month for three years. what did $1,000 of stuff really cost you?" durSec={6.5} accent={GOLD} y={1000} />
      </Sequence>

      <Captions lines={VO} y={1450} accent={GOLD} />
      <ProgressBar color={TEAL} />

      <div style={{ position: 'absolute', left: 60, right: 160, bottom: 330, textAlign: 'center', fontFamily: FONT_BODY, fontSize: 24, color: MUTED, opacity: 0.75, whiteSpace: 'nowrap' }}>
        illustrative prices · rates vary · not advice
      </div>
    </AbsoluteFill>
  );
};

export default Short132Storage;
