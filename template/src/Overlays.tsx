import React from 'react';
import { interpolate, spring } from 'remotion';
import { CHAR_SVG_DATA } from './charSvgData';
import { ShotChar } from './Characters';

export interface SpeechBubbleData {
  speakerId: string;
  text: string;
  startSec: number;
  endSec: number;
}

export interface PopupData {
  title: string;
  subtitle?: string;
  startSec: number;
  endSec: number;
  position?: 'top-left' | 'top-right' | 'top-center';
}

export interface CtaCardData {
  text: string;
}

function wrapBanglaLines(text: string, maxCharsPerLine = 22): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxCharsPerLine && cur.length > 0) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export const SpeechBubbleLayer: React.FC<{
  bubble: SpeechBubbleData;
  chars: ShotChar[];
  currentSec: number;
  fps: number;
  zoom: number;
  focusX: number;
  focusY: number;
  shotProgress: number;
}> = ({ bubble, chars, currentSec, fps, zoom, focusX, focusY, shotProgress }) => {
  if (currentSec < bubble.startSec || currentSec > bubble.endSec) return null;

  const speaker = chars.find((c) => c.id === bubble.speakerId);
  if (!speaker) return null;

  const meta = CHAR_SVG_DATA[speaker.charId] || CHAR_SVG_DATA.shihab22;
  const scale = speaker.scale ?? 0.72;
  const sitDropY = speaker.basePose === 'sit_floor' ? 66 : speaker.basePose === 'kneel' ? 42 : 0;
  const curX =
    speaker.fromX !== undefined
      ? speaker.fromX + (speaker.x - speaker.fromX) * Math.min(1, Math.max(0, shotProgress))
      : speaker.x;

  // World Y of speaker's hair/head top
  const headTopWorldY = speaker.y - (meta.feetY - sitDropY - meta.headTopY) * scale;
  // Map world coordinates through camera zoom/focus to screen SVG 720x900
  const speakerScreenX = 360 + (curX - focusX) * zoom;
  const headTopScreenY = 450 + (headTopWorldY - focusY) * zoom;

  const lines = wrapBanglaLines(bubble.text, 20);
  const lineH = 30;
  const padX = 24;
  const padY = 18;
  const longest = Math.max(...lines.map((l) => l.length));
  const bubbleW = Math.min(540, Math.max(190, longest * 14.2 + padX * 2));
  const bubbleH = lines.length * lineH + padY * 2;

  // Anchor directly above active speaker's head (~14-36px gap above hair, never floating way up)
  const bx = Math.max(24, Math.min(720 - bubbleW - 24, speakerScreenX - bubbleW / 2));
  const by = Math.max(46, Math.min(520, headTopScreenY - bubbleH - 26));
  const tailX = Math.max(bx + 28, Math.min(bx + bubbleW - 28, speakerScreenX));

  const localFrame = Math.max(0, Math.round((currentSec - bubble.startSec) * fps));
  const popScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.7 },
  });
  const fadeOut = interpolate(
    currentSec,
    [Math.max(bubble.startSec, bubble.endSec - 0.16), bubble.endSec],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <g
      opacity={fadeOut}
      transform={`translate(${tailX}, ${by + bubbleH}) scale(${0.85 + popScale * 0.15}) translate(${-tailX}, ${-(by + bubbleH)})`}
    >
      {/* Subtle drop shadow */}
      <rect
        x={bx + 3}
        y={by + 4}
        width={bubbleW}
        height={bubbleH}
        rx="20"
        fill="#2A1C12"
        opacity="0.22"
      />
      {/* Warm cream parchment bubble */}
      <rect
        x={bx}
        y={by}
        width={bubbleW}
        height={bubbleH}
        rx="20"
        fill="#FAF4E6"
        stroke="#3A261B"
        strokeWidth="3.2"
      />
      {/* Pointer tail aimed at active speaker */}
      <polygon
        points={`${tailX - 11},${by + bubbleH - 1} ${tailX + 11},${by + bubbleH - 1} ${tailX},${by + bubbleH + 17}`}
        fill="#FAF4E6"
        stroke="#3A261B"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <line
        x1={tailX - 9}
        y1={by + bubbleH - 1}
        x2={tailX + 9}
        y2={by + bubbleH - 1}
        stroke="#FAF4E6"
        strokeWidth="4.5"
      />
      {/* Bangla Dialogue Text */}
      {lines.map((line, i) => (
        <text
          key={i}
          x={bx + bubbleW / 2}
          y={by + padY + 22 + i * lineH}
          textAnchor="middle"
          fill="#2D1E14"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          fontSize="23"
          fontWeight="700"
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export const PopupCardLayer: React.FC<{
  popup: PopupData;
  currentSec: number;
  fps: number;
}> = ({ popup, currentSec, fps }) => {
  if (currentSec < popup.startSec || currentSec > popup.endSec) return null;

  const localFrame = Math.max(0, Math.round((currentSec - popup.startSec) * fps));
  const sp = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });
  const fadeOut = interpolate(
    currentSec,
    [Math.max(popup.startSec, popup.endSec - 0.18), popup.endSec],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const w = Math.min(480, Math.max(250, (popup.title || popup.text || '').length * 16 + 56));
  const h = popup.subtitle ? 92 : 66;
  const x =
    popup.position === 'top-left'
      ? 36
      : popup.position === 'top-right'
      ? 720 - w - 36
      : (720 - w) / 2;
  const y = 46;

  return (
    <g
      opacity={fadeOut}
      transform={`translate(${x + w / 2}, ${y + h / 2}) scale(${0.86 + sp * 0.14}) translate(${-(x + w / 2)}, ${-(y + h / 2)})`}
    >
      <rect x={x + 4} y={y + 5} width={w} height={h} rx="16" fill="#23160E" opacity="0.28" />
      <rect x={x} y={y} width={w} height={h} rx="16" fill="#3A261B" stroke="#E5BE6C" strokeWidth="3" />
      <text
        x={x + w / 2}
        y={y + (popup.subtitle ? 38 : 42)}
        textAnchor="middle"
        fill="#FAF3E3"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        fontSize="26"
        fontWeight="700"
      >
        {popup.title}
      </text>
      {popup.subtitle && (
        <text
          x={x + w / 2}
          y={y + 71}
          textAnchor="middle"
          fill="#E8C272"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          fontSize="19"
          fontWeight="600"
        >
          {popup.subtitle}
        </text>
      )}
    </g>
  );
};

export const EndCtaCard: React.FC<{
  cta: CtaCardData;
  localFrame: number;
  fps: number;
}> = ({ cta, localFrame, fps }) => {
  const sp = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const lines = wrapBanglaLines(cta.text, 24);
  const pulse = 1 + Math.sin(localFrame * 0.16) * 0.03;

  return (
    <g opacity={Math.min(1, localFrame / 12)}>
      <g transform={`translate(360, 440) scale(${0.92 + sp * 0.08}) translate(-360, -440)`}>
        {/* Main Editorial Card */}
        <rect x="62" y="210" width="596" height="450" rx="28" fill="#2C1D14" stroke="#E5BE6C" strokeWidth="3.5" />
        {/* Top Tag Pill */}
        <rect x="210" y="184" width="300" height="52" rx="26" fill="#D9A74A" stroke="#2C1D14" strokeWidth="3" />
        <text
          x="360"
          y="219"
          textAnchor="middle"
          fill="#24160E"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          fontSize="24"
          fontWeight="700"
        >
          চলবে... (পর্ব ২ আসছে)
        </text>

        {/* Exact User CTA Text */}
        {lines.map((line, idx) => (
          <text
            key={idx}
            x="360"
            y={306 + idx * 46}
            textAnchor="middle"
            fill="#FAF3E3"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
            fontSize="28"
            fontWeight="700"
          >
            {line}
          </text>
        ))}

        {/* Action Badges */}
        <g transform={`translate(360, 585) scale(${pulse}) translate(-360, -585)`}>
          <rect x="112" y="556" width="230" height="58" rx="29" fill="#1877F2" stroke="#FAF3E3" strokeWidth="2.5" />
          <text
            x="227"
            y="594"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
            fontSize="23"
            fontWeight="700"
          >
            পেজ ফলো করুন
          </text>

          <rect x="378" y="556" width="230" height="58" rx="29" fill="#B5593C" stroke="#FAF3E3" strokeWidth="2.5" />
          <text
            x="493"
            y="594"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Li Kaium Simanto Unicode', sans-serif"
            fontSize="23"
            fontWeight="700"
          >
            কমেন্টে লিখুন
          </text>
        </g>
      </g>
    </g>
  );
};
