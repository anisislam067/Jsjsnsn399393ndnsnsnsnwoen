import React from 'react';
import { CHAR_SVG_DATA } from './charSvgData';

export type CharExpr = 'normal' | 'happy' | 'upset' | 'sad' | 'angry' | 'surprised';
export type CharPose =
  | 'stand'
  | 'walk'
  | 'sit'
  | 'sit_floor'
  | 'sit_bus'
  | 'phone_ear'
  | 'head_down'
  | 'wipe_eyes'
  | 'give_object'
  | 'receive_object';
export type CharLook = 'left' | 'right' | 'center';

export interface CharacterConfig {
  id: string;
  x: number;
  bottom: number;
  scale?: number;
  flipX?: boolean;
  expr?: CharExpr;
  pose?: CharPose;
  look?: CharLook;
  talking?: boolean;
  tears?: boolean;
  walkFromX?: number;
  walkToX?: number;
  objectProp?: 'money' | 'lock' | 'saree' | 'bag';
  clipRect?: { x: number; y: number; w: number; h: number };
}

interface Props {
  char: CharacterConfig;
  index: number;
  localFrame: number;
  shotDuration: number;
  globalFrame: number;
}

function scopeIds(svg: string, prefix: string): string {
  let out = svg.replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`);
  out = out.replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`);
  out = out.replace(/href="#([^"]+)"/g, `href="#${prefix}$1"`);
  return out;
}

function setDisplay(svg: string, prefix: string, id: string, show: boolean): string {
  const fullId = `${prefix}${id}`;
  const val = show ? 'inline' : 'none';
  const reStyle = new RegExp(`(id="${fullId}"[^>]*style=")[^"]*(")`, 'g');
  if (reStyle.test(svg)) {
    return svg.replace(reStyle, `$1display: ${val};$2`);
  }
  const reTag = new RegExp(`(id="${fullId}")`, 'g');
  return svg.replace(reTag, `$1 style="display: ${val};"`);
}

function setTransform(svg: string, prefix: string, id: string, transformVal: string): string {
  const fullId = `${prefix}${id}`;
  const reTr = new RegExp(`(id="${fullId}"[^>]*transform=")[^"]*(")`, 'g');
  if (reTr.test(svg)) {
    return svg.replace(reTr, `$1${transformVal}$2`);
  }
  const reTag = new RegExp(`(id="${fullId}")`, 'g');
  return svg.replace(reTag, `$1 transform="${transformVal}"`);
}

function setOpacity(svg: string, prefix: string, id: string, op: number): string {
  const fullId = `${prefix}${id}`;
  const reTag = new RegExp(`(id="${fullId}")`, 'g');
  return svg.replace(reTag, `$1 opacity="${op.toFixed(2)}"`);
}

