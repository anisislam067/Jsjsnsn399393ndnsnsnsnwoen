import React from 'react';
import { staticFile, interpolate } from 'remotion';

export interface BubbleConfig {
  text: string;
  speakerX: number;
  speakerHeadTopY: number;
  startOffsetFrames?: number;
  yOverride?: number;
}

export interface PopupConfig {
  kind: 'year' | 'money' | 'item' | 'location';
  title: string;
  subtitle?: string;
  x?: number;
  y?: number;
  startOffsetFrames?: number;
}

/**
 * Mandatory Dual PNG Image Watermark Standard (v6.59+ / references/watermark_rules.md)
 * - Static bottom-right: public/watermark-sfa.png (x=562, y=834, 140x52, opacity=0.6)
 * - Floating diagonal: public/watermark-sfa-only.png (x=40+p*522, y=40+p*794, 140x52, opacity=0.25)
 */
export const Watermark: React.FC<{ frame: number; totalFrames: number }> = ({ frame, totalFrames }) => {
  const p = frame / Math.max(1, totalFrames - 1);
  const floatX = 40 + p * 522;
  const floatY = 40 + p * 794;

  return (
    <g id="global-dual-png-watermarks" pointerEvents="none">
      {/* Floating diagonal SFA-only PNG watermark (NO Facebook icon) */}
      <image
        href={staticFile('watermark-sfa-only.png')}
        x={floatX}
        y={floatY}
        width={140}
        height={52}
        opacity={0.25}
      />
      {/* Static bottom-right Facebook-f + SFA PNG watermark */}
      <image
        href={staticFile('watermark-sfa.png')}
        x={562}
        y={834}
        width={140}
        height={52}
        opacity={0.6}
      />
    </g>
  );
};

/**
 * Speaker-Anchored Solid Speech Bubble (v6.63)
 * Anchored directly above speakerHeadTopY (tail ~14px above hair, never floating way up near y=140!)
 */
