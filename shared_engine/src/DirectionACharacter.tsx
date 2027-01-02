import React from 'react';
import { interpolate } from 'remotion';
import { CAST_CONFIG } from './castConfig';
import type { CharShotSpec } from './fullData';

const INK = '#3A2418';

function smoothstep(e0: number, e1: number, x: number): number {
  if (e1 <= e0) return x >= e1 ? 1 : 0;
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function darkenHex(hex: string, amount = 0.06): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * (1 - amount)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function earLobeX(faceShape: string): number {
  if (faceShape === 'taperedHeart' || faceShape === 'diamond' || faceShape === 'tallOval' || faceShape === 'angular') {
    return 57;
  }
  if (faceShape === 'roundOval' || faceShape === 'chubbyKid' || faceShape === 'heavyJowl') {
    return 62;
  }
  return 60;
}

interface ArmPose {
  elX: number;
  elY: number;
  wrX: number;
  wrY: number;
}

function solve2BoneIK(
  hx: number,
  hy: number,
  fx: number,
  fy: number,
  L1: number,
  L2: number,
  bendDir: number
): { kx: number; ky: number } {
  const dx = fx - hx;
  const dy = fy - hy;
  const dist = Math.max(1, Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy)));
  const a = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const mx = hx + (a * dx) / dist;
  const my = hy + (a * dy) / dist;
  const rx = (-dy * h) / dist;
  const ry = (dx * h) / dist;
  const c1x = mx + rx;
  const c1y = my + ry;
  const c2x = mx - rx;
  const c2y = my - ry;
  return bendDir >= 0
    ? c1x >= c2x
      ? { kx: c1x, ky: c1y }
      : { kx: c2x, ky: c2y }
    : c1x <= c2x
      ? { kx: c1x, ky: c1y }
      : { kx: c2x, ky: c2y };
}

