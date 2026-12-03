import React, { useMemo } from 'react';
import { CHAR_SVG_DATA } from './charSvgData';

export type ExprType = 'normal' | 'happy' | 'upset' | 'sad' | 'angry' | 'surprised';
export type LookDir = 'left' | 'right' | 'center';
export type BasePose = 'stand' | 'sit_floor' | 'kneel';
export type ActionPose =
  | 'idle'
  | 'walk'
  | 'head_down'
  | 'phone_ear'
  | 'wipe_eyes'
  | 'give_object'
  | 'receive_object'
  | 'anchol_face';

export interface ShotChar {
  id: string;
  charId: string;
  x: number;
  fromX?: number;
  y: number;
  scale?: number;
  flip?: boolean;
  expr?: ExprType;
  look?: LookDir;
  basePose?: BasePose;
  pose?: ActionPose;
  talking?: boolean;
  tears?: boolean;
  cap?: boolean;
  holdProp?: 'padlock' | 'saree_bag' | 'suitcase' | 'money' | 'none';
}

function namespaceSvgIds(svg: string, prefix: string): string {
  // Collect all id="..." values
  const ids = new Set<string>();
  svg.replace(/\bid="([^"]+)"/g, (_, id) => {
    ids.add(id);
    return _;
  });
  let out = svg;
  ids.forEach((id) => {
    const safe = `${prefix}${id}`;
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`\\bid="${esc}"`, 'g'), `id="${safe}"`);
    out = out.replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${safe})`);
    out = out.replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${safe}"`);
  });
  return out;
}

function setDisplay(svg: string, prefix: string, rawId: string, show: boolean): string {
  const fullId = `${prefix}${rawId}`;
  const disp = show ? 'inline' : 'none';
  const re = new RegExp(`(id="${fullId}"[^>]*?)style="display:\\s*(?:inline|none);?"`, 'g');
  if (re.test(svg)) {
    return svg.replace(re, `$1style="display:${disp};"`);
  }
  return svg.replace(`id="${fullId}"`, `id="${fullId}" style="display:${disp};"`);
}

function setTransform(svg: string, prefix: string, rawId: string, tf: string): string {
  const fullId = `${prefix}${rawId}`;
  const re = new RegExp(`(id="${fullId}"[^>]*?)transform="[^"]*"`, 'g');
  if (re.test(svg)) {
    return svg.replace(re, `$1transform="${tf}"`);
  }
  return svg.replace(`id="${fullId}"`, `id="${fullId}" transform="${tf}"`);
}

