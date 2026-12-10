import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, staticFile } from 'remotion';

const FPS = 30;
const CREAM = '#FFF6DC';
const NAVY = '#0A1F44';
const GOLD = '#F5B301';
const RED = '#CD2020';
const GREEN = '#1E9E50';
const WHITE = '#FFFFFF';
const GREY = '#6B7280';
const FONT = "'Li Kaium Simanto Unicode'";

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_IN = Easing.bezier(0.7, 0, 0.84, 0);
const SNAPPY = { damping: 14, stiffness: 160, mass: 0.6 };
const SMOOTH = { damping: 20, stiffness: 90, mass: 1 };
const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export const toBn = (s: string | number): string =>
  String(s).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const bnNumber = (n: number): string =>
  toBn(Math.round(n).toLocaleString('en-IN'));

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export interface SpeechBubble {
  speakerId: string;
  speakerName: string;
  text: string;
  startSec: number;
  endSec: number;
}

export type PopupTemplate =
  | 'stagger_cards'
  | 'lower_third'
  | 'flip_clock'
  | 'year_flip'
  | 'notif_pop'
  | 'calendar_fill';

export interface PopupSpec {
  template: PopupTemplate;
  startSec: number;
  endSec: number;
  title?: string;
  subtitle?: string;
  items?: string[];
  flipDigit?: string;
  flipLabel?: string;
  years?: string[];
  yearFooter?: string;
  dotColor?: 'green' | 'red' | 'gold';
  timeText?: string;
  calendarHeader?: string;
  highlightWeekdayCol?: number;
  chipText?: string;
  noEntranceAnim?: boolean;
  noExitAnim?: boolean;
}

export interface EndCtaSpec {
  mainText: string;
  badgeText: string;
  noEntranceAnim?: boolean;
}

// =========================================================
// 1. Transparent Overlay Popups (1080x1350 top-center, content-sized!)
// =========================================================
export const PopupOverlayLayer: React.FC<{
  popups: PopupSpec[];
  currentTime: number;
  frame: number;
}> = ({ popups, currentTime, frame }) => {
  const active = popups.find((p) => currentTime >= p.startSec && currentTime <= p.endSec);
  if (!active) return null;

  const local = Math.max(0, Math.round((currentTime - active.startSec) * FPS));
  const remaining = Math.max(0, Math.round((active.endSec - currentTime) * FPS));
  const exitOp = active.noExitAnim ? 1 : interpolate(remaining, [0, 6], [0, 1], CLAMP);
  const breathe = local > 55 ? 1 + Math.sin(frame / 22) * 0.014 : 1;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 48,
        opacity: exitOp,
      }}
    >
      {active.template === 'stagger_cards' && (
        <StaggerCardsPopup
          items={active.items ?? []}
          local={active.noEntranceAnim ? local + 30 : local}
          breathe={breathe}
        />
      )}
      {active.template === 'lower_third' && (
        <LowerThirdPopup
          title={active.title ?? ''}
          subtitle={active.subtitle ?? ''}
          local={active.noEntranceAnim ? 60 : local}
          breathe={breathe}
        />
      )}
      {active.template === 'flip_clock' && (
        <FlipClockPopup
          digit={active.flipDigit ?? '৪'}
          label={active.flipLabel ?? 'বছর আগে'}
          local={local}
          breathe={breathe}
        />
      )}
      {active.template === 'year_flip' && (
        <YearFlipPopup
          years={active.years ?? ['১ম বছর', '২য় বছর', '৩য় বছর', '৪ বছর']}
          footer={active.yearFooter ?? 'আর আসে নাই'}
          local={local}
        />
      )}
      {active.template === 'notif_pop' && (
        <NotifPopup
          title={active.title ?? ''}
          subtitle={active.subtitle ?? ''}
          dotColor={active.dotColor ?? 'green'}
          timeText={active.timeText ?? 'এখন'}
          local={local}
          breathe={breathe}
        />
      )}
      {active.template === 'calendar_fill' && (
        <CalendarFillPopup
          header={active.calendarHeader ?? 'প্রতি মাস'}
          highlightCol={active.highlightWeekdayCol ?? 6}
          chipText={active.chipText ?? 'রিনা আসতো'}
          local={local}
        />
      )}
    </AbsoluteFill>
  );
};

