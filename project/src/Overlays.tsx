import React from 'react';
import { staticFile } from 'remotion';

export const Watermark: React.FC<{ frame: number; totalFrames: number }> = ({
  frame,
  totalFrames,
}) => {
  const p = frame / Math.max(1, totalFrames - 1);
  const floatX = 40 + p * 522;
  const floatY = 40 + p * 794;
  return (
    <g>
      {/* Static Bottom-Right Watermark (Facebook f icon + SFA) */}
      <image
        href={staticFile('watermark-sfa.png')}
        x={562}
        y={834}
        width={140}
        height={52}
        opacity={0.6}
      />
      {/* Floating Diagonal Watermark (SFA ONLY, merges onto static on last frame) */}
      <image
        href={staticFile('watermark-sfa-only.png')}
        x={floatX}
        y={floatY}
        width={140}
        height={52}
        opacity={0.25}
      />
    </g>
  );
};

export interface BubbleConfig {
  text: string;
  speakerX: number;
  speakerHeadTopY: number;
  maxWidth?: number;
  inTopLane?: boolean;
}

export const SpeechBubble: React.FC<{
  bubble: BubbleConfig;
  shotFrame: number;
}> = ({ bubble, shotFrame }) => {
  const scale = Math.min(1, 0.72 + (shotFrame / 6) * 0.28);
  const lines = bubble.text.split('\n');
  const maxChars = Math.max(...lines.map((l) => l.length));
  const w = Math.min(bubble.maxWidth ?? 430, Math.max(175, maxChars * 14.5 + 44));
  const h = lines.length * 32 + 24;

  // Head-anchored rule: y = speakerHeadTopY - h - 36 (~14px gap above hair), clamped safely
  const rawY = bubble.inTopLane ? 92 : bubble.speakerHeadTopY - h - 36;
  const y = Math.max(24, Math.min(460, rawY));
  const cx = Math.max(w / 2 + 20, Math.min(700 - w / 2, bubble.speakerX));
  const x = cx - w / 2;
  const tailX = Math.max(x + 28, Math.min(x + w - 28, bubble.speakerX));

  return (
    <g transform={`translate(${cx}, ${y + h / 2}) scale(${scale}) translate(${-cx}, ${-(y + h / 2)})`}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={18}
        fill="#FFFBF0"
        stroke="#3A2416"
        strokeWidth="3.2"
      />
      {!bubble.inTopLane && (
        <polygon
          points={`${tailX - 11},${y + h - 1} ${tailX + 11},${y + h - 1} ${tailX},${y + h + 22}`}
          fill="#FFFBF0"
          stroke="#3A2416"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      )}
      {!bubble.inTopLane && (
        <line x1={tailX - 9} y1={y + h - 1} x2={tailX + 9} y2={y + h - 1} stroke="#FFFBF0" strokeWidth="4" />
      )}
      {lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={y + 34 + i * 32}
          textAnchor="middle"
          fill="#2B180D"
          fontSize="22"
          fontWeight="700"
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export interface PopupConfig {
  label: string;
  value: string;
  x?: number;
  y?: number;
  accent?: string;
}

export const PopupCard: React.FC<{
  popup: PopupConfig;
  shotFrame: number;
}> = ({ popup, shotFrame }) => {
  const p = Math.min(1, shotFrame / 8);
  const scale = 0.72 + p * 0.28;
  const cx = popup.x ?? 360;
  const cy = popup.y ?? 155;
  const w = 290;
  const h = 104;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale}) translate(${-cx}, ${-cy})`}>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={16} fill="#FFF9EC" stroke="#3A2416" strokeWidth="3.5" />
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={32} rx={14} fill={popup.accent ?? '#964B38'} />
      <text x={cx} y={cy - h / 2 + 23} textAnchor="middle" fill="#FFF9EC" fontSize="17" fontWeight="700" fontFamily="'Li Kaium Simanto Unicode', sans-serif">
        {popup.label}
      </text>
      <text x={cx} y={cy + 26} textAnchor="middle" fill="#2B180D" fontSize="34" fontWeight="700" fontFamily="'Li Kaium Simanto Unicode', sans-serif">
        {popup.value}
      </text>
    </g>
  );
};

export const IntroCard: React.FC<{ frame: number }> = ({ frame }) => {
  const opacity = Math.min(1, frame / 8);
  return (
    <g opacity={opacity}>
      <rect x="70" y="340" width="580" height="210" rx="22" fill="#261810" stroke="#D9A84E" strokeWidth="3.5" />
      <text
        x="360"
        y="428"
        textAnchor="middle"
        fill="#F4C76B"
        fontSize="26"
        fontWeight="700"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
      >
        জমানো টাকার বাড়ি • পার্ট ২
      </text>
      <text
        x="360"
        y="495"
        textAnchor="middle"
        fill="#FFF8EB"
        fontSize="36"
        fontWeight="700"
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
      >
        পার্ট ১-এর লিংক কমেন্ট বক্সে
      </text>
    </g>
  );
};

export const EndCardBadge: React.FC<{ opacity: number }> = ({ opacity }) => (
  <g opacity={opacity}>
    <rect x="245" y="750" width="230" height="58" rx="14" fill="#2B180D" stroke="#E5B75D" strokeWidth="2.8" />
    <text x="360" y="788" textAnchor="middle" fill="#FFF8EB" fontSize="28" fontWeight="700" fontFamily="'Li Kaium Simanto Unicode', sans-serif">
      সমাপ্ত
    </text>
  </g>
);