function computeActionTarget(
  action: string,
  side: 'right' | 'left',
  baseShY: number,
  isFemale: boolean,
  t: number,
  shotProgress: number,
  gaze: string,
  xSeed: number
): ArmPose {
  // Neutral relaxed hanging arms with v9.8 3-5px underarm air-gap
  const neutralR: ArmPose = isFemale
    ? { elX: -25, elY: baseShY + 34, wrX: -23.5, wrY: baseShY + 66 }
    : { elX: -29, elY: baseShY + 36, wrX: -27.5, wrY: baseShY + 68 };
  const neutralL: ArmPose = isFemale
    ? { elX: 25, elY: baseShY + 34, wrX: 23.5, wrY: baseShY + 66 }
    : { elX: 29, elY: baseShY + 36, wrX: 27.5, wrY: baseShY + 68 };

  if (action === 'talk') {
    const g = Math.sin(t * 4.5 + xSeed * 0.01) * 4;
    return side === 'right'
      ? { elX: -36, elY: baseShY + 26 + g * 0.4, wrX: -18, wrY: baseShY + 12 - g }
      : { elX: 36, elY: baseShY + 26 - g * 0.4, wrX: 18, wrY: baseShY + 12 + g };
  }
  if (action === 'point' || action === 'point_angry') {
    if (gaze === 'left') {
      return side === 'right'
        ? { elX: -48, elY: baseShY - 2, wrX: -72, wrY: baseShY - 22 }
        : neutralL;
    }
    return side === 'left'
      ? { elX: 48, elY: baseShY - 2, wrX: 72, wrY: baseShY - 22 }
      : neutralR;
  }
  if (action === 'eat') {
    const cycle = (t * 0.65 + xSeed * 0.0047) % 1;
    const rawLift =
      cycle < 0.34 ? cycle / 0.34 : cycle < 0.58 ? 1 : Math.max(0, 1 - (cycle - 0.58) / 0.42);
    const lift = rawLift * rawLift * (3 - 2 * rawLift);
    if (side === 'right') {
      return {
        elX: -38 - 2 * lift,
        elY: baseShY + 30 - 28 * lift,
        wrX: 2 - 4 * lift,
        wrY: baseShY + 42 - 76 * lift,
      };
    }
    return { elX: 32, elY: baseShY + 32, wrX: 14, wrY: baseShY + 44 };
  }
  if (action === 'push_plate') {
    const p = smoothstep(0.15, 0.72, shotProgress);
    if (side === 'right') {
      return {
        elX: lerp(-34, -42, p),
        elY: lerp(baseShY + 28, baseShY + 20, p),
        wrX: lerp(-12, -26, p),
        wrY: lerp(baseShY + 44, baseShY + 36, p),
      };
    }
    return neutralL;
  }
  if (action === 'wipe_eyes') {
    const rub = Math.sin(t * 6.5) * 3.2;
    return side === 'right'
      ? { elX: -48, elY: baseShY - 8, wrX: -14 + rub, wrY: baseShY - 58 }
      : neutralL;
  }
  if (action === 'wipe_face') {
    const rub = Math.sin(t * 5.8) * 5;
    return side === 'right'
      ? { elX: -46, elY: baseShY - 10, wrX: -8 + rub, wrY: baseShY - 54 }
      : neutralL;
  }
  if (action === 'stir_fry') {
    const stir = Math.sin(t * 6.2) * 8;
    const stirY = Math.cos(t * 6.2) * 4;
    return side === 'right'
      ? { elX: -38, elY: baseShY + 22, wrX: -12 + stir, wrY: baseShY + 38 + stirY }
      : { elX: 34, elY: baseShY + 28, wrX: 20, wrY: baseShY + 44 };
  }
  if (action === 'count_money') {
    const flip = Math.sin(t * 7.2) * 4;
    return side === 'right'
      ? { elX: -34, elY: baseShY + 24, wrX: -6 + flip, wrY: baseShY + 24 }
      : { elX: 34, elY: baseShY + 24, wrX: 8, wrY: baseShY + 26 };
  }
  if (action === 'bless_head') {
    const p = smoothstep(0.12, 0.55, shotProgress);
    if (gaze === 'right') {
      return side === 'left'
        ? { elX: lerp(30, 48, p), elY: lerp(baseShY + 24, baseShY - 18, p), wrX: lerp(26, 76, p), wrY: lerp(baseShY + 52, baseShY - 40, p) }
        : neutralR;
    }
    return side === 'right'
      ? { elX: lerp(-30, -48, p), elY: lerp(baseShY + 24, baseShY - 18, p), wrX: lerp(-26, -76, p), wrY: lerp(baseShY + 52, baseShY - 40, p) }
      : neutralL;
  }
  if (action === 'headache' || action === 'head_down') {
    return side === 'right'
      ? { elX: -50, elY: baseShY - 12, wrX: -20, wrY: baseShY - 66 }
      : neutralL;
  }
  if (action === 'folded') {
    return side === 'right'
      ? { elX: -36, elY: baseShY + 26, wrX: 14, wrY: baseShY + 24 }
      : { elX: 36, elY: baseShY + 26, wrX: -14, wrY: baseShY + 26 };
  }
  if (action === 'phone' || action === 'phone_call') {
    return side === 'right'
      ? { elX: -56, elY: baseShY - 12, wrX: -41, wrY: baseShY - 60 }
      : neutralL;
  }
  if (action === 'bless_head') {
    if (gaze === 'right') {
      return side === 'left'
        ? { elX: 44, elY: baseShY - 4, wrX: 68, wrY: baseShY - 26 }
        : neutralR;
    }
    return side === 'right'
      ? { elX: -44, elY: baseShY - 4, wrX: -68, wrY: baseShY - 26 }
      : neutralL;
  }
  if (action === 'give') {
    const reach = interpolate(shotProgress, [0, 0.45, 0.55, 1], [0.1, 1, 1, 0.12], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    if (gaze === 'left') {
      return side === 'right'
        ? {
            elX: lerp(neutralR.elX, -38, reach),
            elY: lerp(neutralR.elY, baseShY + 12, reach),
            wrX: lerp(neutralR.wrX, -55, reach),
            wrY: lerp(neutralR.wrY, baseShY + 6, reach),
          }
        : neutralL;
    }
    return side === 'left'
      ? {
          elX: lerp(neutralL.elX, 38, reach),
          elY: lerp(neutralL.elY, baseShY + 12, reach),
          wrX: lerp(neutralL.wrX, 55, reach),
          wrY: lerp(neutralL.wrY, baseShY + 6, reach),
        }
      : neutralR;
  }
  if (action === 'receive') {
    const reach = interpolate(shotProgress, [0, 0.45, 0.55, 1], [0.1, 1, 1, 0.35], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    if (gaze === 'right') {
      return side === 'left'
        ? {
            elX: lerp(neutralL.elX, 38, reach),
            elY: lerp(neutralL.elY, baseShY + 12, reach),
            wrX: lerp(neutralL.wrX, 55, reach),
            wrY: lerp(neutralL.wrY, baseShY + 6, reach),
          }
        : neutralR;
    }
    return side === 'right'
      ? {
          elX: lerp(neutralR.elX, -38, reach),
          elY: lerp(neutralR.elY, baseShY + 12, reach),
          wrX: lerp(neutralR.wrX, -55, reach),
          wrY: lerp(neutralR.wrY, baseShY + 6, reach),
        }
      : neutralL;
  }
  if (action === 'hold_front' || action === 'serve_plate') {
    return side === 'right'
      ? { elX: -34, elY: baseShY + 26, wrX: -12, wrY: baseShY + 26 }
      : { elX: 34, elY: baseShY + 26, wrX: 12, wrY: baseShY + 26 };
  }
  if (action === 'drop_shock') {
    const drop = smoothstep(0.18, 0.55, shotProgress);
    return side === 'right'
      ? { elX: -38, elY: lerp(baseShY + 22, baseShY + 14, drop), wrX: lerp(-12, -26, drop), wrY: lerp(baseShY + 24, baseShY + 10, drop) }
      : { elX: 38, elY: lerp(baseShY + 22, baseShY + 14, drop), wrX: lerp(12, 26, drop), wrY: lerp(baseShY + 24, baseShY + 10, drop) };
  }
  return side === 'right' ? neutralR : neutralL;
}

function renderProp(kind: string, x: number, y: number) {
  if (kind === 'pothli_money') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        <path d="M-12 -4 Q0 -16 12 -4 L16 14 Q0 20 -16 14 Z" fill="#D98B6C" stroke={INK} strokeWidth="2.2" />
        <rect x="-10" y="-12" width="20" height="9" rx="2" fill="#5A9A6B" stroke={INK} strokeWidth="1.6" />
        <circle cx="8" cy="-8" r="5" fill="none" stroke="#E8B931" strokeWidth="2.4" />
      </g>
    );
  }
  if (kind === 'crumpled_notes') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(-6)`}>
        <rect x="-18" y="-9" width="32" height="17" rx="2" fill="#5C9D70" stroke={INK} strokeWidth="2" />
        <rect x="-12" y="-13" width="32" height="17" rx="2" fill="#C97F52" stroke={INK} strokeWidth="2" />
        <text x="4" y="-1" textAnchor="middle" fill="#FFFDF6" fontSize="11" fontWeight="700">৳</text>
      </g>
    );
  }
  if (kind === 'gamcha_cloth') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(-12)`}>
        <rect x="-12" y="-8" width="24" height="18" rx="4" fill="#C64538" stroke={INK} strokeWidth="2" />
        <line x1="-12" y1="-2" x2="12" y2="-2" stroke="#F8F0E0" strokeWidth="2.5" />
        <line x1="-12" y1="5" x2="12" y2="5" stroke="#2D6A4F" strokeWidth="2.2" />
      </g>
    );
  }
  if (kind === 'singara_plate') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        <ellipse cx="0" cy="2" rx="18" ry="6" fill="#E8EEF2" stroke={INK} strokeWidth="2.2" />
        <polygon points="-10,1 -3,-11 4,1" fill="#D89236" stroke={INK} strokeWidth="1.8" />
        <polygon points="0,1 7,-11 13,1" fill="#C8822B" stroke={INK} strokeWidth="1.8" />
      </g>
    );
  }
  if (kind === 'khunti') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(25)`}>
        <line x1="0" y1="-8" x2="0" y2="30" stroke="#7A848E" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="-7" y="26" width="14" height="10" rx="2" fill="#9BA6B0" stroke={INK} strokeWidth="1.8" />
      </g>
    );
  }
  if (kind === 'umbrella_closed') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(8)`}>
        <path d="M-3 -12 Q-3 -22 5 -22 Q10 -22 10 -16" fill="none" stroke="#5A3921" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="-5,-12 5,-12 2,52 -2,52" fill="#232B35" stroke={INK} strokeWidth="2" />
      </g>
    );
  }
  if (kind === 'taka_50_note') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(-8)`}>
        <rect x="-17" y="-9" width="34" height="18" rx="2.2" fill="#D98B7A" stroke={INK} strokeWidth="2" />
        <rect x="-13" y="-6" width="26" height="12" rx="1" fill="#F4DFC8" opacity="0.65" />
        <text x="0" y="4" textAnchor="middle" fill="#4A1E1E" fontSize="10" fontWeight="700">৳৫০</text>
      </g>
    );
  }
  if (kind === 'water_glass') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        <polygon points="-8,-12 8,-12 6,12 -6,12" fill="#CBD6DF" stroke={INK} strokeWidth="2" />
        <ellipse cx="0" cy="-12" rx="8" ry="2.6" fill="#E6F2FA" stroke={INK} strokeWidth="1.6" />
        <line x1="-3.5" y1="-8" x2="-2.5" y2="9" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
      </g>
    );
  }
  if (kind === 'market_bag') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        <path d="M-9 -4 Q-9 -16 0 -16 Q9 -16 9 -4" fill="none" stroke="#8C4A27" strokeWidth="2.8" />
        <polygon points="-15,-4 15,-4 12,26 -12,26" fill="#D89A48" stroke={INK} strokeWidth="2.2" />
        <line x1="-14" y1="6" x2="14" y2="6" stroke="#2D6A4F" strokeWidth="3" />
        <line x1="-13" y1="15" x2="13" y2="15" stroke="#B5382B" strokeWidth="2.5" />
        <path d="M-7 -4 Q-10 -12 -3 -10 Q0 -15 4 -9 Q9 -12 7 -4 Z" fill="#4B8B3B" stroke={INK} strokeWidth="1.4" />
      </g>
    );
  }
  if (kind === 'folded_paper') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(-10)`}>
        <rect x="-12" y="-9" width="24" height="18" rx="1.8" fill="#F8F1DE" stroke={INK} strokeWidth="1.8" />
        <line x1="-8" y1="-3" x2="8" y2="-3" stroke="#6E8AA6" strokeWidth="1.2" />
        <line x1="-8" y1="2" x2="6" y2="2" stroke="#6E8AA6" strokeWidth="1.2" />
        <line x1="-12" y1="0" x2="12" y2="0" stroke="#C84B31" strokeWidth="1.5" opacity="0.7" />
      </g>
    );
  }
  if (kind === 'singara_bite') {
    return (
      <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
        <polygon points="-9,6 0,-10 10,6" fill="#D89236" stroke={INK} strokeWidth="2" />
        <circle cx="5" cy="-3" r="3" fill="#B57222" opacity="0.5" />
      </g>
    );
  }
  if (kind === 'phone') {
    return (
      <g transform={`translate(${(x - 1).toFixed(1)}, ${(y + 2).toFixed(1)}) rotate(16)`}>
        <rect x="-7.5" y="-15" width="15" height="30" rx="3.2" fill="#2A2F38" stroke={INK} strokeWidth="2" />
        <rect x="-5.5" y="-11" width="11" height="20" rx="1.2" fill="#8EC5E8" />
      </g>
    );
  }
  return null;
}