const StaggerCardsPopup: React.FC<{ items: string[]; local: number; breathe: number }> = ({
  items,
  local,
  breathe,
}) => (
  <div
    style={{
      display: 'inline-flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 18,
      maxWidth: 960,
      transform: `scale(${breathe})`,
    }}
  >
    {items.map((text, i) => {
      const p = clamp01(spring({ frame: local - i * 12, fps: FPS, config: SMOOTH }));
      const y = interpolate(p, [0, 1], [32, 0], CLAMP);
      const sc = interpolate(p, [0, 1], [0.92, 1], CLAMP);
      return (
        <div
          key={i}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            backgroundColor: WHITE,
            border: `4px solid ${NAVY}`,
            borderLeft: `14px solid ${GOLD}`,
            borderRadius: 20,
            padding: '18px 34px',
            fontFamily: FONT,
            fontSize: 42,
            fontWeight: 700,
            color: NAVY,
            whiteSpace: 'nowrap',
            boxShadow: '0 22px 44px -14px rgba(10,31,68,0.36)',
            opacity: p,
            transform: `translateY(${y}px) scale(${sc})`,
          }}
        >
          {text}
        </div>
      );
    })}
  </div>
);

const LowerThirdPopup: React.FC<{
  title: string;
  subtitle: string;
  local: number;
  breathe: number;
}> = ({ title, subtitle, local, breathe }) => {
  const p = clamp01(spring({ frame: local, fps: FPS, config: SMOOTH }));
  const x = interpolate(p, [0, 1], [-180, 0], CLAMP);
  const y = interpolate(p, [0, 1], [16, 0], CLAMP);
  const sc = interpolate(p, [0, 1], [0.94, 1], CLAMP) * breathe;
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: NAVY,
        border: `4px solid ${GOLD}`,
        borderRadius: 24,
        padding: '18px 42px',
        boxShadow: '0 22px 44px -14px rgba(10,31,68,0.42)',
        opacity: p,
        transform: `translateX(${x}px) translateY(${y}px) scale(${sc})`,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 46,
          fontWeight: 700,
          color: CREAM,
          lineHeight: 1.15,
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div
          style={{
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 700,
            color: GOLD,
            marginTop: 4,
            whiteSpace: 'nowrap',
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};

const FlipClockPopup: React.FC<{
  digit: string;
  label: string;
  local: number;
  breathe: number;
}> = ({ digit, label, local, breathe }) => {
  const cardP = clamp01(spring({ frame: local, fps: FPS, config: SNAPPY }));
  const flapScaleY = interpolate(local, [10, 26], [1, 0], {
    easing: EASE_OUT,
    ...CLAMP,
  });
  const labelP = clamp01(spring({ frame: local - 4, fps: FPS, config: SMOOTH }));
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 24,
        backgroundColor: NAVY,
        border: `4px solid ${GOLD}`,
        borderRadius: 28,
        padding: '16px 36px 16px 22px',
        boxShadow: '0 26px 52px -16px rgba(10,31,68,0.45)',
        opacity: cardP,
        transform: `translateY(${interpolate(cardP, [0, 1], [28, 0], CLAMP)}px) scale(${interpolate(cardP, [0, 1], [0.86, 1], CLAMP) * breathe})`,
      }}
    >
      <div
        style={{
          width: 112,
          height: 116,
          backgroundColor: WHITE,
          borderRadius: 18,
          border: `4px solid ${GOLD}`,
          overflow: 'hidden',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: '50%',
            width: '100%',
            height: 3,
            backgroundColor: NAVY,
            opacity: 0.22,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT,
            fontSize: 82,
            fontWeight: 700,
            color: RED,
            lineHeight: 1,
          }}
        >
          {digit}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '50%',
            backgroundColor: CREAM,
            overflow: 'hidden',
            transform: `scaleY(${flapScaleY})`,
            transformOrigin: 'bottom center',
            borderBottom: `2px solid ${NAVY}`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: 116,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT,
              fontSize: 82,
              fontWeight: 700,
              color: NAVY,
              lineHeight: 1,
            }}
          >
            {digit}
          </div>
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 48,
          fontWeight: 700,
          color: CREAM,
          whiteSpace: 'nowrap',
          opacity: labelP,
          transform: `translateY(${interpolate(labelP, [0, 1], [16, 0], CLAMP)}px)`,
        }}
      >
        {label}
      </div>
    </div>
  );
};

