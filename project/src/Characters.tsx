import React from 'react';
import { CHAR_SVG_DATA } from './charSvgData';

export type CharExpr = 'normal' | 'happy' | 'upset' | 'sad' | 'angry' | 'surprised';
export type CharPose =
  | 'stand'
  | 'walk'
  | 'sit_floor'
  | 'kneel'
  | 'sit_bus'
  | 'phone_ear'
  | 'head_down'
  | 'wipe_eyes'
  | 'cry_lap'
  | 'give_object'
  | 'receive_object';

export interface ShotChar {
  id: string;
  x: number;
  bottom: number;
  scale?: number;
  flip?: boolean;
  expr?: CharExpr;
  pose?: CharPose;
  talking?: boolean;
  tears?: boolean;
  look?: 'left' | 'right' | 'center';
  walkFromX?: number;
  walkToX?: number;
  outfitVariant?: 'white_saree';
}

function setDisplay(svg: string, id: string, show: boolean): string {
  const disp = show ? 'inline' : 'none';
  const re = new RegExp(`(<[^>]+id="${id}"[^>]*?)(?:style="[^"]*")?([^>]*>)`, 'g');
  return svg.replace(re, (_m, p1, p2) => `${p1} style="display:${disp};"${p2}`);
}

function setTransform(svg: string, id: string, tf: string): string {
  const re = new RegExp(`(<[^>]+id="${id}"[^>]*?)(?:transform="[^"]*")?([^>]*>)`, 'g');
  return svg.replace(re, (_m, p1, p2) => `${p1} transform="${tf}"${p2}`);
}