export const RiggedCharacter: React.FC<{
  char: ShotChar;
  frame: number;
  shotLocalFrame: number;
  shotDurationFrames: number;
}> = ({ char, frame, shotLocalFrame, shotDurationFrames }) => {
  const meta = CHAR_SVG_DATA[char.charId] || CHAR_SVG_DATA.shihab22;
  const prefix = `c_${char.id.replace(/[^a-zA-Z0-9]/g, '')}_`;
  const basePose: BasePose = char.basePose || 'stand';
  const pose: ActionPose = char.pose || 'idle';
  const expr: ExprType = char.expr || 'normal';
  const look: LookDir = char.look || 'center';
  const scale = char.scale ?? 0.72;
  const flip = Boolean(char.flip);

  const shotProgress = shotDurationFrames > 0 ? shotLocalFrame / shotDurationFrames : 0;

  // Interpolate X for smooth walk / off-screen entrances & exits
  const moveT = Math.min(1, Math.max(0, shotProgress));
  const curX = char.fromX !== undefined ? char.fromX + (char.x - char.fromX) * moveT : char.x;

  // Upright natural head posture (v6.68: 0 deg default, micro-sway <= 0.4 idle, <= 1.0 talking)
  const headRot =
    pose === 'head_down'
      ? 6.5
      : char.talking
      ? Math.sin(frame * 0.22) * 0.9
      : Math.sin(frame * 0.06) * 0.35;

  // Walk cycle bob & leg swing
  const isWalking = pose === 'walk' && basePose === 'stand';
  const walkSwing = isWalking ? Math.sin(frame * 0.34) * 18 : 0;
  const walkBob = isWalking ? Math.abs(Math.sin(frame * 0.34)) * -5 : 0;

  // Speaker eye-gaze shift (±3.5px toward active speaker)
  const rawLookDx = look === 'left' ? -3.5 : look === 'right' ? 3.5 : 0;
  const pupilDx = flip ? -rawLookDx : rawLookDx;

  // Blink suppressed in mid-shot (0.40 <= shotProgress <= 0.60)
  const blinkCycle = frame % 115;
  const isBlinking =
    blinkCycle >= 108 &&
    blinkCycle <= 112 &&
    !(shotProgress >= 0.4 && shotProgress <= 0.6);

  // Lip-sync mouth cycle when talking
  const talkPhase = char.talking ? Math.floor(frame / 3) % 4 : -1;

  // Continuous dripping tears when tears: true
  const tearDropL = ((frame * 1.45) % 42);
  const tearDropR = (((frame + 16) * 1.45) % 42);

  const innerSvg = useMemo(() => {
    let s = namespaceSvgIds(meta.svg, prefix);
    // Extract inner contents of <svg ...>...</svg>
    s = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

    // 1. BasePose lock: hide standing legs when sit_floor or kneel
    if (basePose === 'sit_floor' || basePose === 'kneel') {
      s = setDisplay(s, prefix, 'standing-legs', false);
      s = setDisplay(s, prefix, 'seated-legs', false);
    } else {
      s = setDisplay(s, prefix, 'standing-legs', true);
      s = setDisplay(s, prefix, 'seated-legs', false);
      if (isWalking) {
        s = setTransform(s, prefix, 'leg-right', `rotate(${walkSwing.toFixed(1)}, ${meta.centerX - 12}, 360)`);
        s = setTransform(s, prefix, 'leg-left', `rotate(${(-walkSwing).toFixed(1)}, ${meta.centerX + 12}, 360)`);
      }
    }

    // 2. Single-Arm Rule on phone_ear / wipe_eyes / anchol_face: hide default right arm!
    if (pose === 'phone_ear' || pose === 'wipe_eyes' || pose === 'anchol_face') {
      s = setDisplay(s, prefix, 'arm-right', false);
      s = setDisplay(s, prefix, 'arm-right-upper', false);
    }

    // 3. Cap / Helmet
    if (char.cap) {
      s = setDisplay(s, prefix, 'acc-cap', true);
    }

    // 4. Expressions & Forehead overlays
    s = setDisplay(s, prefix, 'happy-cheeks', expr === 'happy');
    s = setDisplay(s, prefix, 'gloomy-forehead-overlay', expr === 'sad' || expr === 'upset');
    s = setDisplay(s, prefix, 'angry-red-overlay', expr === 'angry');
    s = setDisplay(s, prefix, 'sad-water-left', Boolean(char.tears) || expr === 'sad');
    s = setDisplay(s, prefix, 'sad-water-right', Boolean(char.tears) || expr === 'sad');

    // 5. Eyes gaze & blink
    s = setTransform(s, prefix, 'pupil-left-wrap', `translate(${pupilDx.toFixed(1)}, ${isBlinking ? 14 : 0})`);
    s = setTransform(s, prefix, 'pupil-right-wrap', `translate(${pupilDx.toFixed(1)}, ${isBlinking ? 14 : 0})`);

    // 6. Mouth
    const mouthIds = [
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
    mouthIds.forEach((mid) => {
      s = setDisplay(s, prefix, mid, false);
    });
    if (char.talking) {
      const mId =
        talkPhase === 0
          ? 'mouth-talk-small'
          : talkPhase === 1
          ? 'mouth-talk-med'
          : talkPhase === 2
          ? 'mouth-talk-wide'
          : 'mouth-talk-med';
      s = setDisplay(s, prefix, mId, true);
    } else {
      const staticM =
        expr === 'happy'
          ? 'mouth-happy'
          : expr === 'sad'
          ? 'mouth-sad'
          : expr === 'upset'
          ? 'mouth-upset'
          : expr === 'angry'
          ? 'mouth-angry'
          : expr === 'surprised'
          ? 'mouth-surprised'
          : 'mouth-normal';
      s = setDisplay(s, prefix, staticM, true);
    }

    // 7. Continuous Dripping Tears (strictly via explicit tears flag)
    if (char.tears) {
      s = setDisplay(s, prefix, 'tears-group', true);
      s = setTransform(s, prefix, 'tear-left', `translate(0, ${tearDropL.toFixed(1)})`);
      s = setTransform(s, prefix, 'tear-right', `translate(0, ${tearDropR.toFixed(1)})`);
    } else {
      s = setDisplay(s, prefix, 'tears-group', false);
    }

    // 8. Upright natural head rotation
    s = setTransform(s, prefix, 'head-group', `rotate(${headRot.toFixed(2)}, ${meta.centerX}, 220)`);

    return s;
  }, [meta, prefix, basePose, pose, expr, pupilDx, isBlinking, char.talking, talkPhase, char.tears, tearDropL, tearDropR, headRot, isWalking, walkSwing, char.cap]);

  // Ground alignment: anchor feetY to char.y (adjusted for sit_floor)
  const sitDropY = basePose === 'sit_floor' ? 66 : basePose === 'kneel' ? 42 : 0;

  return (
    <g transform={`translate(${curX}, ${char.y + walkBob}) scale(${flip ? -scale : scale}, ${scale}) translate(${-meta.centerX}, ${-meta.feetY + sitDropY})`}>
      {/* Soft ground shadow */}
      <ellipse cx={meta.centerX} cy={meta.feetY - sitDropY + 4} rx={basePose === 'sit_floor' ? 68 : 48} ry="11" fill="#2D1E14" opacity="0.22" />

      {/* Approved minimal dome-base + crossed-feet sit_floor pose */}
      {basePose === 'sit_floor' && (
        <g stroke="#3A261B" strokeWidth="3.2" strokeLinejoin="round">
          <path
            d={`M ${meta.centerX - 64} ${meta.feetY - 64} Q ${meta.centerX} ${meta.feetY - 104} ${meta.centerX + 64} ${meta.feetY - 64} Q ${meta.centerX} ${meta.feetY - 46} ${meta.centerX - 64} ${meta.feetY - 64} Z`}
            fill={char.charId === 'dadi' ? '#EAE2D0' : char.charId === 'ma' ? '#96545E' : '#4A4E54'}
          />
          <ellipse cx={meta.centerX - 38} cy={meta.feetY - 58} rx="14" ry="7" fill="#E4BE96" />
          <ellipse cx={meta.centerX + 38} cy={meta.feetY - 58} rx="14" ry="7" fill="#E4BE96" />
        </g>
      )}

      {/* Rigged SVG Body */}
      <g dangerouslySetInnerHTML={{ __html: innerSvg }} />

      {/* Custom Single-Arm Foreground Poses (default right arm already hidden!) */}
      {pose === 'phone_ear' && (
        <g stroke="#3A2416" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${meta.centerX - 28} 234 L ${meta.centerX - 66} 262 L ${meta.centerX - 68} 172`} fill="none" strokeWidth="13" />
          <path d={`M ${meta.centerX - 28} 234 L ${meta.centerX - 66} 262 L ${meta.centerX - 68} 172`} fill="none" stroke={char.charId === 'dadi' ? '#E1DACB' : '#4E657A'} strokeWidth="6.5" />
          <rect x={meta.centerX - 80} y="146" width="18" height="32" rx="4" fill="#252C35" strokeWidth="2.4" />
          <circle cx={meta.centerX - 68} cy="168" r="8" fill="#EED2B5" strokeWidth="2.6" />
        </g>
      )}

      {pose === 'wipe_eyes' && (
        <g stroke="#3A2416" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${meta.centerX - 28} 234 L ${meta.centerX - 60} 252 L ${meta.centerX - 36} 162`} fill="none" strokeWidth="13" />
          <path d={`M ${meta.centerX - 28} 234 L ${meta.centerX - 60} 252 L ${meta.centerX - 36} 162`} fill="none" stroke={char.charId === 'dadi' ? '#E1DACB' : '#4E657A'} strokeWidth="6.5" />
          <circle cx={meta.centerX - 34} cy="158" r="8.5" fill="#EED2B5" strokeWidth="2.6" />
        </g>
      )}

      {pose === 'anchol_face' && (
        <g stroke="#3A2416" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${meta.centerX - 28} 236 L ${meta.centerX - 58} 248 L ${meta.centerX - 18} 176`} fill="none" strokeWidth="13" />
          <path d={`M ${meta.centerX - 28} 236 L ${meta.centerX - 58} 248 L ${meta.centerX - 18} 176`} fill="none" stroke="#E1DACB" strokeWidth="6.5" />
          {/* White saree anchol covering face in grief */}
          <path d={`M ${meta.centerX - 56} 152 Q ${meta.centerX} 138 ${meta.centerX + 52} 164 L ${meta.centerX + 42} 224 Q ${meta.centerX} 234 ${meta.centerX - 48} 214 Z`} fill="#F0E9DA" stroke="#3D2817" strokeWidth="3" />
          <path d={`M ${meta.centerX - 50} 166 Q ${meta.centerX} 154 ${meta.centerX + 46} 176`} fill="none" stroke="#707A84" strokeWidth="4.5" />
        </g>
      )}

      {/* Hand-held Props */}
      {char.holdProp === 'padlock' && (
        <g transform={`translate(${meta.centerX - 52}, 312)`}>
          <path d="M 5 10 L 5 2 C 5 -6, 19 -6, 19 2 L 19 10" fill="none" stroke="#7A8288" strokeWidth="3.5" />
          <rect x="0" y="9" width="24" height="22" rx="3.5" fill="#D9A74A" stroke="#3A261B" strokeWidth="2.2" />
        </g>
      )}

      {char.holdProp === 'saree_bag' && (
        <g transform={`translate(${meta.centerX + 34}, 306)`}>
          <path d="M 6 6 C 6 -8, 28 -8, 28 6" fill="none" stroke="#3A261B" strokeWidth="2.6" />
          <rect x="0" y="6" width="36" height="44" rx="5" fill="#EDE4D0" stroke="#3A261B" strokeWidth="2.6" />
          <rect x="0" y="34" width="36" height="8" fill="#8B4E56" />
        </g>
      )}

      {char.holdProp === 'suitcase' && (
        <g transform={`translate(${meta.centerX + 36}, 312)`}>
          <path d="M 12 4 L 12 -6 L 34 -6 L 34 4" fill="none" stroke="#3A261B" strokeWidth="3" />
          <rect x="0" y="4" width="46" height="58" rx="6" fill="#6E4E34" stroke="#2D1E14" strokeWidth="2.8" />
          <line x1="12" y1="4" x2="12" y2="62" stroke="#3A261B" strokeWidth="2.5" />
          <line x1="34" y1="4" x2="34" y2="62" stroke="#3A261B" strokeWidth="2.5" />
        </g>
      )}

      {char.holdProp === 'money' && (
        <g transform={`translate(${meta.centerX - 56}, 314) rotate(-8)`}>
          <rect x="0" y="0" width="34" height="18" rx="3" fill="#A3B58E" stroke="#2D1E14" strokeWidth="2.2" />
          <rect x="12" y="0" width="10" height="18" fill="#E8C272" />
        </g>
      )}
    </g>
  );
};