const YearFlipPopup: React.FC<{ years: string[]; footer: string; local: number }> = ({
  years,
  footer,
  local,
}) => {
  const segLen = 18;
  const maxIdx = Math.max(0, years.length - 1);
  const idx = Math.min(maxIdx, Math.floor(local / segLen));
  const segLocal = local - idx * segLen;
  const entryP = clamp01(spring({ frame: local, fps: FPS, config: SNAPPY }));
  const yearP = clamp01(spring({ frame: segLocal, fps: FPS, config: SNAPPY }));
  const flapScaleY =
    idx === 0
      ? 1
      : interpolate(segLocal, [0, 12], [1, 0], {
          easing: EASE_OUT,
          ...CLAMP,
        });
  const flapOp = idx === 0 ? 0 : interpolate(segLocal, [0, 12], [1, 0], CLAMP);
  const rulerX = interpolate(local, [0, 115], [0, -110], CLAMP);

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity: entryP,
        transform: `translateY(${interpolate(entryP, [0, 1], [24, 0], CLAMP)}px) scale(${interpolate(entryP, [0, 1], [0.88, 1], CLAMP)})`,
      }}
    >
      <div
        style={{
          width: 420,
          height: 18,
          backgroundColor: GOLD,
          borderRadius: '10px 10px 0 0',
          border: `4px solid ${NAVY}`,
          borderBottom: 'none',
        }}
      />
      <div
        style={{
          position: 'relative',
          width: 420,
          height: 124,
          backgroundColor: WHITE,
          border: `4px solid ${NAVY}`,
          borderRadius: '0 0 22px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 24px 48px -14px rgba(10,31,68,0.38)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 66,
            fontWeight: 700,
            color: idx === maxIdx ? RED : NAVY,
            lineHeight: 1,
            opacity: yearP,
            transform: `scale(${interpolate(yearP, [0, 1], [0.9, 1], CLAMP)})`,
            whiteSpace: 'nowrap',
          }}
        >
          {years[idx]}
        </div>
        {idx > 0 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: CREAM,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scaleY(${flapScaleY})`,
              transformOrigin: 'top center',
              opacity: flapOp,
            }}
          >
            <div
              style={{
                fontFamily: FONT,
                fontSize: 66,
                fontWeight: 700,
                color: NAVY,
                opacity: 0.5,
                whiteSpace: 'nowrap',
              }}
            >
              {years[idx - 1]}
            </div>
          </div>
        )}
      </div>
      <div
        style={{
          width: 420,
          height: 22,
          marginTop: 8,
          overflow: 'hidden',
          borderBottom: `3px solid ${NAVY}`,
          backgroundColor: CREAM,
          borderRadius: 6,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: rulerX,
            top: 0,
            display: 'flex',
          }}
        >
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 3,
                height: i % 4 === 0 ? 18 : 10,
                backgroundColor: NAVY,
                marginRight: 18,
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>
      <div
        style={{
          marginTop: 8,
          backgroundColor: NAVY,
          color: idx === maxIdx ? GOLD : CREAM,
          fontFamily: FONT,
          fontSize: 28,
          fontWeight: 700,
          padding: '6px 26px',
          borderRadius: 999,
          whiteSpace: 'nowrap',
        }}
      >
        {footer}
      </div>
    </div>
  );
};

const NotifPopup: React.FC<{
  title: string;
  subtitle: string;
  dotColor: 'green' | 'red' | 'gold';
  timeText: string;
  local: number;
  breathe: number;
}> = ({ title, subtitle, dotColor, timeText, local, breathe }) => {
  const p = clamp01(spring({ frame: local, fps: FPS, config: SNAPPY }));
  const y = interpolate(p, [0, 1], [-44, 0], CLAMP);
  const sc = interpolate(p, [0, 1], [0.9, 1], CLAMP) * breathe;
  const dotHex = dotColor === 'green' ? GREEN : dotColor === 'red' ? RED : GOLD;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 16,
        backgroundColor: WHITE,
        border: `4px solid ${NAVY}`,
        borderRadius: 22,
        padding: '14px 24px',
        maxWidth: 960,
        boxShadow: '0 26px 52px -16px rgba(10,31,68,0.42)',
        opacity: p,
        transform: `translateY(${y}px) scale(${sc})`,
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          backgroundColor: dotHex,
          border: `3px solid ${NAVY}`,
          flexShrink: 0,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 32,
            fontWeight: 700,
            color: NAVY,
            lineHeight: 1.18,
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 22,
            fontWeight: 400,
            color: GREY,
            marginTop: 4,
            whiteSpace: 'nowrap',
          }}
        >
          {subtitle}
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 24,
          fontWeight: 700,
          color: RED,
          backgroundColor: CREAM,
          border: `2px solid ${GOLD}`,
          borderRadius: 999,
          padding: '6px 16px',
          whiteSpace: 'nowrap',
        }}
      >
        {timeText}
      </div>
    </div>
  );
};

const WEEKDAYS_BN = ['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র'];

const CalendarFillPopup: React.FC<{
  header: string;
  highlightCol: number;
  chipText: string;
  local: number;
}> = ({ header, highlightCol, chipText, local }) => {
  const cardP = clamp01(spring({ frame: local, fps: FPS, config: SNAPPY }));
  const chipP = clamp01(spring({ frame: local - 36, fps: FPS, config: SNAPPY }));

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: WHITE,
        border: `4px solid ${NAVY}`,
        borderRadius: 24,
        padding: '12px 18px 14px',
        boxShadow: '0 24px 48px -14px rgba(10,31,68,0.4)',
        opacity: cardP,
        transform: `translateY(${interpolate(cardP, [0, 1], [24, 0], CLAMP)}px) scale(${interpolate(cardP, [0, 1], [0.88, 1], CLAMP)})`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 34,
            fontWeight: 700,
            color: NAVY,
            whiteSpace: 'nowrap',
          }}
        >
          {header}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 24,
            fontWeight: 700,
            color: NAVY,
            backgroundColor: GOLD,
            padding: '4px 18px',
            borderRadius: 999,
            opacity: chipP,
            transform: `translateY(${interpolate(chipP, [0, 1], [-14, 0], CLAMP)}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          {chipText}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
        {WEEKDAYS_BN.map((d, ci) => (
          <div
            key={d}
            style={{
              width: 54,
              textAlign: 'center',
              fontFamily: FONT,
              fontSize: 22,
              fontWeight: 700,
              color: ci === highlightCol ? RED : GREY,
            }}
          >
            {d}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        {[0, 1, 2, 3].map((row) => (
          <div key={row} style={{ display: 'flex', gap: 6 }}>
            {[0, 1, 2, 3, 4, 5, 6].map((col) => {
              const day = row * 7 + col + 1;
              const isTarget = col === highlightCol;
              const p = clamp01(
                spring({ frame: local - (row + col) * 2 - 4, fps: FPS, config: SNAPPY })
              );
              return (
                <div
                  key={col}
                  style={{
                    width: 54,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: isTarget ? RED : CREAM,
                    border: `2px solid ${isTarget ? RED : NAVY}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT,
                    fontSize: 24,
                    fontWeight: 700,
                    color: isTarget ? WHITE : NAVY,
                    opacity: p,
                    transform: `scale(${interpolate(p, [0, 1], [0.65, 1], CLAMP)})`,
                  }}
                >
                  {toBn(day)}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

// =========================================================
// 2. Camera-Projected Speech Bubble Layer (720x900 SVG)
// =========================================================
function wrapBanglaLines(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export const SpeechBubbleLayer: React.FC<{
  bubble: SpeechBubble | null;
  speakerScreenX: number;
  speakerHeadScreenY: number;
  hasActivePopup: boolean;
  currentTime: number;
}> = ({ bubble, speakerScreenX, speakerHeadScreenY, hasActivePopup, currentTime }) => {
  if (!bubble) return null;
  const localFrame = Math.max(0, Math.round((currentTime - bubble.startSec) * FPS));
  const remFrame = Math.max(0, Math.round((bubble.endSec - currentTime) * FPS));
  const popP = clamp01(spring({ frame: localFrame, fps: FPS, config: SNAPPY }));
  const exitOp = interpolate(remFrame, [0, 4], [0, 1], CLAMP);

  const lines = wrapBanglaLines(bubble.text, 24);
  const maxLineLen = Math.max(...lines.map((l) => l.length), 8);
  const fontSize = 23;
  const lineH = 31;
  const padX = 24;
  const padY = 16;
  const boxW = Math.min(590, Math.max(200, maxLineLen * 13.5 + padX * 2));
  const boxH = lines.length * lineH + padY * 2 + 18;

  const minTopY = hasActivePopup ? 210 : 48;
  const rawTopY = speakerHeadScreenY - boxH - 34;
  const boxTopY = Math.max(minTopY, Math.min(480, rawTopY));
  const boxLeftX = Math.max(26, Math.min(720 - 26 - boxW, speakerScreenX - boxW / 2));

  const tailTipX = Math.max(boxLeftX + 26, Math.min(boxLeftX + boxW - 26, speakerScreenX));
  const tailBaseY = boxTopY + boxH;
  const tailTipY = Math.min(tailBaseY + 26, speakerHeadScreenY - 12);

  const scaleVal = interpolate(popP, [0, 1], [0.82, 1], CLAMP);
  const cx = boxLeftX + boxW / 2;
  const cy = boxTopY + boxH / 2;

  return (
    <g
      opacity={popP * exitOp}
      transform={`translate(${cx}, ${cy}) scale(${scaleVal}) translate(${-cx}, ${-cy})`}
    >
      <rect
        x={boxLeftX + 4}
        y={boxTopY + 6}
        width={boxW}
        height={boxH}
        rx={18}
        fill="#0A1F44"
        opacity={0.24}
      />
      <rect
        x={boxLeftX}
        y={boxTopY}
        width={boxW}
        height={boxH}
        rx={18}
        fill={WHITE}
        stroke={NAVY}
        strokeWidth={3.5}
      />
      <polygon
        points={`${tailTipX - 13},${tailBaseY - 2} ${tailTipX + 13},${tailBaseY - 2} ${tailTipX},${tailTipY}`}
        fill={WHITE}
        stroke={NAVY}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <line x1={tailTipX - 12} y1={tailBaseY} x2={tailTipX + 12} y2={tailBaseY} stroke={WHITE} strokeWidth={5} />
      {/* Speaker name pill */}
      <rect
        x={boxLeftX + 16}
        y={boxTopY - 14}
        width={Math.max(82, bubble.speakerName.length * 14 + 26)}
        height={26}
        rx={13}
        fill={NAVY}
        stroke={GOLD}
        strokeWidth={2}
      />
      <text
        x={boxLeftX + 16 + Math.max(82, bubble.speakerName.length * 14 + 26) / 2}
        y={boxTopY + 4}
        textAnchor="middle"
        fill={CREAM}
        fontSize={16}
        fontWeight={700}
        fontFamily={FONT}
      >
        {bubble.speakerName}
      </text>
      {lines.map((line, i) => (
        <text
          key={i}
          x={boxLeftX + boxW / 2}
          y={boxTopY + padY + 26 + i * lineH}
          textAnchor="middle"
          fill={NAVY}
          fontSize={fontSize}
          fontWeight={700}
          fontFamily={FONT}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

// =========================================================
// 3. End CTA Card (Centered at 360, 450 in 720x900)
// =========================================================
export const EndCtaCard: React.FC<{
  cta: EndCtaSpec;
  shotLocalFrame: number;
  frame: number;
}> = ({ cta, shotLocalFrame, frame }) => {
  const p = cta.noEntranceAnim
    ? 1
    : clamp01(spring({ frame: shotLocalFrame, fps: FPS, config: SMOOTH }));
  const breathe = 1 + Math.sin(frame / 22) * 0.015;
  const sc = interpolate(p, [0, 1], [0.85, 1], CLAMP) * breathe;
  const ty = interpolate(p, [0, 1], [32, 0], CLAMP);

  const lines = wrapBanglaLines(cta.mainText, 20);
  const cardW = 540;
  const cardH = 196;
  const leftX = 360 - cardW / 2;
  const topY = 280 - cardH / 2;

  return (
    <g
      opacity={p}
      transform={`translate(360, ${280 + ty}) scale(${sc}) translate(-360, -280)`}
    >
      <rect x={leftX + 6} y={topY + 10} width={cardW} height={cardH} rx={26} fill="#000000" opacity={0.35} />
      <rect
        x={leftX}
        y={topY}
        width={cardW}
        height={cardH}
        rx={26}
        fill={NAVY}
        stroke={GOLD}
        strokeWidth={4.5}
      />
      {/* Top badge */}
      <rect x={360 - 110} y={topY - 20} width={220} height={38} rx={19} fill={GOLD} stroke={NAVY} strokeWidth={3} />
      <text
        x={360}
        y={topY + 5}
        textAnchor="middle"
        fill={NAVY}
        fontSize={22}
        fontWeight={700}
        fontFamily={FONT}
      >
        {cta.badgeText}
      </text>
      {lines.map((line, idx) => (
        <text
          key={idx}
          x={360}
          y={topY + 86 + idx * 42}
          textAnchor="middle"
          fill={CREAM}
          fontSize={31}
          fontWeight={700}
          fontFamily={FONT}
        >
          {line}
        </text>
      ))}
      <text
        x={360}
        y={topY + cardH - 22}
        textAnchor="middle"
        fill={GOLD}
        fontSize={20}
        fontWeight={700}
        fontFamily={FONT}
      >
        SFA · মেয়ের হক (পর্ব ১)
      </text>
    </g>
  );
};

// =========================================================
// 4. Dual PNG Watermarks for Native 4:5 (720x900)
// =========================================================
export const DualWatermarkLayer: React.FC<{
  frame: number;
  totalFrames: number;
}> = ({ frame, totalFrames }) => {
  const progress = totalFrames > 0 ? frame / totalFrames : 0;
  const wave = 0.5 - 0.5 * Math.cos(progress * Math.PI * 2);
  const floatX = 22 + wave * (392 - 22);

  return (
    <g pointerEvents="none">
      <image
        href={staticFile('watermark-sfa-only.png')}
        x={floatX}
        y={834}
        width={140}
        height={52}
        opacity={0.25}
      />
      <image
        href={staticFile('watermark-sfa.png')}
        x={562}
        y={834}
        width={140}
        height={52}
        opacity={0.62}
      />
    </g>
  );
};