export const LibraryCharacter: React.FC<Props> = ({
  char,
  index,
  localFrame,
  shotDuration,
  globalFrame,
}) => {
  const meta = CHAR_SVG_DATA[char.id] || CHAR_SVG_DATA.shihab22;
  const prefix = `c${index}_`;
  const shotProgress = Math.min(1, Math.max(0, localFrame / Math.max(1, shotDuration)));

  // Position interpolation for walking
  let curX = char.x;
  if (char.walkFromX !== undefined && char.walkToX !== undefined) {
    curX = char.walkFromX + (char.walkToX - char.walkFromX) * shotProgress;
  }

  const baseScale = 0.72 * (char.scale ?? 1);
  const pose = char.pose || 'stand';
  const expr = char.expr || 'normal';
  const showTears = Boolean(char.tears);

  let svg = scopeIds(meta.svg, prefix);

  // 1. Expressions (mouths & overlays)
  const allMouths = [
    'mouth-normal',
    'mouth-happy',
    'mouth-upset',
    'mouth-sad',
    'mouth-angry',
    'mouth-surprised',
    'mouth-talk-small',
    'mouth-talk-med',
    'mouth-talk-wide',
  ];
  for (const m of allMouths) {
    svg = setDisplay(svg, prefix, m, false);
  }

  if (char.talking) {
    const phase = Math.floor(globalFrame / 3) % 4;
    if (phase === 0) svg = setDisplay(svg, prefix, 'mouth-talk-small', true);
    else if (phase === 1) svg = setDisplay(svg, prefix, 'mouth-talk-med', true);
    else if (phase === 2) svg = setDisplay(svg, prefix, 'mouth-talk-wide', true);
    else svg = setDisplay(svg, prefix, `mouth-${expr === 'surprised' ? 'normal' : expr}`, true);
  } else {
    svg = setDisplay(svg, prefix, `mouth-${expr}`, true);
  }

  svg = setDisplay(svg, prefix, 'happy-cheeks', expr === 'happy');
  svg = setDisplay(svg, prefix, 'gloomy-forehead-overlay', expr === 'upset' || expr === 'sad');
  svg = setDisplay(svg, prefix, 'angry-red-overlay', expr === 'angry');
  svg = setDisplay(svg, prefix, 'angry-vein-group', expr === 'angry');
  svg = setDisplay(svg, prefix, 'surprise-ticks-group', expr === 'surprised');

  // 2. Tears strictly bound to char.tears + continuous dripping animation
  svg = setDisplay(svg, prefix, 'sad-water-left', showTears);
  svg = setDisplay(svg, prefix, 'sad-water-right', showTears);
  svg = setDisplay(svg, prefix, 'tears-group', showTears);
  if (showTears) {
    const pL = (globalFrame % 34) / 34;
    const pR = ((globalFrame + 17) % 34) / 34;
    const dropL = pL * pL * 38;
    const dropR = pR * pR * 38;
    const opL = pL < 0.15 ? pL / 0.15 : pL > 0.8 ? (1 - pL) / 0.2 : 1;
    const opR = pR < 0.15 ? pR / 0.15 : pR > 0.8 ? (1 - pR) / 0.2 : 1;
    svg = setTransform(svg, prefix, 'tear-left', `translate(0, ${dropL.toFixed(1)})`);
    svg = setTransform(svg, prefix, 'tear-right', `translate(0, ${dropR.toFixed(1)})`);
    svg = setOpacity(svg, prefix, 'tear-left', opL);
    svg = setOpacity(svg, prefix, 'tear-right', opR);
  }

  // 3. Eye-gaze toward active speaker
  const lookX = char.look === 'left' ? -3.5 : char.look === 'right' ? 3.5 : 0;
  const lookY = pose === 'head_down' ? 2.5 : 0;
  svg = setTransform(svg, prefix, 'pupil-left-wrap', `translate(${lookX.toFixed(2)}, ${lookY.toFixed(2)})`);
  svg = setTransform(svg, prefix, 'pupil-right-wrap', `translate(${lookX.toFixed(2)}, ${lookY.toFixed(2)})`);

  // 4. Blinking (suppressed during mid-shot 0.40..0.60)
  const inMidShot = shotProgress >= 0.40 && shotProgress <= 0.60;
  const blinkCycle = (globalFrame + index * 29) % 105;
  const isBlinking = !inMidShot && (blinkCycle === 0 || blinkCycle === 1 || blinkCycle === 2);
  if (isBlinking) {
    svg = setTransform(svg, prefix, 'eyelid-left', 'translate(0, 14)');
    svg = setTransform(svg, prefix, 'eyelid-right', 'translate(0, 14)');
  }

  // 5. Upright Natural Head Posture (0° default, <=0.4° idle, <=1.0° talking; 3.8° ONLY on grief poses)
  const headPivotX = meta.width === 420 ? 210 : 200;
  const headPivotY = meta.width === 420 ? 210 : 224;
  let headRot = Math.sin(globalFrame * 0.08 + index) * (char.talking ? 0.95 : 0.35);
  if (pose === 'head_down' || pose === 'wipe_eyes') {
    headRot = 3.8;
  }
  svg = setTransform(svg, prefix, 'head-group', `rotate(${headRot.toFixed(2)}, ${headPivotX}, ${headPivotY})`);
  svg = setTransform(svg, prefix, 'head-back-group', `rotate(${headRot.toFixed(2)}, ${headPivotX}, ${headPivotY})`);

  // 6. Pose Handling (walk, sit, sit_bus, sit_floor, phone_ear, give_object, receive_object, wipe_eyes)
  let bodyY = 0;
  let extraFloorSvg = '';
  let extraFgSvg = '';

  if (pose === 'walk') {
    const step = Math.sin(globalFrame * 0.42);
    const legAngle = step * 18;
    bodyY = -Math.abs(step) * 5;
    const rLegX = meta.width === 420 ? 198 : 188;
    const lLegX = meta.width === 420 ? 222 : 212;
    const legY = meta.width === 420 ? 354 : 370;
    svg = setTransform(svg, prefix, 'leg-right', `rotate(${legAngle.toFixed(1)}, ${rLegX}, ${legY})`);
    svg = setTransform(svg, prefix, 'leg-left', `rotate(${(-legAngle).toFixed(1)}, ${lLegX}, ${legY})`);
    // Natural arm swing
    svg = setTransform(svg, prefix, 'arm-right', `rotate(${(-legAngle * 0.7).toFixed(1)}, 184, 224)`);
    svg = setTransform(svg, prefix, 'arm-left', `rotate(${(legAngle * 0.7).toFixed(1)}, 236, 224)`);
    svg = setTransform(svg, prefix, 'arm-right-upper', `rotate(${(-legAngle * 0.7).toFixed(1)}, 173, 240)`);
    svg = setTransform(svg, prefix, 'arm-left-upper', `rotate(${(legAngle * 0.7).toFixed(1)}, 227, 240)`);
  } else if (pose === 'sit' || pose === 'sit_bus') {
    svg = setDisplay(svg, prefix, 'standing-legs', false);
    svg = setDisplay(svg, prefix, 'seated-legs', true);
    bodyY = 26;
  } else if (pose === 'sit_floor') {
    // Approved minimal dome-base + crossed feet along ground line
    svg = setDisplay(svg, prefix, 'standing-legs', false);
    svg = setDisplay(svg, prefix, 'seated-legs', false);
    bodyY = 58;
    const cx = meta.width / 2;
    const baseY = meta.groundY - 58;
    extraFloorSvg = `
      <g id="${prefix}sit-floor-dome">
        <ellipse cx="${cx}" cy="${baseY + 46}" rx="68" ry="12" fill="#3a261b" opacity="0.22" />
        <path d="M ${cx - 58} ${baseY + 42} C ${cx - 58} ${baseY - 4}, ${cx + 58} ${baseY - 4}, ${cx + 58} ${baseY + 42} Z" fill="${meta.lowerColor}" stroke="#3a261b" stroke-width="3.2" stroke-linejoin="round" />
        <ellipse cx="${cx - 24}" cy="${baseY + 42}" rx="18" ry="7" fill="#e4be96" stroke="#3a261b" stroke-width="2.6" />
        <ellipse cx="${cx + 24}" cy="${baseY + 42}" rx="18" ry="7" fill="#e4be96" stroke="#3a261b" stroke-width="2.6" />
      </g>
    `;
  } else if (pose === 'phone_ear') {
    // Render foreground smartphone + gripping hand ON TOP of head/ear so NEVER occluded
    const earX = meta.width === 420 ? 154 : 140;
    const earY = meta.width === 420 ? 156 : 168;
    extraFgSvg = `
      <g id="${prefix}phone-ear-fg">
        <path d="M ${earX + 18} ${earY + 72} Q ${earX - 18} ${earY + 42} ${earX - 4} ${earY + 10}" fill="none" stroke="#3a261b" stroke-width="12" stroke-linecap="round" />
        <path d="M ${earX + 18} ${earY + 72} Q ${earX - 18} ${earY + 42} ${earX - 4} ${earY + 10}" fill="none" stroke="#e4be96" stroke-width="6" stroke-linecap="round" />
        <g transform="translate(${earX - 6}, ${earY + 2}) rotate(-18)">
          <rect x="-8" y="-17" width="16" height="34" rx="4" fill="#252c35" stroke="#3a261b" stroke-width="2.6" />
          <rect x="-5" y="-12" width="10" height="22" rx="1.5" fill="#7092a8" />
        </g>
        <circle cx="${earX - 5}" cy="${earY + 10}" r="8.5" fill="#e4be96" stroke="#3a261b" stroke-width="2.8" />
      </g>
    `;
  } else if (pose === 'wipe_eyes') {
    // Mother covering face/wiping tears with saree aanchal
    const cx = meta.width / 2;
    extraFgSvg = `
      <g id="${prefix}wipe-aanchal">
        <path d="M ${cx - 46} 218 Q ${cx - 10} 152 ${cx + 28} 168 Q ${cx + 42} 215 ${cx + 12} 252 Z" fill="#f0e9da" stroke="#3d2817" stroke-width="2.8" />
        <circle cx="${cx - 22}" cy="176" r="8.2" fill="#e4be96" stroke="#3d2817" stroke-width="2.6" />
      </g>
    `;
  } else if (pose === 'give_object') {
    svg = setTransform(svg, prefix, 'arm-left', 'rotate(-48, 236, 224)');
    svg = setTransform(svg, prefix, 'forearm-left', 'rotate(-16, 246, 272)');
    svg = setTransform(svg, prefix, 'arm-left-upper', 'rotate(-48, 227, 240)');
  } else if (pose === 'receive_object') {
    svg = setTransform(svg, prefix, 'arm-right', 'rotate(42, 184, 224)');
    svg = setTransform(svg, prefix, 'forearm-right', 'rotate(18, 174, 272)');
    svg = setTransform(svg, prefix, 'arm-right-upper', 'rotate(42, 173, 240)');
  }

  // Optional held prop (lock, saree, money, bag)
  if (char.objectProp === 'lock') {
    extraFgSvg += `
      <g transform="translate(162, 318)">
        <path d="M -7 -6 C -7 -16, 7 -16, 7 -6" fill="none" stroke="#8a7a62" stroke-width="3.2" />
        <rect x="-10" y="-6" width="20" height="17" rx="3" fill="#d9a13b" stroke="#3a261b" stroke-width="2.4" />
        <circle cx="0" cy="2" r="2.2" fill="#3a261b" />
      </g>
    `;
  } else if (char.objectProp === 'money') {
    extraFgSvg += `
      <g transform="translate(278, 260) rotate(-12)">
        <rect x="-16" y="-9" width="32" height="18" rx="2.5" fill="#7da36b" stroke="#3a261b" stroke-width="2.4" />
        <rect x="-5" y="-9" width="10" height="18" fill="#d9a13b" stroke="#3a261b" stroke-width="1.6" />
      </g>
    `;
  } else if (char.objectProp === 'bag') {
    extraFgSvg += `
      <g transform="translate(154, 336)">
        <path d="M -8 -10 C -8 -18, 8 -18, 8 -10" fill="none" stroke="#3a261b" stroke-width="3" />
        <rect x="-22" y="-10" width="44" height="32" rx="5" fill="#7c5233" stroke="#3a261b" stroke-width="2.8" />
        <line x1="-22" y1="2" x2="22" y2="2" stroke="#3a261b" stroke-width="2" />
      </g>
    `;
  }

  svg = setTransform(svg, prefix, 'character-root', `translate(0, ${bodyY.toFixed(1)})`);

  // Strip outer <svg ...> and </svg> to embed cleanly inside master 720x900 SVG
  const innerSvg = svg
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');

  const tx = curX;
  const ty = char.bottom;
  const sx = char.flipX ? -baseScale : baseScale;
  const sy = baseScale;

  const clipId = char.clipRect ? `char_clip_${index}_${char.id}` : undefined;

  return (
    <g clipPath={clipId ? `url(#${clipId})` : undefined}>
      {char.clipRect && (
        <defs>
          <clipPath id={clipId}>
            <rect
              x={char.clipRect.x}
              y={char.clipRect.y}
              width={char.clipRect.w}
              height={char.clipRect.h}
              rx={16}
            />
          </clipPath>
        </defs>
      )}
      <g
        transform={`translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) translate(${-meta.width / 2}, ${-meta.groundY})`}
      >
        <g dangerouslySetInnerHTML={{ __html: extraFloorSvg + innerSvg + extraFgSvg }} />
      </g>
    </g>
  );
};