export const DirectionACharacter: React.FC<{
  spec: CharShotSpec;
  instanceKey: string;
  absSec: number;
  shotSec: number;
  shotDur: number;
  shotProgress: number;
  frame: number;
}> = ({ spec, instanceKey, absSec, shotSec, shotDur, shotProgress, frame }) => {
  const cfg = CAST_CONFIG[spec.id] || CAST_CONFIG.main_hero;
  const isFemale = cfg.gender === 'female' || cfg.gender === 'girl';
  const t = frame / 30;

  // Style-3 Calm Bulbul Stroll (3/4 walk -> smooth front-facing turn)
  const hasWalk = spec.fromX !== undefined && Math.abs(spec.x - spec.fromX) > 2;
  const walkEndProgress = 0.72;
  const curX = hasWalk
    ? interpolate(shotProgress, [0, walkEndProgress], [spec.fromX!, spec.x], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : spec.x;
  const walkDir = hasWalk ? (spec.x >= spec.fromX! ? 1 : -1) : 1;
  const stopSec = walkEndProgress * shotDur;
  const walkAmt = hasWalk ? 1 - smoothstep(Math.max(0, stopSec - 0.45), stopSec + 0.05, shotSec) : 0;
  const frontAmt = hasWalk ? smoothstep(Math.max(0, stopSec - 0.2), Math.min(shotDur, stopSec + 0.4), shotSec) : 1;

  // Smooth in-shot posture transitions (postureTimeline)
  let floorSitAmt = spec.pose === 'floor' ? 1 : 0;
  let chairSitAmt = spec.pose === 'chair' ? 1 : 0;
  if (spec.postureTimeline && spec.postureTimeline.length >= 2) {
    const kfs = spec.postureTimeline;
    const kfSecs = kfs.map((k) => k.sec);
    floorSitAmt = interpolate(
      shotSec,
      kfSecs,
      kfs.map((k) => (k.pose === 'floor' ? 1 : 0)),
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    chairSitAmt = interpolate(
      shotSec,
      kfSecs,
      kfs.map((k) => (k.pose === 'chair' ? 1 : 0)),
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  // v9.8 Single-upperDrop Lock
  const upperDrop = floorSitAmt * 34 + chairSitAmt * 26;
  const standLean = Math.sin(Math.PI * Math.max(floorSitAmt, chairSitAmt)) * (floorSitAmt > 0 ? 6.0 : 4.5);

  const flip = spec.flipX ? -1 : 1;

  // Active action / expression / gaze from optional actionTimeline
  let activeAction = spec.action || 'idle';
  let activeExpr = spec.expr || 'neutral';
  let activeGaze = spec.gaze || 'center';
  let activePropKind: string | null = spec.holdProp || null;
  if (spec.actionTimeline && spec.actionTimeline.length > 0) {
    const seg =
      spec.actionTimeline.find((a) => shotSec >= a.fromSec && shotSec <= a.toSec) ||
      spec.actionTimeline[spec.actionTimeline.length - 1];
    activeAction = seg.action;
    if (seg.expression) activeExpr = seg.expression;
    if (seg.gaze) activeGaze = seg.gaze;
    if (seg.prop !== undefined) activePropKind = seg.prop || null;
  }

  // Lip-sync strictly on active dialogue
  const isTalking =
    spec.lipSyncStart !== undefined &&
    spec.lipSyncEnd !== undefined &&
    absSec >= spec.lipSyncStart &&
    absSec <= spec.lipSyncEnd;

  const isCrying = activeExpr === 'crying' || Boolean(spec.tears);
  const isHappy = activeExpr === 'happy';
  const isAngry = activeExpr === 'angry';
  const isSquint = activeExpr === 'squint' || activeExpr === 'frown' || activeExpr === 'frown_talk';
  const isSad = activeExpr === 'sad' || activeExpr === 'upset' || isCrying;
  const isSurprised = activeExpr === 'surprised';
  const isSleepy = activeExpr === 'sleepy' || Boolean(spec.eyesClosed) || spec.pose === 'lying';

  const blinkCycle = (frame + spec.id.length * 23) % 106;
  const eyesClosedNow = isSleepy || blinkCycle >= 102;

  // Style-3 Calm Bulbul Stroll bob & breathing
  const walkCycle = t * 1.05 * Math.PI * 2;
  const walkBob = walkAmt > 0.01 ? -Math.abs(Math.sin(walkCycle)) * 2.0 * walkAmt : 0;
  const breathY = spec.pose === 'lying' ? 0 : Math.sin(t * 2.2 + spec.x * 0.01) * 1.2;

  // Head dynamics (v9.2 clamp [-2.5, +2.5], laughBob = 0)
  let headTilt = isTalking && !isHappy ? Math.sin(t * 5.0) * 1.8 : 0;
  let headYOffset = activeGaze === 'down' || activeAction === 'head_down' ? 3.2 : 0;
  let headXOffset = (1 - frontAmt) * 3.0 * walkDir;
  headTilt = Math.max(-2.5, Math.min(2.5, headTilt));

  // Gaze pupil offsets
  const gazeOffsets: Record<string, [number, number]> = {
    center: [0, 0],
    left: [-5.2, 0],
    right: [5.2, 0],
    up: [0, -2.8],
    down: [0, 3.2],
  };
  const [gx, gy] = gazeOffsets[activeGaze] || [0, 0];

  // v9.8 Single-upperDrop Arm Computation (baseShY WITHOUT upperDrop, + upperDrop ONCE!)
  const baseShY = -143.5 + breathY;
  const shY = baseShY + upperDrop;
  const rShX = isFemale ? -17.5 : -20.5;
  const lShX = isFemale ? 17.5 : 20.5;

  const neutralR = computeActionTarget('idle', 'right', baseShY, isFemale, t, shotProgress, activeGaze, spec.x);
  const neutralL = computeActionTarget('idle', 'left', baseShY, isFemale, t, shotProgress, activeGaze, spec.x);
  const rawR = computeActionTarget(activeAction, 'right', baseShY, isFemale, t, shotProgress, activeGaze, spec.x);
  const rawL = computeActionTarget(activeAction, 'left', baseShY, isFemale, t, shotProgress, activeGaze, spec.x);

  // Smooth in-shot ease-in / ease-out for non-continuous actions
  const easeIn = spec.continuousAction ? 1 : smoothstep(0, 0.45, shotSec);
  const easeOut = spec.lowerAtEnd ? 1 - smoothstep(Math.max(0, shotDur - 0.5), shotDur, shotSec) : 1;
  const blend = activeAction === 'idle' ? 0 : Math.min(easeIn, easeOut);

  // Walking arm swing (Calm Bulbul Stroll arm_amp = 16px)
  const walkSwing = Math.sin(walkCycle) * 16 * walkAmt;
  const targetR: ArmPose = {
    elX: lerp(neutralR.elX, rawR.elX, blend) + walkSwing * 0.45,
    elY: lerp(neutralR.elY, rawR.elY, blend) + upperDrop,
    wrX: lerp(neutralR.wrX, rawR.wrX, blend) + walkSwing,
    wrY: lerp(neutralR.wrY, rawR.wrY, blend) + upperDrop - Math.abs(walkSwing) * 0.15,
  };
  const targetL: ArmPose = {
    elX: lerp(neutralL.elX, rawL.elX, blend) - walkSwing * 0.45,
    elY: lerp(neutralL.elY, rawL.elY, blend) + upperDrop,
    wrX: lerp(neutralL.wrX, rawL.wrX, blend) - walkSwing,
    wrY: lerp(neutralL.wrY, rawL.wrY, blend) + upperDrop - Math.abs(walkSwing) * 0.15,
  };

  // Eating morsel & chew state
  const eatCycle = (t * 0.65 + spec.x * 0.0047) % 1;
  const isEatingChew = activeAction === 'eat' && eatCycle >= 0.46 && eatCycle <= 0.90;
  const showRiceMorsel = activeAction === 'eat' && eatCycle > 0.14 && eatCycle < 0.49;

  // Handover prop visibility
  let activePropHand: 'left' | 'right' = spec.holdHand || 'right';
  if (activePropKind === 'umbrella_closed' && (activeAction === 'talk' || activeAction === 'point_angry')) {
    activePropHand = activeGaze === 'right' ? 'right' : 'left';
  }
  if (activeAction === 'give') {
    activePropHand = activeGaze === 'left' ? 'right' : 'left';
    activePropKind = shotProgress < 0.5 ? spec.handoverProp || 'pothli_money' : null;
  } else if (activeAction === 'receive') {
    activePropHand = activeGaze === 'right' ? 'left' : 'right';
    activePropKind = shotProgress >= 0.5 ? spec.handoverProp || 'pothli_money' : null;
  }

  // Sleeve colors (v9.8 6% darker sleeve shade for crisp torso-arm separation)
  const isShortSleeve = cfg.outfit === 'saree' || cfg.outfit === 'kidTeeShorts';
  const sleeveShade = darkenHex(cfg.topColor, 0.06);
  const armStrokeColor = isShortSleeve ? cfg.skinTone : sleeveShade;
  const armW = cfg.gender === 'boy' ? 9.5 : isFemale ? 9.2 : 10.6;

  // Scale (adult ~370px on 900px stage)
  const sc = (spec.scale ?? 1.0) * cfg.heightScale * 1.42;

  // Master-20 9 Face Silhouettes (centered at 0,0 inside translate(0,-202) scale(0.76))
  const facePaths: Record<string, string> = {
    softSquare: 'M -52 -36 C -52 -74 52 -74 52 -36 L 50 16 C 48 48 26 62 0 62 C -26 62 -48 48 -50 16 Z',
    taperedHeart: 'M -49 -36 C -49 -74 49 -74 49 -36 L 44 16 C 36 46 18 60 0 62 C -18 60 -36 46 -44 16 Z',
    roundOval: 'M -54 -32 C -54 -72 54 -72 54 -32 C 56 20 38 62 0 62 C -38 62 -56 20 -54 -32 Z',
    broadJaw: 'M -53 -34 C -53 -74 53 -74 53 -34 L 54 18 C 52 50 30 62 0 62 C -30 62 -52 50 -54 18 Z',
    tallOval: 'M -47 -40 C -47 -78 47 -78 47 -40 L 45 18 C 42 50 22 64 0 64 C -22 64 -42 50 -45 18 Z',
    angular: 'M -50 -36 C -50 -74 50 -74 50 -36 L 47 16 L 34 48 L 0 62 L -34 48 L -47 16 Z',
    diamond: 'M -50 -34 C -50 -72 50 -72 50 -34 L 52 6 L 32 48 L 0 62 L -32 48 L -52 6 Z',
    chubbyKid: 'M -56 -28 C -56 -68 56 -68 56 -28 C 58 22 40 60 0 60 C -40 60 -58 22 -56 -28 Z',
    heavyJowl: 'M -52 -34 C -52 -74 52 -74 52 -34 L 56 22 C 56 54 32 64 0 64 C -32 64 -56 54 -56 22 Z',
  };

  const clipL = `clipL_${instanceKey}`;
  const clipR = `clipR_${instanceKey}`;
  const lobeX = earLobeX(cfg.faceShape);

  // Back-layered Ghomta / Long Hair (rendered BEFORE Legs, Torso, Arms!)
  const renderBackHairOrGhomta = () => {
    const tf = `translate(${headXOffset.toFixed(2)}, ${(breathY + upperDrop + headYOffset).toFixed(2)}) rotate(${headTilt.toFixed(2)}, 0, -172) translate(0, -202) scale(0.76)`;
    if (cfg.hairStyle === 'ghomta') {
      return (
        <g transform={tf}>
          <path
            d="M -68 -24 C -74 -84 74 -84 68 -24 L 72 94 Q 0 104 -72 94 Z"
            fill={cfg.bottomColor}
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M -68 84 Q 0 94 68 84" fill="none" stroke={cfg.accentColor} strokeWidth="6.5" />
        </g>
      );
    }
    if (cfg.hairStyle === 'openLong') {
      return (
        <g transform={tf}>
          <path
            d="M -56 -32 C -62 -78 62 -78 56 -32 L 60 88 Q 36 96 22 86 L -22 86 Q -36 96 -60 88 Z"
            fill={cfg.hairColor}
            stroke={INK}
            strokeWidth="3.0"
          />
        </g>
      );
    }
    if (cfg.hairStyle === 'braid') {
      return (
        <g transform={tf}>
          <path d="M 38 24 Q 54 58 46 98 Q 38 110 34 94 Q 36 62 28 28 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="2.8" />
        </g>
      );
    }
    return null;
  };

  // v9.8 renderLegs: Feet/shoes ALWAYS rendered BEFORE garments; 2-pass seamless trousers/salwar/pajama; flush +upperDrop!
  const renderLegs = () => {
    const legDropTf = `translate(0, ${upperDrop.toFixed(1)})`;

    if (floorSitAmt > 0.5) {
      return (
        <g transform={legDropTf}>
          {/* Pass 0: Bare feet BEFORE garment */}
          <ellipse cx="-31" cy="-35" rx="11.5" ry="6" fill={cfg.skinTone} stroke={INK} strokeWidth="2.2" transform="rotate(-12, -31, -35)" />
          <ellipse cx="31" cy="-35" rx="11.5" ry="6" fill={cfg.skinTone} stroke={INK} strokeWidth="2.2" transform="rotate(12, 31, -35)" />
          {/* Waist-matched closed pelvis/lap polygon at y=-90 */}
          <path
            d="M-21.5 -90 L21.5 -90 C24 -76 38 -64 41 -50 C42 -42 35 -36 22 -36 L-22 -36 C-35 -36 -42 -42 -41 -50 C-38 -64 -24 -76 -21.5 -90 Z"
            fill={cfg.bottomColor}
            stroke={INK}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M-39 -52 C-42 -41 -32 -34 -16 -34 L14 -37 C19 -38 20 -44 13 -47 L-16 -53 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M39 -51 C42 -40 31 -33 14 -33 L-15 -34 C-21 -34 -22 -41 -14 -44 L16 -51 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          {cfg.outfit === 'saree' && (
            <path d="M-16 -37 Q4 -35 28 -38" fill="none" stroke={cfg.accentColor} strokeWidth="3.8" strokeLinecap="round" />
          )}
          {cfg.outfit === 'panjabiLungi' && cfg.lungiCheck && (
            <path d="M-28 -44 Q0 -38 28 -44" fill="none" stroke={cfg.accentColor} strokeWidth="3.0" opacity="0.45" />
          )}
        </g>
      );
    }

    if (chairSitAmt > 0.5) {
      if (cfg.outfit === 'saree') {
        return (
          <g transform={legDropTf}>
            <ellipse cx="-12" cy="-6" rx="10.5" ry="5.2" fill={cfg.skinTone} stroke={INK} strokeWidth="2" />
            <ellipse cx="12" cy="-6" rx="10.5" ry="5.2" fill={cfg.skinTone} stroke={INK} strokeWidth="2" />
            <path d="M-21.5 -90 L21.5 -90 L26 -56 L24 -12 L-24 -12 L-26 -56 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-24 -56 Q0 -50 24 -56" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
            <path d="M-22 -20 L22 -20" stroke={cfg.accentColor} strokeWidth="4.8" />
          </g>
        );
      }
      if (cfg.outfit === 'panjabiLungi') {
        return (
          <g transform={legDropTf}>
            <ellipse cx="-13" cy="-7" rx="11.5" ry="5.6" fill="#5A4535" stroke={INK} strokeWidth="2.2" />
            <ellipse cx="13" cy="-7" rx="11.5" ry="5.6" fill="#5A4535" stroke={INK} strokeWidth="2.2" />
            <path d="M-21.5 -90 L21.5 -90 L26 -56 L24 -14 L-24 -14 L-26 -56 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            {cfg.lungiCheck && (
              <g opacity="0.45">
                <line x1="-24" y1="-72" x2="24" y2="-72" stroke={cfg.accentColor} strokeWidth="2.6" />
                <line x1="-25" y1="-40" x2="25" y2="-40" stroke={cfg.accentColor} strokeWidth="2.6" />
              </g>
            )}
            <path d="M-24 -56 Q0 -50 24 -56" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
          </g>
        );
      }
      // 2-Pass Seamless Chair Trousers/Salwar/Pajama
      const footFill = cfg.outfit === 'salwar' ? cfg.skinTone : '#2D2926';
      const chairPantsPath = 'M-22 -90 L22 -90 L25 -56 L23 -12 L6 -12 L6 -56 L-6 -56 L-6 -12 L-23 -12 L-25 -56 Z';
      return (
        <g transform={legDropTf}>
          <ellipse cx="-14" cy="-7" rx="12" ry="5.6" fill={footFill} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="14" cy="-7" rx="12" ry="5.6" fill={footFill} stroke={INK} strokeWidth="2.2" />
          <path d={chairPantsPath} fill="none" stroke={INK} strokeWidth="4.8" strokeLinejoin="round" />
          <path d={chairPantsPath} fill={cfg.bottomColor} stroke="none" />
          <path d="M-23 -58 Q-14 -54 -6 -58" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M6 -58 Q14 -54 23 -58" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      );
    }

    // Standing / Calm Bulbul Stroll Walking (Style 3 — 2-bone IK knees when walking)
    const strideX = Math.sin(walkCycle) * 24 * walkAmt;
    const liftL = Math.max(0, Math.sin(walkCycle)) * 7.5 * walkAmt;
    const liftR = Math.max(0, -Math.sin(walkCycle)) * 7.5 * walkAmt;
    const hipSpread = lerp(3, 11.5, frontAmt);

    if (cfg.outfit === 'panjabiLungi') {
      return (
        <g>
          <ellipse cx={-hipSpread + strideX * 0.4} cy={-7 - liftR * 0.5} rx="11.5" ry="5.6" fill="#5A4535" stroke={INK} strokeWidth="2.2" />
          <ellipse cx={hipSpread - strideX * 0.4} cy={-7 - liftL * 0.5} rx="11.5" ry="5.6" fill="#5A4535" stroke={INK} strokeWidth="2.2" />
          <path d="M-21.5 -90 L21.5 -90 L24 -14 L-24 -14 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="2.5" />
          {cfg.lungiCheck && (
            <g opacity="0.45">
              <line x1="-22" y1="-64" x2="22" y2="-64" stroke={cfg.accentColor} strokeWidth="2.8" />
              <line x1="-23" y1="-40" x2="23" y2="-40" stroke={cfg.accentColor} strokeWidth="2.8" />
            </g>
          )}
        </g>
      );
    }
    if (cfg.outfit === 'saree') {
      return (
        <g>
          <ellipse cx={-hipSpread + strideX * 0.35} cy={-6 - liftR * 0.5} rx="10.5" ry="5.2" fill={cfg.skinTone} stroke={INK} strokeWidth="2" />
          <ellipse cx={hipSpread - strideX * 0.35} cy={-6 - liftL * 0.5} rx="10.5" ry="5.2" fill={cfg.skinTone} stroke={INK} strokeWidth="2" />
          <path d="M-21.5 -90 L21.5 -90 L25 -12 L-25 -12 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="2.5" />
          <path d="M-23 -20 L23 -20" stroke={cfg.accentColor} strokeWidth="4.8" />
        </g>
      );
    }

    // 2-Pass Seamless Trousers / Salwar / Pajama (Standing & Walking IK)
    const footFill = cfg.outfit === 'salwar' ? cfg.skinTone : '#2D2926';
    const farFootFill = darkenHex(footFill, 0.15);
    const lFootX = -hipSpread + strideX * 0.55;
    const lFootY = -12 - liftR;
    const rFootX = hipSpread - strideX * 0.55;
    const rFootY = -12 - liftL;
    const kL = walkAmt > 0.05 ? solve2BoneIK(-hipSpread, -82, lFootX, lFootY, 35.8, 35.8, walkDir) : { kx: -hipSpread, ky: -48 };
    const kR = walkAmt > 0.05 ? solve2BoneIK(hipSpread, -82, rFootX, rFootY, 35.8, 35.8, walkDir) : { kx: hipSpread, ky: -48 };

    const standPantsPath = `M-22 -90 L22 -90 L${(kR.kx + 8).toFixed(1)} ${kR.ky.toFixed(1)} L${(rFootX + 7).toFixed(1)} ${rFootY.toFixed(1)} L${(rFootX - 7).toFixed(1)} ${rFootY.toFixed(1)} L${(kR.kx - 6).toFixed(1)} ${kR.ky.toFixed(1)} L0 -58 L${(kL.kx + 6).toFixed(1)} ${kL.ky.toFixed(1)} L${(lFootX + 7).toFixed(1)} ${lFootY.toFixed(1)} L${(lFootX - 7).toFixed(1)} ${lFootY.toFixed(1)} L${(kL.kx - 8).toFixed(1)} ${kL.ky.toFixed(1)} Z`;

    return (
      <g>
        <ellipse cx={lFootX} cy={lFootY + 5} rx="12" ry="5.8" fill={walkAmt > 0.2 ? farFootFill : footFill} stroke={INK} strokeWidth="2.2" />
        <ellipse cx={rFootX} cy={rFootY + 5} rx="12" ry="5.8" fill={footFill} stroke={INK} strokeWidth="2.2" />
        <path d={standPantsPath} fill="none" stroke={INK} strokeWidth="4.8" strokeLinejoin="round" />
        <path d={standPantsPath} fill={cfg.bottomColor} stroke="none" />
      </g>
    );
  };

  // Mouth inside scaled Master-20 head (centered at 0, 42)
  let mouthEl: React.ReactNode;
  if (isEatingChew && !isTalking) {
    const chewPhase = Math.floor(frame / 4) % 2;
    mouthEl =
      chewPhase === 0 ? (
        <ellipse cx="0" cy="42" rx="9" ry="5.8" fill="#7B2828" stroke={INK} strokeWidth="2.6" />
      ) : (
        <path d="M -11 42 Q 0 46 11 42" fill="none" stroke={INK} strokeWidth="3.0" strokeLinecap="round" />
      );
  } else if (isTalking) {
    const phase = Math.floor(frame / 3) % 3;
    const ry = phase === 0 ? 4.8 : phase === 1 ? 8.5 : 11.5;
    mouthEl = <ellipse cx="0" cy="42" rx="11.5" ry={ry} fill="#7B2828" stroke={INK} strokeWidth="2.8" />;
  } else if (isHappy) {
    mouthEl = <path d="M -15 39 Q 0 53 15 39" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />;
  } else if (isSurprised && shotSec <= 2.4) {
    mouthEl = <ellipse cx="0" cy={cfg.facialHair === 'mustache' ? 46 : 43} rx="6.0" ry="7.2" fill="#4A1A1A" stroke={INK} strokeWidth="2.5" />;
  } else if (isSurprised) {
    mouthEl = <path d="M -10 43 Q 0 38 10 43" fill="none" stroke={INK} strokeWidth="3.0" strokeLinecap="round" />;
  } else if (isAngry || cfg.sternMouth) {
    mouthEl = <path d="M -14 44 Q 0 37 14 44" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />;
  } else if (isSad) {
    mouthEl = <path d="M -13 45 Q 0 36 13 45" fill="none" stroke={INK} strokeWidth="3.0" strokeLinecap="round" />;
  } else {
    mouthEl = <path d="M -11 42 Q 0 46 11 42" fill="none" stroke={INK} strokeWidth="2.9" strokeLinecap="round" />;
  }

  // Torso bottom length lock (v9.8: salwar -58, panjabiPants/groomSherwani/doctorCoat -66)
  const torsoBottomY =
    cfg.outfit === 'salwar'
      ? -58
      : cfg.outfit === 'panjabiPants' || cfg.outfit === 'groomSherwani' || cfg.outfit === 'doctorCoat'
        ? -66
        : -82;

  const torsoW = isFemale ? 19 : 22;
  const torsoTopY = isFemale ? -149 : -150;
  const torsoTilt = (walkAmt > 0.01 ? 1.2 * walkAmt * walkDir : 0) + standLean;

  // Quadratic Q-curve arm path strings
  const rArmD = `M ${rShX} ${shY.toFixed(1)} Q ${targetR.elX.toFixed(1)} ${targetR.elY.toFixed(1)} ${targetR.wrX.toFixed(1)} ${targetR.wrY.toFixed(1)}`;
  const lArmD = `M ${lShX} ${shY.toFixed(1)} Q ${targetL.elX.toFixed(1)} ${targetL.elY.toFixed(1)} ${targetL.wrX.toFixed(1)} ${targetL.wrY.toFixed(1)}`;

  const lyingRot = spec.pose === 'lying' ? ' rotate(-90, 0, -90)' : '';

  return (
    <g
      transform={`translate(${curX.toFixed(1)}, ${(spec.y + walkBob).toFixed(1)}) scale(${(sc * flip).toFixed(3)}, ${sc.toFixed(3)})${lyingRot}`}
    >
      {/* Ground Shadow */}
      {spec.pose !== 'lying' && (
        <ellipse cx="0" cy={floorSitAmt > 0.5 ? -34 + upperDrop : -2} rx="32" ry="6.5" fill="#000000" opacity="0.15" />
      )}

      {/* 1. Back-layered Ghomta / Long Hair BEFORE Legs/Torso/Arms */}
      {renderBackHairOrGhomta()}

      {/* 2. Legs (Feet ALWAYS before garments, 2-pass seamless pants) */}
      {renderLegs()}

      {/* 3. Rounded-Shoulder Torso */}
      <g transform={`translate(0, ${(breathY + upperDrop).toFixed(2)}) rotate(${torsoTilt.toFixed(2)}, 0, -90)`}>
        {cfg.outfit === 'saree' ? (
          <g>
            <path
              d={`M -${torsoW} -140 Q -${torsoW} ${torsoTopY} -9 ${torsoTopY} L 9 ${torsoTopY} Q ${torsoW} ${torsoTopY} ${torsoW} -140 L ${torsoW + 2} -82 L -${torsoW + 2} -82 Z`}
              fill={cfg.topColor}
              stroke={INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d={`M -${torsoW - 2} -148 L -3 -148 L ${torsoW + 1} -82 L 3 -82 Z`} fill={cfg.bottomColor} stroke={INK} strokeWidth="2.1" />
            <line x1={-torsoW + 2} y1="-148" x2="10" y2="-82" stroke={cfg.accentColor} strokeWidth="4.6" />
          </g>
        ) : (
          <g>
            <path
              d={`M -${torsoW} -140 Q -${torsoW} ${torsoTopY} -10 ${torsoTopY} L 10 ${torsoTopY} Q ${torsoW} ${torsoTopY} ${torsoW} -140 L ${torsoW} ${torsoBottomY} L -${torsoW} ${torsoBottomY} Z`}
              fill={cfg.topColor}
              stroke={INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Salwar hem / Panjabi placket / Shirt collar */}
            {cfg.outfit === 'salwar' ? (
              <>
                <line x1={-torsoW} y1={torsoBottomY - 4} x2={torsoW} y2={torsoBottomY - 4} stroke={cfg.accentColor} strokeWidth="4.5" />
                <path d="M -12 -149 Q 0 -132 12 -149" fill="none" stroke={cfg.accentColor} strokeWidth="4.2" />
              </>
            ) : (
              <>
                <path d="M -10 -150 L 0 -137 L 10 -150" fill="none" stroke={INK} strokeWidth="2.1" />
                <line x1="0" y1="-137" x2="0" y2="-104" stroke={INK} strokeWidth="1.7" />
                <circle cx="0" cy="-127" r="1.9" fill={INK} />
                <circle cx="0" cy="-115" r="1.9" fill={INK} />
              </>
            )}
            {/* Subtle oil stains on distant-town food cart shirt */}
            {cfg.oilStains && (
              <g fill="#7D6B4F" opacity="0.32">
                <ellipse cx="-8" cy="-106" rx="5.5" ry="3.2" />
                <ellipse cx="9" cy="-94" rx="4.5" ry="2.8" />
                <ellipse cx="-3" cy="-90" rx="3.2" ry="2.2" />
              </g>
            )}
            {/* Red-white checkered Gamcha on shoulder (when enabled) */}
            {cfg.gamcha && (
              <g>
                <path d="M 8 -149 L 18 -148 L 19 -92 L 7 -92 Z" fill="#C64538" stroke={INK} strokeWidth="2.0" />
                <line x1="8" y1="-136" x2="18" y2="-136" stroke="#F8F0E0" strokeWidth="2.4" />
                <line x1="8" y1="-122" x2="18" y2="-122" stroke="#2D6A4F" strokeWidth="2.2" />
                <line x1="8" y1="-108" x2="19" y2="-108" stroke="#F8F0E0" strokeWidth="2.4" />
              </g>
            )}
            {/* Elder Shawl */}
            {cfg.shawlColor && (
              <path
                d="M -22 -148 Q 0 -138 22 -148 L 24 -116 Q 0 -106 -24 -116 Z"
                fill={cfg.shawlColor}
                stroke={INK}
                strokeWidth="2.2"
              />
            )}
          </g>
        )}
      </g>

      {/* 4. Master-20 Head Group (translate(0, -202) scale(0.76)) */}
      <g transform={`translate(${headXOffset.toFixed(2)}, ${(breathY + upperDrop + headYOffset).toFixed(2)}) rotate(${headTilt.toFixed(2)}, 0, -172)`}>
        {/* Neck */}
        <rect x="-8.5" y="-164" width="17" height="20" rx="5.5" fill={cfg.skinTone} stroke={INK} strokeWidth="2.3" />

        <g transform="translate(0, -202) scale(0.76)">
          <defs>
            <clipPath id={clipL}>
              <ellipse cx="-24" cy="-2" rx="14.5" ry="12.5" />
            </clipPath>
            <clipPath id={clipR}>
              <ellipse cx="24" cy="-2" rx="14.5" ry="12.5" />
            </clipPath>
          </defs>

          {/* High-back Side Bun (behind right ear so ear & earring hang 100% clear) */}
          {cfg.hairStyle === 'bun' && (
            <g>
              <circle cx="67" cy="2" r="18" fill={cfg.hairColor} stroke={INK} strokeWidth="3.2" />
              <line x1="58" y1="-8" x2="76" y2="10" stroke={cfg.accentColor} strokeWidth="3.5" strokeLinecap="round" />
            </g>
          )}

          {/* Zero-Gap Tucked Ears (inner edge x = ±36 behind face fill) */}
          <path d={`M -36 -4 C -${lobeX + 11} -4, -${lobeX + 11} 21, -36 21 Z`} fill={cfg.skinTone} stroke={INK} strokeWidth="3.0" />
          <path d={`M 36 -4 C ${lobeX + 11} -4, ${lobeX + 11} 21, 36 21 Z`} fill={cfg.skinTone} stroke={INK} strokeWidth="3.0" />

          {/* Exact Earlobe Earrings */}
          {cfg.earrings === 'drop' && (
            <g fill="#E5BE5C" stroke={INK} strokeWidth="2.0">
              <ellipse cx={-(lobeX + 2)} cy="24" rx="4.2" ry="6.5" />
              <ellipse cx={lobeX + 2} cy="24" rx="4.2" ry="6.5" />
            </g>
          )}
          {cfg.earrings === 'stud' && (
            <g fill="#E5BE5C" stroke={INK} strokeWidth="1.8">
              <circle cx={-(lobeX + 1)} cy="20" r="3.8" />
              <circle cx={lobeX + 1} cy="20" r="3.8" />
            </g>
          )}

          {/* Unique Face Silhouette */}
          <path d={facePaths[cfg.faceShape]} fill={cfg.skinTone} stroke={INK} strokeWidth="3.4" />

          {/* Subtle Stubble */}
          {cfg.facialHair === 'stubble' && (
            <path d="M -46 18 C -42 46 -22 60 0 60 C 22 60 42 46 46 18 C 36 38 18 48 0 48 C -18 48 -36 38 -46 18 Z" fill="#4A3528" opacity="0.22" />
          )}

          {/* Rosy Cheeks / Freckles */}
          {cfg.rosy && (
            <g fill="#E28B82" opacity="0.32">
              <ellipse cx="-32" cy="20" rx="10" ry="6" />
              <ellipse cx="32" cy="20" rx="10" ry="6" />
            </g>
          )}
          {cfg.freckles && (
            <g fill="#8C5D3C" opacity="0.55">
              <circle cx="-28" cy="18" r="1.6" /><circle cx="-22" cy="21" r="1.4" />
              <circle cx="28" cy="18" r="1.6" /><circle cx="22" cy="21" r="1.4" />
            </g>
          )}

          {/* Age Lines */}
          {cfg.ageLines && (
            <g stroke="#8E6245" strokeWidth="2.0" opacity="0.65" fill="none">
              <path d="M -18 -34 Q 0 -38 18 -34" />
              <path d="M -32 24 Q -26 32 -28 40" />
              <path d="M 32 24 Q 26 32 28 40" />
            </g>
          )}

          {/* Front Hairstyles */}
          {cfg.hairStyle === 'heroSweep' && (
            <path d="M -54 -28 C -58 -84 58 -84 54 -28 C 40 -48 16 -56 -18 -46 C -34 -42 -44 -34 -54 -28 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="3.2" />
          )}
          {cfg.hairStyle === 'sidePart' && (
            <path d="M -52 -30 C -56 -80 56 -80 52 -30 C 36 -48 12 -52 -24 -44 L -32 -30 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="3.2" />
          )}
          {cfg.hairStyle === 'receding' && (
            <path d="M -54 -24 C -58 -68 -24 -76 0 -64 C 24 -76 58 -68 54 -24 C 44 -42 22 -50 0 -46 C -22 -50 -44 -42 -54 -24 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="3.0" />
          )}
          {cfg.hairStyle === 'spikyBoy' && (
            <path d="M -54 -26 C -58 -76 -20 -86 0 -74 C 22 -88 58 -74 54 -26 C 36 -46 18 -54 0 -44 C -18 -54 -36 -46 -54 -26 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="3.2" />
          )}
          {(cfg.hairStyle === 'bun' || cfg.hairStyle === 'braid' || cfg.hairStyle === 'openLong') && (
            <path d="M -52 -28 C -56 -80 56 -80 52 -28 C 34 -48 10 -50 0 -40 C -10 -50 -34 -48 -52 -28 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="3.2" />
          )}
          {cfg.hairStyle === 'ghomta' && (
            <g>
              <path d="M -52 -28 C -54 -72 54 -72 52 -28 C 30 -46 -30 -46 -52 -28 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="2.8" />
              <path d="M -56 -22 C -58 -76 58 -76 56 -22 C 36 -54 -36 -54 -56 -22 Z" fill={cfg.bottomColor} stroke={INK} strokeWidth="3.0" />
              <path d="M -52 -26 C -34 -52 34 -52 52 -26" fill="none" stroke={cfg.accentColor} strokeWidth="5.2" />
            </g>
          )}
          {cfg.grayTemples && (
            <g fill="#B8B2AA" opacity="0.85">
              <path d="M -53 -26 L -46 -12 L -51 -6 Z" />
              <path d="M 53 -26 L 46 -12 L 51 -6 Z" />
            </g>
          )}

          {/* Bindi */}
          {cfg.bindiColor && <circle cx="0" cy="-24" r="5.2" fill={cfg.bindiColor} />}

          {/* Crisp Master-20 Eyes (Pupil-Preservation Lock on surprised!) */}
          {eyesClosedNow ? (
            <g stroke={INK} strokeWidth="3.4" fill="none" strokeLinecap="round">
              <path d="M -36 -2 Q -24 6 -12 -2" />
              <path d="M 12 -2 Q 24 6 36 -2" />
            </g>
          ) : (
            <g>
              {cfg.eyeStyle === 'almond' ? (
                <>
                  <path d="M -38 -2 Q -24 -13 -10 -2 Q -24 9 -38 -2 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                  <path d="M 10 -2 Q 24 -13 38 -2 Q 24 9 10 -2 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                </>
              ) : cfg.eyeStyle === 'round' ? (
                <>
                  <circle cx="-24" cy="-2" r="12.2" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                  <circle cx="24" cy="-2" r="12.2" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                </>
              ) : (
                <>
                  <ellipse cx="-24" cy="-2" rx="13" ry={isSquint ? 6.5 : 9.2} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                  <ellipse cx="24" cy="-2" rx="13" ry={isSquint ? 6.5 : 9.2} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                </>
              )}
              <g clipPath={`url(#${clipL})`}>
                <circle cx={-24 + gx} cy={-2 + gy} r={isSurprised ? 4.4 : 5.0} fill="#1E1815" />
                <circle cx={-25.8 + gx} cy={-4 + gy} r="1.7" fill="#FFFFFF" />
              </g>
              <g clipPath={`url(#${clipR})`}>
                <circle cx={24 + gx} cy={-2 + gy} r={isSurprised ? 4.4 : 5.0} fill="#1E1815" />
                <circle cx={22.2 + gx} cy={-4 + gy} r="1.7" fill="#FFFFFF" />
              </g>
              {cfg.eyeStyle === 'heavyLid' && !isSurprised && (
                <g stroke={INK} strokeWidth="2.6" fill="none">
                  <path d="M -37 -6 Q -24 -10 -11 -6" />
                  <path d="M 11 -6 Q 24 -10 37 -6" />
                </g>
              )}
              {cfg.lashes && (
                <g stroke={INK} strokeWidth="2.4" strokeLinecap="round">
                  <line x1="-38" y1="-3" x2="-43" y2="-7" />
                  <line x1="38" y1="-3" x2="43" y2="-7" />
                </g>
              )}
            </g>
          )}

          {/* Eyebrows */}
          <g stroke={INK} strokeWidth={cfg.browWidth || 3.4} strokeLinecap="round" fill="none">
            {isAngry || isSquint ? (
              <>
                <path d="M -38 -20 L -11 -13" />
                <path d="M 38 -20 L 11 -13" />
              </>
            ) : isSad ? (
              <>
                <path d="M -38 -13 L -11 -21" />
                <path d="M 38 -13 L 11 -21" />
              </>
            ) : isSurprised ? (
              <>
                <path d="M -38 -23 Q -24 -30 -11 -23" />
                <path d="M 11 -23 Q 24 -30 38 -23" />
              </>
            ) : (
              <>
                <path d="M -37 -18 Q -24 -23 -11 -18" />
                <path d="M 11 -18 Q 24 -23 37 -18" />
              </>
            )}
          </g>

          {/* Glasses */}
          {cfg.glasses === 'rectNavy' && (
            <g fill="rgba(210,234,250,0.28)" stroke="#243850" strokeWidth="3.0">
              <rect x="-40" y="-14" width="30" height="22" rx="4" />
              <rect x="10" y="-14" width="30" height="22" rx="4" />
              <line x1="-10" y1="-3" x2="10" y2="-3" />
            </g>
          )}

          {/* Nose & Nosepin */}
          <path d="M 0 2 L -4 18 L 5 20" fill="none" stroke="#8C5D3C" strokeWidth="2.8" strokeLinecap="round" />
          {cfg.nosepin && <circle cx="7" cy="17" r="2.2" fill="#E5BE5C" />}

          {/* Mustache */}
          {cfg.facialHair === 'mustache' && (
            <path d="M -20 29 Q 0 21 20 29 Q 10 35 0 32 Q -10 35 -20 29 Z" fill={cfg.hairColor} stroke={INK} strokeWidth="2.0" />
          )}

          {/* Mouth */}
          {mouthEl}

          {/* Script-Only Tears */}
          {isCrying && (
            <g fill="#7EC8E8" opacity="0.88">
              <ellipse cx="-26" cy={14 + ((frame * 1.6) % 24)} rx="3.5" ry="5.5" />
              <ellipse cx="26" cy={18 + ((frame * 1.6 + 10) % 24)} rx="3.5" ry="5.5" />
            </g>
          )}
        </g>
      </g>

      {/* 5. v9.8 Separated Q-Curve Arms (6% Darker Sleeve Shade + Air-Gap + Wrist Cuff + Underarm Seam) */}
      <g>
        {/* Right arm (viewer left) */}
        <path d={rArmD} fill="none" stroke={INK} strokeWidth={armW + 4.4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={rArmD} fill="none" stroke={armStrokeColor} strokeWidth={armW} strokeLinecap="round" strokeLinejoin="round" />
        {isShortSleeve ? (
          <path
            d={`M ${rShX} ${shY.toFixed(1)} L ${(rShX + (targetR.elX - rShX) * 0.48).toFixed(1)} ${(shY + (targetR.elY - shY) * 0.48).toFixed(1)}`}
            fill="none"
            stroke={sleeveShade}
            strokeWidth={armW + 1.2}
            strokeLinecap="butt"
          />
        ) : (
          <line
            x1={(targetR.wrX - 5).toFixed(1)}
            y1={(targetR.wrY - 2).toFixed(1)}
            x2={(targetR.wrX + 5).toFixed(1)}
            y2={(targetR.wrY - 2).toFixed(1)}
            stroke={INK}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        )}
        {targetR.wrY < shY - 10 && (
          <path d={`M ${targetR.elX.toFixed(1)} ${targetR.elY.toFixed(1)} L ${targetR.wrX.toFixed(1)} ${targetR.wrY.toFixed(1)}`} fill="none" stroke={cfg.skinTone} strokeWidth={armW - 1.5} strokeLinecap="round" />
        )}
        <circle cx={targetR.wrX} cy={targetR.wrY} r={armW * 0.54} fill={cfg.skinTone} stroke={INK} strokeWidth="2.1" />

        {/* Left arm (viewer right) */}
        <path d={lArmD} fill="none" stroke={INK} strokeWidth={armW + 4.4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={lArmD} fill="none" stroke={armStrokeColor} strokeWidth={armW} strokeLinecap="round" strokeLinejoin="round" />
        {isShortSleeve ? (
          <path
            d={`M ${lShX} ${shY.toFixed(1)} L ${(lShX + (targetL.elX - lShX) * 0.48).toFixed(1)} ${(shY + (targetL.elY - shY) * 0.48).toFixed(1)}`}
            fill="none"
            stroke={sleeveShade}
            strokeWidth={armW + 1.2}
            strokeLinecap="butt"
          />
        ) : (
          <line
            x1={(targetL.wrX - 5).toFixed(1)}
            y1={(targetL.wrY - 2).toFixed(1)}
            x2={(targetL.wrX + 5).toFixed(1)}
            y2={(targetL.wrY - 2).toFixed(1)}
            stroke={INK}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        )}
        {/* Expensive wristwatch on Sohel */}
        {cfg.wristwatch && (
          <rect
            x={(targetL.wrX - 5.5).toFixed(1)}
            y={(targetL.wrY - 5).toFixed(1)}
            width="11"
            height="5.5"
            rx="1.5"
            fill="#E5BE5C"
            stroke={INK}
            strokeWidth="1.5"
          />
        )}
        {targetL.wrY < shY - 10 && (
          <path d={`M ${targetL.elX.toFixed(1)} ${targetL.elY.toFixed(1)} L ${targetL.wrX.toFixed(1)} ${targetL.wrY.toFixed(1)}`} fill="none" stroke={cfg.skinTone} strokeWidth={armW - 1.5} strokeLinecap="round" />
        )}
        <circle cx={targetL.wrX} cy={targetL.wrY} r={armW * 0.54} fill={cfg.skinTone} stroke={INK} strokeWidth="2.1" />

        {/* Re-drawn crisp underarm torso seam lines below rounded shoulder cap */}
        <g transform={`translate(0, ${(breathY + upperDrop).toFixed(2)})`} stroke={INK} strokeWidth="2.3" strokeLinecap="round">
          <line x1={isFemale ? -18.2 : -21.2} y1="-134" x2={isFemale ? -19.0 : -22.0} y2={torsoBottomY} />
          <line x1={isFemale ? 18.2 : 21.2} y1="-134" x2={isFemale ? 19.0 : 22.0} y2={torsoBottomY} />
        </g>
      </g>

      {/* Animated Rice Morsel during Eating */}
      {showRiceMorsel && (
        <g transform={`translate(${targetR.wrX.toFixed(1)}, ${(targetR.wrY - 5).toFixed(1)})`}>
          <ellipse cx="0" cy="0" rx="6" ry="4.4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
        </g>
      )}

      {/* FK-Locked Handheld Prop */}
      {activePropKind &&
        renderProp(
          activePropKind,
          activePropHand === 'left' ? targetL.wrX : targetR.wrX,
          activePropHand === 'left' ? targetL.wrY : targetR.wrY
        )}
    </g>
  );
};
