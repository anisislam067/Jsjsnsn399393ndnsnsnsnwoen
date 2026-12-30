import React from 'react';
import { interpolate } from 'remotion';
import { STAGE_W, STAGE_H, type SpeechBubbleSpec, type PopupSpec } from './fullData';

const FONT = "'Li Kaium Simanto Unicode'";

export const DriftingWatermarkLayer: React.FC<{ frame: number; totalFrames: number }> = ({
  frame,
  totalFrames,
}) => {
  const k = STAGE_W / 720;
  const startX = 18 * k;
  const startY = 28 * k;
  const endX = STAGE_W - 118 * k;
  const endY = STAGE_H - 18 * k;
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, totalFrames - 1)));
  const curX = startX + (endX - startX) * progress;
  const curY = startY + (endY - startY) * progress;

  return (
    <g pointerEvents="none" opacity={0.08}>
      <text
        x={curX.toFixed(1)}
        y={curY.toFixed(1)}
        fontSize={15 * k}
        fontWeight="700"
        letterSpacing={0.5 * k}
        fontFamily="'Segoe UI', 'Inter', 'Helvetica Neue', Arial, sans-serif"
        fill="#F5E8CE"
        stroke="#2A1F17"
        strokeWidth={1.6 * k}
        paintOrder="stroke"
      >
        @sfalovebd
      </text>
    </g>
  );
};

export const StaticWatermarkLayer: React.FC = () => {
  const k = STAGE_W / 720;
  return (
    <g pointerEvents="none" opacity={0.85}>
      <text
        x={(STAGE_W - 18 * k).toFixed(1)}
        y={(STAGE_H - 18 * k).toFixed(1)}
        textAnchor="end"
        fontSize={21 * k}
        fontWeight="700"
        letterSpacing={0.6 * k}
        fontFamily="'Segoe UI', 'Inter', 'Helvetica Neue', Arial, sans-serif"
        fill="#F5E8CE"
        stroke="#2A1F17"
        strokeWidth={2.6 * k}
        paintOrder="stroke"
      >
        @sfalovebd
      </text>
    </g>
  );
};

