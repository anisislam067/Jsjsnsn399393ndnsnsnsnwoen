import React, { useMemo } from 'react';
import { CHAR_SVG_DATA } from './charSvgData';

export type Expression = 'normal' | 'happy' | 'upset' | 'sad' | 'angry' | 'surprised';
export type Pose =
  | 'stand'
  | 'walk'
  | 'sit'
  | 'sew'
  | 'sit_piri'
  | 'pray_sit'
  | 'kneel'
  | 'sit_floor'
  | 'fall_floor'
  | 'lie_floor'
  | 'phone'
  | 'raise'
  | 'wave'
  | 'talkPose'
  | 'head_down'
  | 'wipe_eyes'
  | 'bow_salam'
  | 'cough';

export type HoldProp =
  | 'none'
  | 'cloth_bag'
  | 'eggs_lau'
  | 'deed_paper'
  | 'umbrella'
  | 'bangles_box'
  | 'tea_cup';

export interface CharacterSpec {
  id: string;
  x: number;
  y: number;
  fromX?: number;
  fromY?: number;
  scale?: number;
  flipX?: boolean;
  expression?: Expression;
  pose?: Pose;
  talking?: boolean;
  silentTalking?: boolean;
  tears?: boolean;
  holdProp?: HoldProp;
  label?: string;
}

const ALL_MOUTH_IDS = [
  'mouth-normal',
  'mouth-neutral',
  'mouth-happy',
  'mouth-smile',
  'mouth-upset',
  'mouth-sad',
  'mouth-angry',
  'mouth-surprised',
  'mouth-talk-small',
  'mouth-talk-med',
  'mouth-talk-wide',
  'mouth-talk-big',
  'mouth-talk-half',
  'mouth-talk-round',
  'mouth-talk-1',
  'mouth-talk-2',
  'mouth-open',
] as const;

const ALL_HIDDEN_OVERLAY_IDS = [
  'scene-bg',
  'bg-white-rect',
  'happy-cheeks',
  'gloomy-forehead-overlay',
  'angry-red-overlay',
  'angry-frown-lines',
  'angry-vein-group',
  'surprise-ticks-group',
  'eye-surprised-l',
  'eye-surprised-r',
  'pupil-surprised-l',
  'pupil-surprised-r',
  'sad-water-left',
  'sad-water-right',
  'tears-group',
  'tear-left',
  'tear-right',
  'piri-stool',
  'seated-legs',
  'phone-prop',
  'phone-waves',
  'eyes-closed',
] as const;

function sanitizeSvg(raw: string): string {
  return raw
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<animate[\s\S]*?(?:\/>|<\/animate>)/gi, '')
    .replace(/<animateTransform[\s\S]*?(?:\/>|<\/animateTransform>)/gi, '')
    .replace(/<animateMotion[\s\S]*?(?:\/>|<\/animateMotion>)/gi, '')
    .replace(/<set[\s\S]*?(?:\/>|<\/set>)/gi, '');
}

function extractIds(svg: string): Set<string> {
  const ids = new Set<string>();
  const re = /\bid=["']([^"']+)["']/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(svg)) !== null) {
    ids.add(m[1]);
  }
  return ids;
}