export const CharacterActor: React.FC<{
  char: ShotChar;
  frame: number;
  shotProgress: number;
}> = ({ char, frame, shotProgress }) => {
  const meta = CHAR_SVG_DATA[char.id];
  if (!meta) return null;

  const scale = char.scale ?? 1;
  const pose = char.pose ?? 'stand';
  const expr = char.expr ?? 'normal';
  const look = char.look ?? 'center';
  const talking = Boolean(char.talking);
  const tears = Boolean(char.tears);

  // Smooth walk interpolation
  let curX = char.x;
  if (pose === 'walk' && char.walkFromX !== undefined && char.walkToX !== undefined) {
    curX = char.walkFromX + (char.walkToX - char.walkFromX) * shotProgress;
  }

  // Upright natural head posture (0 deg default, micro-sway <= 0.4 deg idle, <= 1.1 deg talk)
  let headRot = talking
    ? Math.sin(frame * 0.26) * 0.9
    : Math.sin(frame * 0.06) * 0.35;
  if (pose === 'head_down' || pose === 'wipe_eyes') {
    headRot = 4.0;
  } else if (pose === 'cry_lap') {
    headRot = 12.0;
  }

  // Eye-gaze shift toward active speaker
  const lookX = look === 'left' ? -3.5 : look === 'right' ? 3.5 : 0;

  // Suppress mid-shot blank-eye blinks during 0.40 <= shotProgress <= 0.60
  const allowBlink = shotProgress < 0.40 || shotProgress > 0.60;
  const isBlinking = allowBlink && (frame % 115 === 0 || frame % 115 === 1);

  // Build mutated SVG string
  let svg = meta.svg;

  // Apply white saree variant for Ma in Dhaka scenes
  if (char.id === 'ma' && char.outfitVariant === 'white_saree') {
    svg = svg
      .replaceAll('#96545E', '#F4EFE4')
      .replaceAll('#7d3b45', '#E5DEC9')
      .replaceAll('#6B3A42', '#DFD6C0')
      .replaceAll('#DFC798', '#C9A25B');
  }

  // Mouth selection
  const talkPhase = Math.floor(frame / 4) % 3;
  const mouths = ['mouth-normal', 'mouth-happy', 'mouth-upset', 'mouth-sad', 'mouth-angry', 'mouth-surprised', 'mouth-talk-small', 'mouth-talk-med', 'mouth-talk-wide'];
  for (const m of mouths) {
    let show = false;
    if (talking) {
      if (talkPhase === 0 && m === 'mouth-talk-small') show = true;
      if (talkPhase === 1 && m === 'mouth-talk-med') show = true;
      if (talkPhase === 2 && m === 'mouth-talk-wide') show = true;
    } else {
      if (m === `mouth-${expr}`) show = true;
    }
    svg = setDisplay(svg, m, show);
  }

  // Expression overlays
  svg = setDisplay(svg, 'happy-cheeks', expr === 'happy');
  svg = setDisplay(svg, 'gloomy-forehead-overlay', expr === 'sad' || expr === 'upset');
  svg = setDisplay(svg, 'angry-red-overlay', expr === 'angry');

  // Strict tears control + continuous dripping animation
  svg = setDisplay(svg, 'sad-water-left', tears);
  svg = setDisplay(svg, 'sad-water-right', tears);
  svg = setDisplay(svg, 'tears-group', tears);
  if (tears) {
    const pL = (frame % 34) / 34;
    const pR = ((frame + 17) % 34) / 34;
    const dropL = (pL * pL * 38).toFixed(1);
    const dropR = (pR * pR * 38).toFixed(1);
    svg = setTransform(svg, 'tear-left', `translate(0, ${dropL})`);
    svg = setTransform(svg, 'tear-right', `translate(0, ${dropR})`);
  }

  // Pupils gaze
  svg = setTransform(svg, 'pupil-left-wrap', `translate(${lookX}, 0)`);
  svg = setTransform(svg, 'pupil-right-wrap', `translate(${lookX}, 0)`);

  // Eyelid blink
  if (isBlinking) {
    svg = setTransform(svg, 'eyelid-left', 'translate(0, 12)');
    svg = setTransform(svg, 'eyelid-right', 'translate(0, 12)');
  }

  // Head rotation
  const cx = meta.width / 2;
  const headPivotY = char.id === 'shihab22' ? 210 : char.id === 'johirul' ? 232 : 224;
  svg = setTransform(svg, 'head-group', `rotate(${headRot.toFixed(2)}, ${cx}, ${headPivotY})`);

  // Walking legs + arms swing
  const bobY = pose === 'walk' ? Math.abs(Math.sin(frame * 0.35)) * -5 : 0;
  if (pose === 'walk') {
    const swing = Math.sin(frame * 0.35) * 20;
    svg = setTransform(svg, 'leg-right', `rotate(${swing.toFixed(1)}, ${cx - 12}, 354)`);
    svg = setTransform(svg, 'leg-left', `rotate(${(-swing).toFixed(1)}, ${cx + 12}, 354)`);
    svg = setTransform(svg, 'arm-right', `rotate(${(-swing * 0.7).toFixed(1)}, ${cx - 26}, 228)`);
    svg = setTransform(svg, 'arm-left', `rotate(${(swing * 0.7).toFixed(1)}, ${cx + 26}, 228)`);
  }

  // Floor sitting / kneeling / bus sitting: hide standing-legs & chair seated-legs, inject dome-base + crossed feet
  const isSeatedLow = pose === 'sit_floor' || pose === 'kneel' || pose === 'sit_bus' || pose === 'cry_lap';
  if (isSeatedLow) {
    svg = setDisplay(svg, 'standing-legs', false);
    svg = setDisplay(svg, 'seated-legs', false);
  }

  // Arm poses for handoffs or phone_ear
  if (pose === 'give_object' || pose === 'receive_object') {
    const dir = pose === 'give_object' ? -38 : 34;
    svg = setTransform(svg, 'arm-left', `rotate(${dir}, ${cx + 26}, 230)`);
  } else if (pose === 'phone_ear') {
    svg = setTransform(svg, 'arm-right', `rotate(128, ${cx - 26}, 230)`);
  } else if (pose === 'wipe_eyes') {
    svg = setTransform(svg, 'arm-right', `rotate(138, ${cx - 26}, 230)`);
  }

  // Extract inner SVG markup
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

  // Seat dome color matching outfit
  const domeFill =
    char.id === 'shihab22'
      ? '#3B4048'
      : char.id === 'ma'
      ? char.outfitVariant === 'white_saree'
        ? '#F4EFE4'
        : '#96545E'
      : char.id === 'johirul'
      ? '#5a7760'
      : '#6E5A48';

  const effectiveGroundY = isSeatedLow ? 365 : meta.groundY;
  const flipScaleX = char.flip ? -scale : scale;

  return (
    <g transform={`translate(${curX.toFixed(1)}, ${(char.bottom + bobY).toFixed(1)}) scale(${flipScaleX}, ${scale}) translate(${-cx}, ${-effectiveGroundY})`}>
      {/* Approved minimal dome-base + crossed-feet for sit_floor / kneel */}
      {(pose === 'sit_floor' || pose === 'kneel' || pose === 'cry_lap') && (
        <g>
          <ellipse cx={cx} cy="364" rx="58" ry="12" fill="#6E543A" opacity="0.28" />
          <path
            d={`M ${cx - 56} 360 C ${cx - 54} 320, ${cx + 54} 320, ${cx + 56} 360 Z`}
            fill={domeFill}
            stroke="#3A2416"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx={cx - 26} cy="360" rx="18" ry="7" fill="#3A2416" />
          <ellipse cx={cx + 26} cy="360" rx="18" ry="7" fill="#3A2416" />
        </g>
      )}
      <g dangerouslySetInnerHTML={{ __html: inner }} />
      {/* Foreground phone + gripping hand ON TOP of head/ear for phone_ear (v6.62) */}
      {pose === 'phone_ear' && (
        <g transform={`translate(${cx - 62}, 158) rotate(-14)`}>
          <rect x="-9" y="-18" width="18" height="36" rx="4" fill="#252C35" stroke="#3A2416" strokeWidth="2.8" />
          <rect x="-6" y="-12" width="12" height="22" rx="1.5" fill="#7092A8" />
          <circle cx="-2" cy="4" r="9" fill="#EED2B5" stroke="#3A2416" strokeWidth="3" />
        </g>
      )}
    </g>
  );
};