export const SpeechBubbleLayer: React.FC<{
  bubbles?: SpeechBubbleSpec[];
  absSec: number;
}> = ({ bubbles, absSec }) => {
  if (!bubbles || bubbles.length === 0) return null;
  const active = bubbles.find((b) => absSec >= b.startSec && absSec <= b.endSec);
  if (!active || !active.text.trim()) return null;

  const rawLines = active.text.split('\n').filter((l) => l.trim().length > 0);
  if (absSec < 3.0 && rawLines.length >= 3) return null;
  const lines = rawLines.slice(0, 2);

  const dur = Math.max(0.4, active.endSec - active.startSec);
  const elapsed = absSec - active.startSec;
  const remain = active.endSec - absSec;
  const fadeIn = interpolate(elapsed, [0, Math.min(0.16, dur * 0.25)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(remain, [0, Math.min(0.16, dur * 0.25)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const op = Math.min(fadeIn, fadeOut);

  const longest = Math.max(...lines.map((l) => l.length));
  const boxW = Math.min(540, Math.max(220, longest * 14 + 54));
  const boxH = lines.length === 1 ? 66 : 98;
  const clampedX = Math.max(boxW / 2 + 24, Math.min(STAGE_W - boxW / 2 - 24, active.x));
  const clampedY = Math.max(70, Math.min(560, active.y));
  const tailTipX = active.tailX !== undefined
    ? Math.max(clampedX - boxW / 2 + 28, Math.min(clampedX + boxW / 2 - 28, active.tailX))
    : clampedX;

  return (
    <g opacity={op}>
      <rect
        x={clampedX - boxW / 2}
        y={clampedY - boxH / 2}
        width={boxW}
        height={boxH}
        rx="14"
        fill="#FFFDF6"
        stroke="#3A2418"
        strokeWidth="2.8"
      />
      <polygon
        points={`${tailTipX - 11},${clampedY + boxH / 2 - 1} ${tailTipX + 11},${clampedY + boxH / 2 - 1} ${tailTipX},${clampedY + boxH / 2 + 16}`}
        fill="#FFFDF6"
        stroke="#3A2418"
        strokeWidth="2.5"
      />
      <line
        x1={tailTipX - 9}
        y1={clampedY + boxH / 2 - 1}
        x2={tailTipX + 9}
        y2={clampedY + boxH / 2 - 1}
        stroke="#FFFDF6"
        strokeWidth="4.2"
      />
      {lines.map((line, i) => (
        <text
          key={i}
          x={clampedX}
          y={lines.length === 1 ? clampedY + 9 : clampedY - 7 + i * 31}
          textAnchor="middle"
          fill="#2B1F16"
          fontSize="24"
          fontWeight="700"
          fontFamily={FONT}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export const PopupCardLayer: React.FC<{ popups?: PopupSpec[]; currentSec: number }> = ({
  popups,
  currentSec,
}) => {
  if (!popups || popups.length === 0) return null;
  const active = popups.find((p) => currentSec >= p.startSec && currentSec <= p.endSec);
  if (!active) return null;

  const elapsed = currentSec - active.startSec;
  const remain = active.endSec - currentSec;
  const op = Math.min(
    interpolate(elapsed, [0, 0.14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
    interpolate(remain, [0, 0.16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  // v8.0 Spring Overshoot Bounce: 0.72 -> 1.07 -> 1.00 over 0.28s
  const popScale = interpolate(elapsed, [0, 0.16, 0.28], [0.72, 1.07, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const posCoords: Record<string, [number, number]> = {
    'top-left': [175, 68],
    'top-center': [STAGE_W / 2, 68],
    'top-right': [STAGE_W - 175, 68],
    'upper-left': [175, 132],
    'upper-right': [STAGE_W - 175, 132],
    'mid-left': [165, 250],
    'mid-right': [STAGE_W - 165, 250],
  };
  const [px, py] = posCoords[active.pos || 'upper-right'] || [STAGE_W - 175, 132];
  const valueText = (active as any).text ?? String((active as any).value ?? '');
  const labelText = (active as any).subtext ?? (active as any).label ?? '';
  const maxChars = Math.max(valueText.length, labelText.length);
  const boxW = Math.max(195, Math.min(340, maxChars * 16 + 86));

  const renderByKind = () => {
    if (active.kind === 'time') {
      const handDeg = interpolate(elapsed, [0, 0.55], [-90, 60], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return (
        <g>
          <rect x={-boxW / 2} y="-38" width={boxW} height="76" rx="38" fill="#1C2A46" stroke="#E8B959" strokeWidth="3.5" />
          <circle cx={-boxW / 2 + 38} cy="0" r="22" fill="#FFFDF6" stroke="#E8B959" strokeWidth="2.5" />
          <line x1={-boxW / 2 + 38} y1="0" x2={-boxW / 2 + 38} y2="-13" stroke="#1C2A46" strokeWidth="2.6" strokeLinecap="round" />
          <line
            x1={-boxW / 2 + 38}
            y1="0"
            x2={-boxW / 2 + 38 + Math.cos((handDeg * Math.PI) / 180) * 14}
            y2={Math.sin((handDeg * Math.PI) / 180) * 14}
            stroke="#C9312B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <text x="16" y="-6" textAnchor="middle" fill="#F2D89B" fontSize="18" fontWeight="700" fontFamily={FONT}>
            {labelText || 'সময়'}
          </text>
          <text x="16" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="700" fontFamily={FONT}>
            {valueText}
          </text>
        </g>
      );
    }
    if (active.kind === 'calendar') {
      const dashOffset = interpolate(elapsed, [0.22, 0.58], [160, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return (
        <g>
          <rect x={-boxW / 2} y="-48" width={boxW} height="96" rx="14" fill="#FFFCF4" stroke="#3A2418" strokeWidth="3" />
          <path d={`M ${-boxW / 2} -34 Q ${-boxW / 2} -48 ${-boxW / 2 + 14} -48 L ${boxW / 2 - 14} -48 Q ${boxW / 2} -48 ${boxW / 2} -34 L ${boxW / 2} -18 L ${-boxW / 2} -18 Z`} fill="#C9312B" />
          <circle cx={-boxW / 2 + 34} cy="-48" r="5" fill="#D4DCE2" stroke="#3A2418" strokeWidth="1.8" />
          <circle cx={boxW / 2 - 34} cy="-48" r="5" fill="#D4DCE2" stroke="#3A2418" strokeWidth="1.8" />
          <text x="0" y="-26" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily={FONT}>
            {labelText || 'সময়কাল'}
          </text>
          <ellipse cx="0" cy="15" rx={boxW * 0.34} ry="22" fill="none" stroke="#C9312B" strokeWidth="3" strokeDasharray="160" strokeDashoffset={dashOffset} />
          <text x="0" y="24" textAnchor="middle" fill="#2B1F16" fontSize="28" fontWeight="700" fontFamily={FONT}>
            {valueText}
          </text>
        </g>
      );
    }
    if (active.kind === 'year') {
      return (
        <g>
          <rect x={-boxW / 2 + 4} y="-40" width={boxW} height="86" rx="12" fill="#4B3B2F" stroke="#3A2418" strokeWidth="2.5" />
          <rect x={-boxW / 2} y="-44" width={boxW} height="86" rx="12" fill="#2C221B" stroke="#E8B959" strokeWidth="3.2" />
          <line x1={-boxW / 2} y1="0" x2={boxW / 2} y2="0" stroke="#18120E" strokeWidth="2" />
          <text x="0" y="-12" textAnchor="middle" fill="#E8B959" fontSize="18" fontWeight="700" fontFamily={FONT}>
            {labelText || 'বছর'}
          </text>
          <text x="0" y="26" textAnchor="middle" fill="#FFFDF6" fontSize="28" fontWeight="700" fontFamily={FONT}>
            {valueText}
          </text>
        </g>
      );
    }
    if (active.kind === 'money') {
      return (
        <g>
          <rect x={-boxW / 2} y="-44" width={boxW} height="88" rx="14" fill="#F2FBF5" stroke="#1A7A48" strokeWidth="3.2" />
          <path d={`M ${-boxW / 2} -30 Q ${-boxW / 2} -44 ${-boxW / 2 + 14} -44 L ${-boxW / 2 + 64} -44 L ${-boxW / 2 + 64} 44 L ${-boxW / 2 + 14} 44 Q ${-boxW / 2} 44 ${-boxW / 2} 30 Z`} fill="#1A7A48" />
          <circle cx={-boxW / 2 + 32} cy="0" r="20" fill="#F2C94C" stroke="#8C6214" strokeWidth="2.4" />
          <text x={-boxW / 2 + 32} y="9" textAnchor="middle" fill="#2B1F16" fontSize="26" fontWeight="700" fontFamily={FONT}>
            ৳
          </text>
          <text x="28" y="-10" textAnchor="middle" fill="#2E5942" fontSize="19" fontWeight="700" fontFamily={FONT}>
            {labelText || 'টাকা'}
          </text>
          <text x="28" y="26" textAnchor="middle" fill="#B52A22" fontSize="30" fontWeight="700" fontFamily={FONT}>
            {valueText}
          </text>
        </g>
      );
    }
    if (active.kind === 'compare') {
      return (
        <g>
          <rect x={-boxW / 2} y="-42" width={boxW / 2} height="84" rx="12" fill="#EAF2FA" stroke="#1E4D7B" strokeWidth="3" />
          <rect x="0" y="-42" width={boxW / 2} height="84" rx="12" fill="#FDEEEF" stroke="#C92A2A" strokeWidth="3" />
          <circle cx="0" cy="0" r="20" fill="#E8B959" stroke="#3A2418" strokeWidth="2.4" />
          <text x="0" y="6" textAnchor="middle" fill="#2B1F16" fontSize="16" fontWeight="700" fontFamily={FONT}>
            বনাম
          </text>
          <text x={-boxW / 4 - 6} y="8" textAnchor="middle" fill="#1E4D7B" fontSize="21" fontWeight="700" fontFamily={FONT}>
            {labelText}
          </text>
          <text x={boxW / 4 + 6} y="8" textAnchor="middle" fill="#C92A2A" fontSize="21" fontWeight="700" fontFamily={FONT}>
            {valueText}
          </text>
        </g>
      );
    }
    // kind === 'badge'
    const pulse = 1 + Math.sin(elapsed * 8) * 0.14;
    return (
      <g>
        <rect x={-boxW / 2} y="-38" width={boxW} height="76" rx="38" fill="#FFFDF8" stroke="#C92A2A" strokeWidth="3.2" />
        <g transform={`translate(${-boxW / 2 + 34}, 0) scale(${pulse.toFixed(2)})`}>
          <circle cx="0" cy="0" r="16" fill="#C92A2A" />
          <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily={FONT}>
            !
          </text>
        </g>
        <text x="16" y="-6" textAnchor="middle" fill="#5A3921" fontSize="18" fontWeight="700" fontFamily={FONT}>
          {labelText || 'তথ্য'}
        </text>
        <text x="16" y="23" textAnchor="middle" fill="#C92A2A" fontSize="26" fontWeight="700" fontFamily={FONT}>
          {valueText}
        </text>
      </g>
    );
  };

  return (
    <g opacity={op} transform={`translate(${px}, ${py}) scale(${popScale.toFixed(3)})`}>
      {renderByKind()}
    </g>
  );
};

export const EndCtaCard: React.FC<{
  absSec: number;
  startSec: number;
  ctaLine?: string;
  debateQuestion: string;
}> = ({ absSec, startSec, ctaLine = "পর্ব ২ চাইলে কমেন্টে 'পর্ব ২' লিখুন", debateQuestion }) => {
  if (absSec < startSec) return null;
  const op = interpolate(absSec, [startSec, startSec + 0.3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const qSize = debateQuestion.length > 36 ? 24 : 27;
  const ctaSize = ctaLine.length > 36 ? 24 : 27;
  return (
    <g opacity={op}>
      <rect
        x="40"
        y="668"
        width={STAGE_W - 80}
        height="146"
        rx="18"
        fill="#FFFDF6"
        stroke="#3A2418"
        strokeWidth="3.4"
      />
      <text
        x={STAGE_W / 2}
        y="724"
        textAnchor="middle"
        fill="#B52A22"
        fontSize={qSize}
        fontWeight="700"
        fontFamily={FONT}
      >
        {debateQuestion}
      </text>
      <text
        x={STAGE_W / 2}
        y="778"
        textAnchor="middle"
        fill="#2B1F16"
        fontSize={ctaSize}
        fontWeight="700"
        fontFamily={FONT}
      >
        {ctaLine}
      </text>
    </g>
  );
};

export const SepiaVignetteLayer: React.FC = () => (
  <g pointerEvents="none">
    <defs>
      <radialGradient id="softVig" cx="50%" cy="50%" r="72%">
        <stop offset="68%" stopColor="#1E140E" stopOpacity="0" />
        <stop offset="100%" stopColor="#1A110B" stopOpacity="0.24" />
      </radialGradient>
    </defs>
    <rect width={STAGE_W} height={STAGE_H} fill="url(#softVig)" />
  </g>
);