function scopeSvg(cleanSvg: string, prefix: string): { inner: string; viewBox: string } {
  const vbMatch = cleanSvg.match(/viewBox=["']([^"']+)["']/i);
  const viewBox = vbMatch ? vbMatch[1] : '0 0 400 500';
  const bodyMatch = cleanSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  let inner = bodyMatch ? bodyMatch[1] : cleanSvg;
  inner = inner
    .replace(/\bid=(["'])([^"']+)\1/g, (_, q, id) => `id=${q}${prefix}_${id}${q}`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}_${id})`)
    .replace(/(xlink:href|href)=(["'])#([^"']+)\2/g, (_, attr, q, id) => `${attr}=${q}#${prefix}_${id}${q}`);
  return { inner, viewBox };
}

// Extract balanced <g id="...">...</g> subtree from cleanSvg
function extractGroupBlock(svg: string, groupId: string): string | null {
  const openRe = new RegExp(`<g\\b[^>]*\\bid=["']${groupId}["'][^>]*>`, 'i');
  const m = openRe.exec(svg);
  if (!m) return null;
  const start = m.index;
  let pos = start + m[0].length;
  let depth = 1;
  const tagRe = /<\/?g\b[^>]*>/gi;
  tagRe.lastIndex = pos;
  let tm: RegExpExecArray | null;
  while ((tm = tagRe.exec(svg)) !== null) {
    const tag = tm[0];
    if (tag.startsWith('</')) {
      depth -= 1;
      if (depth === 0) {
        return svg.slice(start, tm.index + tag.length);
      }
    } else if (!tag.endsWith('/>')) {
      depth += 1;
    }
  }
  return null;
}

// Remove nested child groups (like forearm/hand/phone) so top-most joint pivot is exact
function stripChildGroups(block: string, excludeIds: string[]): string {
  let out = block;
  for (const ex of excludeIds) {
    const sub = extractGroupBlock(out, ex);
    if (sub) {
      out = out.replace(sub, '');
    }
  }
  return out;
}

// Extract exact top-joint pivot (shoulder / elbow / hip) directly from SVG primitives
function detectTopJoint(
  svg: string,
  groupId: string,
  excludeChildIds: string[],
  fallback: [number, number]
): [number, number] {
  const block = extractGroupBlock(svg, groupId);
  if (!block) return fallback;
  const own = stripChildGroups(block, excludeChildIds);
  const pts: Array<[number, number]> = [];

  // <line x1 y1 x2 y2>
  const lineRe = /<line\b([^>]+)>/gi;
  let lm: RegExpExecArray | null;
  while ((lm = lineRe.exec(own)) !== null) {
    const attrs = lm[1];
    const x1 = parseFloat(attrs.match(/\bx1=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    const y1 = parseFloat(attrs.match(/\by1=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    const x2 = parseFloat(attrs.match(/\bx2=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    const y2 = parseFloat(attrs.match(/\by2=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    if (!Number.isNaN(x1) && !Number.isNaN(y1)) pts.push([x1, y1]);
    if (!Number.isNaN(x2) && !Number.isNaN(y2)) pts.push([x2, y2]);
  }

  // <rect x y width height>
  const rectRe = /<rect\b([^>]+)>/gi;
  let rm: RegExpExecArray | null;
  while ((rm = rectRe.exec(own)) !== null) {
    const attrs = rm[1];
    const x = parseFloat(attrs.match(/\bx=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    const y = parseFloat(attrs.match(/\by=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    const w = parseFloat(attrs.match(/\bwidth=["']([^"']+)["']/i)?.[1] ?? '0');
    if (!Number.isNaN(x) && !Number.isNaN(y)) pts.push([x + w / 2, y + 2]);
  }

  // <path d="M x y ..."> — sample absolute M/L/C/Q endpoints
  const pathRe = /<path\b[^>]*\bd=["']([^"']+)["']/gi;
  let pm: RegExpExecArray | null;
  while ((pm = pathRe.exec(own)) !== null) {
    const d = pm[1];
    const cmdRe = /([ML])\s*(-?\d*\.?\d+)[\s,]+(-?\d*\.?\d+)/g;
    let cm: RegExpExecArray | null;
    while ((cm = cmdRe.exec(d)) !== null) {
      const x = parseFloat(cm[2]);
      const y = parseFloat(cm[3]);
      if (!Number.isNaN(x) && !Number.isNaN(y)) pts.push([x, y]);
    }
  }

  // <circle cx cy> / <ellipse cx cy>
  const cirRe = /<(?:circle|ellipse)\b([^>]+)>/gi;
  let cim: RegExpExecArray | null;
  while ((cim = cirRe.exec(own)) !== null) {
    const attrs = cim[1];
    const cx = parseFloat(attrs.match(/\bcx=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    const cy = parseFloat(attrs.match(/\bcy=["']([^"']+)["']/i)?.[1] ?? 'NaN');
    if (!Number.isNaN(cx) && !Number.isNaN(cy)) pts.push([cx, cy]);
  }

  if (pts.length === 0) return fallback;
  const minY = Math.min(...pts.map((p) => p[1]));
  const topPts = pts.filter((p) => p[1] <= minY + 6);
  const avgX = topPts.reduce((s, p) => s + p[0], 0) / topPts.length;
  return [avgX, minY + 1.5];
}

function rotatePoint(
  px: number,
  py: number,
  cx: number,
  cy: number,
  deg: number
): [number, number] {
  const rad = (deg * Math.PI) / 180;
  const dx = px - cx;
  const dy = py - cy;
  return [
    cx + dx * Math.cos(rad) - dy * Math.sin(rad),
    cy + dx * Math.sin(rad) + dy * Math.cos(rad),
  ];
}

interface RigJoints {
  cx: number;
  head: [number, number];
  torso: [number, number];
  rShoulder: [number, number];
  rElbow: [number, number];
  lShoulder: [number, number];
  lElbow: [number, number];
  rLeg: [number, number];
  lLeg: [number, number];
  rForearmNested: boolean;
  lForearmNested: boolean;
}

function extractRigJoints(cleanSvg: string, cx: number, feetY: number): RigJoints {
  const rArmBlock = extractGroupBlock(cleanSvg, 'arm-right') ?? '';
  const lArmBlock = extractGroupBlock(cleanSvg, 'arm-left') ?? '';
  const rForearmNested = /\bid=["']forearm-right["']/i.test(rArmBlock);
  const lForearmNested = /\bid=["']forearm-left["']/i.test(lArmBlock);

  const rShoulder = detectTopJoint(
    cleanSvg,
    'arm-right',
    ['forearm-right', 'hand-right', 'phone-prop', 'phone-waves'],
    [cx - 27, feetY - 210]
  );
  const rElbow = detectTopJoint(
    cleanSvg,
    'forearm-right',
    ['hand-right', 'phone-prop', 'phone-waves'],
    [rShoulder[0] - 8, rShoulder[1] + 44]
  );
  const lShoulder = detectTopJoint(
    cleanSvg,
    'arm-left',
    ['forearm-left', 'hand-left'],
    [cx + 27, feetY - 210]
  );
  const lElbow = detectTopJoint(
    cleanSvg,
    'forearm-left',
    ['hand-left'],
    [lShoulder[0] + 8, lShoulder[1] + 44]
  );
  const rLeg = detectTopJoint(cleanSvg, 'leg-right', [], [cx - 12, feetY - 78]);
  const lLeg = detectTopJoint(cleanSvg, 'leg-left', [], [cx + 12, feetY - 78]);

  return {
    cx,
    head: [cx, rShoulder[1] - 12],
    torso: [cx, (rLeg[1] + lLeg[1]) / 2 - 8],
    rShoulder,
    rElbow,
    lShoulder,
    lElbow,
    rLeg,
    lLeg,
    rForearmNested,
    lForearmNested,
  };
}

function pickExistingId(existingIds: Set<string>, candidates: string[]): string | null {
  for (const c of candidates) {
    if (existingIds.has(c)) {
      return c;
    }
  }
  return null;
}

function chooseSingleMouth(
  existingIds: Set<string>,
  expression: Expression,
  isTalking: boolean,
  frame: number
): string | null {
  if (isTalking) {
    const phase = Math.floor(frame / 3) % 4;
    if (phase === 0) {
      return pickExistingId(existingIds, [
        'mouth-normal',
        'mouth-neutral',
        'mouth-happy',
        'mouth-talk-small',
      ]);
    }
    if (phase === 1) {
      return pickExistingId(existingIds, [
        'mouth-talk-small',
        'mouth-talk-half',
        'mouth-talk-1',
        'mouth-talk-med',
        'mouth-normal',
      ]);
    }
    if (phase === 2) {
      return pickExistingId(existingIds, [
        'mouth-talk-med',
        'mouth-talk-round',
        'mouth-talk-2',
        'mouth-talk-wide',
        'mouth-talk-small',
        'mouth-normal',
      ]);
    }
    return pickExistingId(existingIds, [
      'mouth-talk-wide',
      'mouth-talk-big',
      'mouth-talk-round',
      'mouth-talk-2',
      'mouth-talk-med',
      'mouth-normal',
    ]);
  }

  switch (expression) {
    case 'happy':
      return pickExistingId(existingIds, ['mouth-happy', 'mouth-smile', 'mouth-normal', 'mouth-neutral']);
    case 'upset':
      return pickExistingId(existingIds, ['mouth-upset', 'mouth-sad', 'mouth-normal', 'mouth-neutral']);
    case 'sad':
      return pickExistingId(existingIds, ['mouth-sad', 'mouth-upset', 'mouth-normal', 'mouth-neutral']);
    case 'angry':
      return pickExistingId(existingIds, ['mouth-angry', 'mouth-upset', 'mouth-sad', 'mouth-normal']);
    case 'surprised':
      return pickExistingId(existingIds, [
        'mouth-surprised',
        'mouth-open',
        'mouth-talk-small',
        'mouth-normal',
      ]);
    default:
      return pickExistingId(existingIds, ['mouth-normal', 'mouth-neutral', 'mouth-happy']);
  }
}

export const BehindPropOverlay: React.FC<{
  prop: HoldProp;
  x: number;
  y: number;
  scale: number;
  flipX: boolean;
  headTopY: number;
  feetY: number;
  bodyY: number;
}> = ({ prop, x, y, scale, flipX, headTopY, feetY, bodyY }) => {
  if (prop !== 'umbrella') return null;
  const dir = flipX ? -1 : 1;
  const topY = y - (feetY - headTopY) * scale + bodyY * scale - 24 * scale;
  return (
    <g transform={`translate(${x}, ${topY}) scale(${dir * scale}, ${scale})`}>
      <line x1={18} y1={-4} x2={18} y2={162} stroke="#3A2416" strokeWidth={5} strokeLinecap="round" />
      <path d="M 18 162 C 18 176, 4 176, 4 164" fill="none" stroke="#3A2416" strokeWidth={5} strokeLinecap="round" />
      <path
        d="M -78 24 C -58 -36, 94 -36, 114 24 C 86 12, 54 14, 18 24 C -18 14, -50 12, -78 24 Z"
        fill="#2C3540"
        stroke="#1C1410"
        strokeWidth={4}
      />
      <path d="M 18 -20 L 18 24 M -32 -12 L -26 18 M 68 -12 L 62 18" stroke="#4F5B69" strokeWidth={2.5} />
    </g>
  );
};

const FrontPropOverlay: React.FC<{
  prop: HoldProp;
  x: number;
  y: number;
  scale: number;
  flipX: boolean;
  bodyY: number;
}> = ({ prop, x, y, scale, flipX, bodyY }) => {
  if (!prop || prop === 'none' || prop === 'umbrella') return null;
  const dir = flipX ? -1 : 1;
  const baseY = y + bodyY * scale;

  if (prop === 'cloth_bag') {
    return (
      <g transform={`translate(${x + dir * 42 * scale}, ${baseY - 122 * scale}) scale(${scale})`}>
        <path d="M -16 -18 C -16 -38, 16 -38, 16 -18" fill="none" stroke="#3A2416" strokeWidth={4} />
        <rect x={-26} y={-18} width={52} height={58} rx={10} fill="#9D6C43" stroke="#3A2416" strokeWidth={3.5} />
        <line x1={-26} y1={4} x2={26} y2={4} stroke="#6E4728" strokeWidth={3} />
        <line x1={-26} y1={20} x2={26} y2={20} stroke="#6E4728" strokeWidth={3} />
      </g>
    );
  }
  if (prop === 'eggs_lau') {
    return (
      <g transform={`translate(${x + dir * 44 * scale}, ${baseY - 134 * scale}) scale(${scale})`}>
        <path
          d="M -6 -24 C -16 -18, -14 -4, -18 8 C -26 24, -16 46, 0 46 C 16 46, 26 24, 18 8 C 14 -4, 16 -18, 6 -24 Z"
          fill="#8FAF5B"
          stroke="#3A2416"
          strokeWidth={3.5}
        />
        <path d="M 0 -24 C 2 -32, 8 -34, 12 -30" fill="none" stroke="#4D662A" strokeWidth={3} strokeLinecap="round" />
        <ellipse cx={-28} cy={18} rx={16} ry={18} fill="#E7D1A6" stroke="#3A2416" strokeWidth={3} />
        <ellipse cx={-33} cy={8} rx={6} ry={8} fill="#FFF7E4" stroke="#3A2416" strokeWidth={2} />
        <ellipse cx={-22} cy={9} rx={6} ry={8} fill="#FFF7E4" stroke="#3A2416" strokeWidth={2} />
      </g>
    );
  }
  if (prop === 'deed_paper') {
    return (
      <g transform={`translate(${x + dir * 32 * scale}, ${baseY - 165 * scale}) scale(${scale})`}>
        <rect x={-18} y={-24} width={38} height={50} rx={3} fill="#FAF1DA" stroke="#3A2416" strokeWidth={3} />
        <rect x={-12} y={-18} width={26} height={8} fill="#C28D44" opacity={0.7} />
        <line x1={-12} y1={-4} x2={14} y2={-4} stroke="#6E5238" strokeWidth={2} />
        <line x1={-12} y1={4} x2={12} y2={4} stroke="#6E5238" strokeWidth={2} />
        <circle cx={6} cy={15} r={5} fill="#B83227" opacity={0.8} />
      </g>
    );
  }
  if (prop === 'bangles_box') {
    return (
      <g transform={`translate(${x + dir * 34 * scale}, ${baseY - 158 * scale}) scale(${scale})`}>
        <rect x={-20} y={-12} width={40} height={24} rx={5} fill="#8C2323" stroke="#3A2416" strokeWidth={3} />
        <circle cx={-6} cy={0} r={7} fill="none" stroke="#F5B301" strokeWidth={3.5} />
        <circle cx={6} cy={0} r={7} fill="none" stroke="#F5B301" strokeWidth={3.5} />
      </g>
    );
  }
  if (prop === 'tea_cup') {
    return (
      <g transform={`translate(${x + dir * 30 * scale}, ${baseY - 164 * scale}) scale(${scale})`}>
        <rect x={-9} y={-10} width={18} height={20} rx={3} fill="#F5ECD8" stroke="#3A2416" strokeWidth={2.5} />
        <rect x={-7} y={-5} width={14} height={11} fill="#A35A24" />
        <path d="M -3 -14 C -5 -20, 1 -22, -1 -28" fill="none" stroke="#FFF6E5" strokeWidth={2} opacity={0.7} />
      </g>
    );
  }
  return null;
};

export const RiggedCharacter: React.FC<{
  spec: CharacterSpec;
  instanceKey: string;
  frame: number;
  shotProgress: number;
  isTalkingNow: boolean;
}> = ({ spec, instanceKey, frame, shotProgress, isTalkingNow }) => {
  const meta = CHAR_SVG_DATA[spec.id] || CHAR_SVG_DATA['shihab22'];
  const rawSvg = CHAR_SVG_DATA[spec.id]?.svg || CHAR_SVG_DATA['shihab22']?.svg || '';

  const prefix = `c_${instanceKey.replace(/[^a-zA-Z0-9_]/g, '_')}`;
  const cx = meta?.centerX ?? 200;
  const feetY = meta?.feetY ?? 448;
  const headTopY = meta?.headTopY ?? 72;

  const { inner, viewBox, existingIds, joints } = useMemo(() => {
    const clean = sanitizeSvg(rawSvg);
    const ids = extractIds(clean);
    const scoped = scopeSvg(clean, prefix);
    const detected = extractRigJoints(clean, cx, feetY);
    return { ...scoped, existingIds: ids, joints: detected };
  }, [rawSvg, prefix, cx, feetY]);

  const scale = spec.scale ?? 0.62;
  const flipX = Boolean(spec.flipX);
  const pose: Pose = spec.pose ?? 'stand';
  const expression: Expression = spec.expression ?? 'normal';
  const talking = Boolean(isTalkingNow || spec.talking || spec.silentTalking);
  const showTears = Boolean(spec.tears);

  const curX =
    spec.fromX !== undefined ? spec.fromX + (spec.x - spec.fromX) * shotProgress : spec.x;
  const curY =
    spec.fromY !== undefined ? spec.fromY + (spec.y - spec.fromY) * shotProgress : spec.y;

  const isWalking = pose === 'walk';
  const walkCycle = frame * 0.42;
  const legL = isWalking ? Math.sin(walkCycle) * 18 : 0;
  const legR = isWalking ? -Math.sin(walkCycle) * 18 : 0;
  const walkArmL = isWalking ? -Math.sin(walkCycle) * 14 : 0;
  const walkArmR = isWalking ? Math.sin(walkCycle) * 14 : 0;

  let bodyY = isWalking ? Math.abs(Math.sin(walkCycle)) * -6 : Math.sin(frame / 22) * 1.4;
  let wholeBodyRot = 0; // Used for true collapse (`fall_floor`) & lying flat (`lie_floor`)!
  let torsoRot = 0;
  let headRot = talking ? Math.sin(frame * 0.35) * 2.2 : Math.sin(frame * 0.08) * 1.0;
  let rShoulderRot = walkArmR;
  let rElbowRot = isWalking ? -10 : 0;
  let lShoulderRot = walkArmL;
  let lElbowRot = isWalking ? 10 : 0;

  // SAFE, ANATOMICALLY CONNECTED GESTURE ANGLES (NEVER over-rotate or detach forearms!)
  if (pose === 'sit' || pose === 'sew') {
    bodyY = 24;
    if (pose === 'sew') {
      rShoulderRot = 16 + Math.sin(frame * 0.45) * 5;
      rElbowRot = -22;
      lShoulderRot = -16 + Math.cos(frame * 0.45) * 5;
      lElbowRot = 22;
      headRot = 4;
    }
  } else if (pose === 'sit_piri' || pose === 'pray_sit') {
    bodyY = 44;
    torsoRot = 0;
    headRot = pose === 'pray_sit' ? 3 : 0;
    rShoulderRot = -12;
    rElbowRot = -18;
    lShoulderRot = 12;
    lElbowRot = 18;
  } else if (pose === 'kneel' || pose === 'sit_floor') {
    bodyY = 44;
    torsoRot = 0;
    headRot = expression === 'sad' ? 4 : 1.5;
  } else if (pose === 'fall_floor') {
    // True animated dizzy stagger -> gravity collapse onto the floor!
    if (shotProgress < 0.25) {
      const p = shotProgress / 0.25;
      wholeBodyRot = -14 * Math.sin(p * Math.PI * 0.5);
      headRot = 7 * p;
      rShoulderRot = 24 * p;
      lShoulderRot = -20 * p;
    } else if (shotProgress < 0.72) {
      const p = (shotProgress - 0.25) / 0.47;
      const easeFall = p * p;
      wholeBodyRot = -14 - 70 * easeFall; // Drops smoothly from -14deg to -84deg flat on floor!
      bodyY = 8 * easeFall;
      headRot = 5;
      rShoulderRot = 24 + 14 * easeFall;
      lShoulderRot = -20 + 8 * easeFall;
    } else {
      const p = (shotProgress - 0.72) / 0.28;
      wholeBodyRot = -84 + Math.sin(p * Math.PI) * 3; // Gentle floor impact settle
      bodyY = 8;
      headRot = 4;
      rShoulderRot = 32;
      lShoulderRot = -12;
    }
  } else if (pose === 'lie_floor') {
    // Collapsed flat horizontally on the cement floor (head clearly visible, limp left side!)
    wholeBodyRot = -84;
    bodyY = 8;
    torsoRot = 0;
    headRot = 3 + Math.sin(frame * 0.09) * 0.9;
    rShoulderRot = 22;
    rElbowRot = -14;
    lShoulderRot = -10;
    lElbowRot = 6;
  } else if (pose === 'phone') {
    // Natural inward bend toward ear — exact extracted elbow pivot keeps arm 100% connected!
    rShoulderRot = 28;
    rElbowRot = 148;
  } else if (pose === 'raise') {
    rShoulderRot = 34;
    rElbowRot = -24;
  } else if (pose === 'wave') {
    rShoulderRot = 38;
    rElbowRot = 110 + Math.sin(frame * 0.45) * 12;
  } else if (pose === 'talkPose') {
    rShoulderRot = 14 + Math.sin(frame * 0.32) * 5;
    rElbowRot = -18 - Math.sin(frame * 0.32) * 4;
    lShoulderRot = -12 - Math.sin(frame * 0.28) * 5;
    lElbowRot = 16 + Math.sin(frame * 0.28) * 4;
  } else if (pose === 'head_down') {
    headRot = 6;
    torsoRot = 2.5;
  } else if (pose === 'wipe_eyes') {
    headRot = 5;
    rShoulderRot = 26;
    rElbowRot = 140 + Math.sin(frame * 0.38) * 5;
  } else if (pose === 'bow_salam') {
    torsoRot = 16;
    headRot = 8;
    rShoulderRot = -18;
    rElbowRot = -16;
    lShoulderRot = 18;
    lElbowRot = 16;
  } else if (pose === 'cough') {
    torsoRot = 4 + Math.sin(frame * 0.85) * 2.5;
    headRot = 5;
    rShoulderRot = 22;
    rElbowRot = 132;
  }

  const chosenMouth = chooseSingleMouth(existingIds, expression, talking, frame);

  // Natural blink every ~3.4s
  const blinkMod = (frame + spec.id.charCodeAt(0) * 13) % 102;
  const isBlinking = blinkMod >= 97 && blinkMod <= 100;

  const sel = (id: string) => `#${prefix}_${id}`;
  const hideMouthRules = ALL_MOUTH_IDS.map((m) => `${sel(m)}`).join(', ');
  const hideOverlayRules = ALL_HIDDEN_OVERLAY_IDS.map((o) => `${sel(o)}`).join(', ');

  const extraRules: string[] = [];
  if (chosenMouth) {
    extraRules.push(`${sel(chosenMouth)} { display: inline !important; }`);
  }

  if (expression === 'happy' && existingIds.has('happy-cheeks')) {
    extraRules.push(`${sel('happy-cheeks')} { display: inline !important; }`);
  }
  if (expression === 'upset' && existingIds.has('gloomy-forehead-overlay')) {
    extraRules.push(`${sel('gloomy-forehead-overlay')} { display: inline !important; }`);
  }
  if (expression === 'angry') {
    if (existingIds.has('angry-red-overlay')) {
      extraRules.push(`${sel('angry-red-overlay')} { display: inline !important; }`);
    }
    if (existingIds.has('angry-vein-group')) {
      extraRules.push(`${sel('angry-vein-group')} { display: inline !important; }`);
    }
    if (existingIds.has('angry-frown-lines')) {
      extraRules.push(`${sel('angry-frown-lines')} { display: inline !important; }`);
    }
  }
  if (expression === 'surprised') {
    for (const sid of [
      'eye-surprised-l',
      'eye-surprised-r',
      'pupil-surprised-l',
      'pupil-surprised-r',
      'surprise-ticks-group',
    ]) {
      if (existingIds.has(sid)) {
        extraRules.push(`${sel(sid)} { display: inline !important; }`);
      }
    }
  }
  if (showTears) {
    for (const tid of ['sad-water-left', 'sad-water-right', 'tears-group', 'tear-left', 'tear-right']) {
      if (existingIds.has(tid)) {
        extraRules.push(`${sel(tid)} { display: inline !important; opacity: 1 !important; }`);
      }
    }
  }

  if (isBlinking) {
    if (existingIds.has('eyelid-left') && existingIds.has('eyelid-right')) {
      extraRules.push(
        `${sel('eyelid-left')}, ${sel('eyelid-right')} { display: inline !important; opacity: 1 !important; }`
      );
    } else if (existingIds.has('eyes-closed')) {
      extraRules.push(`${sel('eyes-closed')} { display: inline !important; }`);
    }
  } else {
    if (existingIds.has('eyelid-left')) {
      extraRules.push(`${sel('eyelid-left')} { display: none !important; }`);
    }
    if (existingIds.has('eyelid-right')) {
      extraRules.push(`${sel('eyelid-right')} { display: none !important; }`);
    }
  }

  if (pose === 'phone') {
    if (existingIds.has('phone-prop')) {
      extraRules.push(`${sel('phone-prop')} { display: inline !important; opacity: 1 !important; }`);
    }
    if (talking && existingIds.has('phone-waves')) {
      extraRules.push(`${sel('phone-waves')} { display: inline !important; opacity: 1 !important; }`);
    }
  }

  // Leg & shadow handling by pose
  if (pose === 'sit_piri') {
    if (existingIds.has('standing-legs')) extraRules.push(`${sel('standing-legs')} { display: none !important; }`);
    if (existingIds.has('leg-left')) extraRules.push(`${sel('leg-left')} { display: none !important; }`);
    if (existingIds.has('leg-right')) extraRules.push(`${sel('leg-right')} { display: none !important; }`);
    if (existingIds.has('seated-legs')) extraRules.push(`${sel('seated-legs')} { display: inline !important; }`);
    if (existingIds.has('piri-stool')) extraRules.push(`${sel('piri-stool')} { display: inline !important; }`);
  } else if (pose === 'pray_sit' || pose === 'kneel' || pose === 'sit_floor') {
    if (existingIds.has('standing-legs')) extraRules.push(`${sel('standing-legs')} { display: none !important; }`);
    if (existingIds.has('leg-left')) extraRules.push(`${sel('leg-left')} { display: none !important; }`);
    if (existingIds.has('leg-right')) extraRules.push(`${sel('leg-right')} { display: none !important; }`);
    if (existingIds.has('seated-legs')) extraRules.push(`${sel('seated-legs')} { display: inline !important; }`);
    if (existingIds.has('shadow-ellipse')) extraRules.push(`${sel('shadow-ellipse')} { display: none !important; }`);
  } else if (pose === 'sit' || pose === 'sew') {
    if (existingIds.has('shadow-ellipse')) extraRules.push(`${sel('shadow-ellipse')} { display: none !important; }`);
    extraRules.push(
      `${sel('leg-left')}, ${sel('leg-right')} { transform-origin: ${joints.cx}px ${joints.rLeg[1].toFixed(1)}px; transform: scaleY(0.56); }`
    );
  } else if (pose === 'fall_floor' || pose === 'lie_floor') {
    if (existingIds.has('shadow-ellipse')) extraRules.push(`${sel('shadow-ellipse')} { display: none !important; }`);
  }

  // Compute exact forearm CSS (works seamlessly whether forearm is nested OR sibling!)
  let rForearmCss = '';
  if (joints.rForearmNested) {
    rForearmCss = `${sel('forearm-right')} { transform-origin: ${joints.rElbow[0].toFixed(1)}px ${joints.rElbow[1].toFixed(1)}px; transform: rotate(${rElbowRot.toFixed(2)}deg); }`;
  } else {
    const [rx, ry] = rotatePoint(
      joints.rElbow[0],
      joints.rElbow[1],
      joints.rShoulder[0],
      joints.rShoulder[1],
      rShoulderRot
    );
    const dx = rx - joints.rElbow[0];
    const dy = ry - joints.rElbow[1];
    rForearmCss = `${sel('forearm-right')} { transform-origin: ${joints.rElbow[0].toFixed(1)}px ${joints.rElbow[1].toFixed(1)}px; transform: translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${(rShoulderRot + rElbowRot).toFixed(2)}deg); }`;
  }

  let lForearmCss = '';
  if (joints.lForearmNested) {
    lForearmCss = `${sel('forearm-left')} { transform-origin: ${joints.lElbow[0].toFixed(1)}px ${joints.lElbow[1].toFixed(1)}px; transform: rotate(${lElbowRot.toFixed(2)}deg); }`;
  } else {
    const [lx, ly] = rotatePoint(
      joints.lElbow[0],
      joints.lElbow[1],
      joints.lShoulder[0],
      joints.lShoulder[1],
      lShoulderRot
    );
    const dx = lx - joints.lElbow[0];
    const dy = ly - joints.lElbow[1];
    lForearmCss = `${sel('forearm-left')} { transform-origin: ${joints.lElbow[0].toFixed(1)}px ${joints.lElbow[1].toFixed(1)}px; transform: translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${(lShoulderRot + lElbowRot).toFixed(2)}deg); }`;
  }

  const scopedCss = `
    #${prefix}_root, #${prefix}_root * { animation: none !important; transition: none !important; }
    ${hideMouthRules} { display: none !important; }
    ${hideOverlayRules} { display: none !important; }
    ${extraRules.join('\n')}
    ${sel('char-root')} { transform: translate(0px, ${bodyY.toFixed(2)}px); }
    ${sel('torso-group')} { transform-origin: ${joints.torso[0].toFixed(1)}px ${joints.torso[1].toFixed(1)}px; transform: rotate(${torsoRot.toFixed(2)}deg); }
    ${sel('head-group')}, ${sel('head-back-group')} { transform-origin: ${joints.head[0].toFixed(1)}px ${joints.head[1].toFixed(1)}px; transform: rotate(${headRot.toFixed(2)}deg); }
    ${sel('arm-right')} { transform-origin: ${joints.rShoulder[0].toFixed(1)}px ${joints.rShoulder[1].toFixed(1)}px; transform: rotate(${rShoulderRot.toFixed(2)}deg); }
    ${rForearmCss}
    ${sel('arm-left')} { transform-origin: ${joints.lShoulder[0].toFixed(1)}px ${joints.lShoulder[1].toFixed(1)}px; transform: rotate(${lShoulderRot.toFixed(2)}deg); }
    ${lForearmCss}
    ${sel('leg-right')} { transform-origin: ${joints.rLeg[0].toFixed(1)}px ${joints.rLeg[1].toFixed(1)}px; transform: rotate(${legR.toFixed(2)}deg); }
    ${sel('leg-left')} { transform-origin: ${joints.lLeg[0].toFixed(1)}px ${joints.lLeg[1].toFixed(1)}px; transform: rotate(${legL.toFixed(2)}deg); }
  `;

  const vbParts = viewBox.split(/\s+/).map(Number);
  const vbW = vbParts[2] || 400;
  const vbH = vbParts[3] || 500;
  const isLying = pose === 'lie_floor' || (pose === 'fall_floor' && shotProgress > 0.6);
  const tearDropOffset = (frame * 1.1) % 24;

  return (
    <g>
      <BehindPropOverlay
        prop={spec.holdProp ?? 'none'}
        x={curX}
        y={curY}
        scale={scale}
        flipX={flipX}
        headTopY={headTopY}
        feetY={feetY}
        bodyY={bodyY}
      />

      {/* Horizontal floor shadow when collapsed/lying on the floor */}
      {isLying && (
        <ellipse
          cx={curX - (flipX ? -105 : 105) * scale}
          cy={curY + 6}
          rx={135 * scale}
          ry={16 * scale}
          fill="#2B1C12"
          opacity={0.3}
        />
      )}

      {/* Folded kneeling/sitting lap fallback when rig lacks #seated-legs */}
      {(pose === 'pray_sit' || pose === 'sit_floor' || pose === 'kneel') &&
        !existingIds.has('seated-legs') && (
          <g
            transform={`translate(${curX.toFixed(2)}, ${curY.toFixed(2)}) scale(${(flipX ? -scale : scale).toFixed(4)}, ${scale.toFixed(4)})`}
          >
            <ellipse cx={0} cy={4} rx={58} ry={12} fill="#3A2416" opacity={0.25} />
            <path
              d="M -34 -34 C -54 -22, -56 -2, -26 2 L 26 2 C 56 -2, 54 -22, 34 -34 Z"
              fill="#5C748A"
              stroke="#3A2416"
              strokeWidth={4}
            />
            <path d="M -28 -10 Q 0 -2 28 -10" fill="none" stroke="#3A2416" strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={-34} cy={-4} rx={12} ry={6} fill="#7B5639" stroke="#3A2416" strokeWidth={3} />
            <ellipse cx={34} cy={-4} rx={12} ry={6} fill="#7B5639" stroke="#3A2416" strokeWidth={3} />
          </g>
        )}

      <g
        id={`${prefix}_root`}
        transform={`translate(${curX.toFixed(2)}, ${curY.toFixed(2)}) rotate(${(flipX ? -wholeBodyRot : wholeBodyRot).toFixed(2)}) scale(${(flipX ? -scale : scale).toFixed(4)}, ${scale.toFixed(4)}) translate(${-cx}, ${-feetY})`}
      >
        <style>{scopedCss}</style>
        <svg
          x={0}
          y={0}
          width={vbW}
          height={vbH}
          viewBox={viewBox}
          overflow="visible"
          dangerouslySetInnerHTML={{ __html: inner }}
        />
        {/* Guaranteed visible rolling teardrop overlay ONLY on explicit tears:true beats */}
        {showTears && (
          <g pointerEvents="none">
            <ellipse cx={cx - 24} cy={headTopY + 94} rx={5} ry={3} fill="#78B8E0" opacity={0.85} />
            <ellipse cx={cx + 24} cy={headTopY + 94} rx={5} ry={3} fill="#78B8E0" opacity={0.85} />
            <path
              d={`M ${cx - 24} ${headTopY + 96 + tearDropOffset} Q ${cx - 28} ${headTopY + 104 + tearDropOffset} ${cx - 24} ${headTopY + 107 + tearDropOffset} Q ${cx - 20} ${headTopY + 104 + tearDropOffset} ${cx - 24} ${headTopY + 96 + tearDropOffset} Z`}
              fill="#88C8EC"
              stroke="#3E7699"
              strokeWidth={1.5}
            />
            <path
              d={`M ${cx + 24} ${headTopY + 96 + ((tearDropOffset + 12) % 24)} Q ${cx + 20} ${headTopY + 104 + ((tearDropOffset + 12) % 24)} ${cx + 24} ${headTopY + 107 + ((tearDropOffset + 12) % 24)} Q ${cx + 28} ${headTopY + 104 + ((tearDropOffset + 12) % 24)} ${cx + 24} ${headTopY + 96 + ((tearDropOffset + 12) % 24)} Z`}
              fill="#88C8EC"
              stroke="#3E7699"
              strokeWidth={1.5}
            />
          </g>
        )}
      </g>

      <FrontPropOverlay
        prop={spec.holdProp ?? 'none'}
        x={curX}
        y={curY}
        scale={scale}
        flipX={flipX}
        bodyY={bodyY}
      />
    </g>
  );
};