export const SpeechBubble: React.FC<{
  bubble: BubbleConfig;
  localFrame: number;
}> = ({ bubble, localFrame }) => {
  const f = localFrame - (bubble.startOffsetFrames ?? 0);
  if (f < 0) return null;

  const scale = interpolate(f, [0, 7], [0.72, 1.0], { extrapolateRight: 'clamp' });
  const lines = bubble.text.split('\n');
  const maxChars = Math.max(...lines.map((l) => l.length));
  const w = Math.min(540, Math.max(210, maxChars * 14 + 48));
  const h = lines.length > 1 ? 104 : 68;

  // Head-proximity anchoring formula with safety clamp
  let y = bubble.yOverride ?? Math.round(bubble.speakerHeadTopY - h - 36);
  const minAllowedY = Math.max(24, Math.round(bubble.speakerHeadTopY - h - 42));
  if (bubble.yOverride === undefined) {
    y = Math.max(24, Math.min(y, Math.round(bubble.speakerHeadTopY - h - 28)));
    if (y < minAllowedY) y = minAllowedY;
  }

  const cx = Math.min(720 - w / 2 - 18, Math.max(w / 2 + 18, bubble.speakerX));
  const x = cx - w / 2;
  const tailX = Math.min(x + w - 28, Math.max(x + 28, bubble.speakerX));

  return (
    <g transform={`translate(${tailX}, ${y + h + 18}) scale(${scale.toFixed(3)}) translate(${-tailX}, ${-(y + h + 18)})`}>
      <rect
        x={x + 4}
        y={y + 5}
        width={w}
        height={h}
        rx={20}
        fill="#2b1d14"
        opacity={0.28}
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={20}
        fill="#fdf7ea"
        stroke="#3a261b"
        strokeWidth={3.2}
      />
      <polygon
        points={`${tailX - 11},${y + h - 2} ${tailX + 11},${y + h - 2} ${tailX},${y + h + 20}`}
        fill="#fdf7ea"
        stroke="#3a261b"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      {/* Mask inner seam */}
      <line x1={tailX - 9} y1={y + h - 2} x2={tailX + 9} y2={y + h - 2} stroke="#fdf7ea" strokeWidth={4.5} />
      {lines.map((line, i) => (
        <text
          key={i}
          x={cx}
          y={lines.length === 1 ? y + 43 : y + 39 + i * 36}
          textAnchor="middle"
          fill="#2b1b12"
          fontSize={24}
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          fontWeight={700}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

/**
 * Word-Triggered 100% Solid Opaque Info Popups (YearChip / MoneyCard / ItemCard / LocationBadge)
 */
export const InfoPopup: React.FC<{ popup: PopupConfig; localFrame: number }> = ({ popup, localFrame }) => {
  const f = localFrame - (popup.startOffsetFrames ?? 0);
  if (f < 0) return null;
  const scale = interpolate(f, [0, 8], [0.72, 1.0], { extrapolateRight: 'clamp' });

  const cx = popup.x ?? 360;
  const cy = popup.y ?? 120;
  const w = popup.kind === 'year' ? 230 : 340;
  const h = popup.subtitle ? 92 : 66;
  const bgFill =
    popup.kind === 'money'
      ? '#2f5e41'
      : popup.kind === 'year'
      ? '#8c2d23'
      : popup.kind === 'location'
      ? '#4a3728'
      : '#6e472b';

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale.toFixed(3)}) translate(${-cx}, ${-cy})`}>
      <rect x={cx - w / 2 + 4} y={cy - h / 2 + 5} width={w} height={h} rx={16} fill="#1f140d" opacity={0.35} />
      <rect
        x={cx - w / 2}
        y={cy - h / 2}
        width={w}
        height={h}
        rx={16}
        fill={bgFill}
        stroke="#f2cf78"
        strokeWidth={3.2}
      />
      <text
        x={cx}
        y={popup.subtitle ? cy - 6 : cy + 9}
        textAnchor="middle"
        fill="#fdf7ea"
        fontSize={28}
        fontFamily="'Li Kaium Simanto Unicode', sans-serif"
        fontWeight={700}
      >
        {popup.title}
      </text>
      {popup.subtitle && (
        <text
          x={cx}
          y={cy + 28}
          textAnchor="middle"
          fill="#f7e3b5"
          fontSize={20}
          fontFamily="'Li Kaium Simanto Unicode', sans-serif"
          fontWeight={600}
        >
          {popup.subtitle}
        </text>
      )}
    </g>
  );
};

/**
 * End CTA Card with exact user CTA text
 */
export const EndCtaCard: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  const op = interpolate(localFrame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  const scale = interpolate(localFrame, [0, 14], [0.92, 1.0], { extrapolateRight: 'clamp' });

  return (
    <g opacity={op}>
      <rect width={720} height={900} fill="#241911" />
      <g transform={`translate(360, 440) scale(${scale.toFixed(3)}) translate(-360, -440)`}>
        <rect x={54} y={240} width={612} height={385} rx={26} fill="#38271b" stroke="#ebb84c" strokeWidth={4} />
        <rect x={235} y={214} width={250} height={48} rx={24} fill="#8c2d23" stroke="#ebb84c" strokeWidth={3} />
        <text x={360} y={247} textAnchor="middle" fill="#fdf7ea" fontSize={24} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
          চলবে... (পর্ব ২ আসছে)
        </text>
        <text x={360} y={338} textAnchor="middle" fill="#fdf5e6" fontSize={28} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
          পরের পর্বটা না দেখলে এই গল্প
        </text>
        <text x={360} y={382} textAnchor="middle" fill="#f7d588" fontSize={28} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
          অসম্পূর্ণ থেকে যাবে।
        </text>
        <line x1={140} y1={422} x2={580} y2={422} stroke="#8a6c4c" strokeWidth={2} />
        <text x={360} y={474} textAnchor="middle" fill="#fdf5e6" fontSize={26} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
          পেজটা ফলো করে রাখুন,
        </text>
        <text x={360} y={518} textAnchor="middle" fill="#fdf5e6" fontSize={26} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
          আর কমেন্টে লিখুন,
        </text>
        <text x={360} y={566} textAnchor="middle" fill="#ebb84c" fontSize={30} fontFamily="'Li Kaium Simanto Unicode', sans-serif" fontWeight={700}>
          আপনি হলে কী করতেন?
        </text>
      </g>
    </g>
  );
};
