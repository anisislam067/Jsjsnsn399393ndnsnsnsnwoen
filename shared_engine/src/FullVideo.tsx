import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SHOTS, SFX_EVENTS, POPUPS, STAGE_W, STAGE_H, type ShotSpec } from './fullData';
import { SceneBackground, SceneForeground } from './Backgrounds';
import { DirectionACharacter } from './DirectionACharacter';
import {
  SpeechBubbleLayer,
  PopupCardLayer,
  EndCtaCard,
  SepiaVignetteLayer,
  DriftingWatermarkLayer,
  StaticWatermarkLayer,
} from './Overlays';

function sampleCamera(shot: ShotSpec, absSec: number) {
  const kfs = shot.camKeyframes;
  let scale = 1;
  let tx = 0;
  let ty = 0;
  if (kfs && kfs.length === 1) {
    scale = kfs[0].scale;
    tx = kfs[0].tx;
    ty = kfs[0].ty;
  } else if (kfs && kfs.length > 1) {
    const secs = kfs.map((k) => k.sec);
    scale = interpolate(absSec, secs, kfs.map((k) => k.scale), {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    tx = interpolate(absSec, secs, kfs.map((k) => k.tx), {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    ty = interpolate(absSec, secs, kfs.map((k) => k.ty), {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }
  // Auto edge-clamp so camera never reveals empty borders
  const maxTx = Math.max(0, (STAGE_W * (scale - 1)) / 2);
  const maxTy = Math.max(0, (STAGE_H * (scale - 1)) / 2);
  return {
    scale,
    tx: Math.max(-maxTx, Math.min(maxTx, tx)),
    ty: Math.max(-maxTy, Math.min(maxTy, ty)),
  };
}

const RenderShotStage: React.FC<{
  shot: ShotSpec;
  frame: number;
  absSec: number;
  opacity?: number;
}> = ({ shot, frame, absSec, opacity = 1 }) => {
  const shotSec = Math.max(0, absSec - shot.startSec);
  const shotDur = Math.max(0.01, shot.endSec - shot.startSec);
  const shotProgress = Math.min(1, shotSec / shotDur);
  const cam = sampleCamera(shot, absSec);
  const cx = STAGE_W / 2;
  const cy = STAGE_H / 2;

  const backChars = shot.characters.filter((c) => c.layer === 'back');
  const midChars = shot.characters.filter((c) => !c.layer || c.layer === 'mid');
  const frontChars = shot.characters.filter((c) => c.layer === 'front');

  return (
    <g opacity={opacity}>
      <g
        transform={`translate(${(cx + cam.tx).toFixed(2)}, ${(cy + cam.ty).toFixed(2)}) scale(${cam.scale.toFixed(4)}) translate(${-cx}, ${-cy})`}
      >
        <SceneBackground
          bg={shot.bg}
          frame={frame}
          absSec={absSec}
          shotSec={shotSec}
          shotProgress={shotProgress}
          shotId={shot.id}
          showDiningChairs={shot.showDiningChairs}
        />
        {backChars.map((c, idx) => (
          <DirectionACharacter
            key={`${shot.id}_b_${idx}_${c.id}`}
            spec={c}
            instanceKey={`${shot.id}_b_${idx}`}
            absSec={absSec}
            shotSec={shotSec}
            shotDur={shotDur}
            shotProgress={shotProgress}
            frame={frame}
          />
        ))}
        {midChars.map((c, idx) => (
          <DirectionACharacter
            key={`${shot.id}_m_${idx}_${c.id}`}
            spec={c}
            instanceKey={`${shot.id}_m_${idx}`}
            absSec={absSec}
            shotSec={shotSec}
            shotDur={shotDur}
            shotProgress={shotProgress}
            frame={frame}
          />
        ))}
        <SceneForeground
          bg={shot.bg}
          shotId={shot.id}
          absSec={absSec}
          shotSec={shotSec}
          shotProgress={shotProgress}
          frame={frame}
        />
        {frontChars.map((c, idx) => (
          <DirectionACharacter
            key={`${shot.id}_f_${idx}_${c.id}`}
            spec={c}
            instanceKey={`${shot.id}_f_${idx}`}
            absSec={absSec}
            shotSec={shotSec}
            shotDur={shotDur}
            shotProgress={shotProgress}
            frame={frame}
          />
        ))}
      </g>
    </g>
  );
};

export const FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const absSec = frame / fps;

  const activeIndex = Math.max(
    0,
    SHOTS.findIndex((s) => absSec >= s.startSec && absSec < s.endSec)
  );
  const activeShot = SHOTS[activeIndex] || SHOTS[SHOTS.length - 1];
  const prevShot = activeIndex > 0 ? SHOTS[activeIndex - 1] : null;

  const crossfadeDur = 0.45;
  const inCrossfade =
    activeShot.transition === 'crossfade' &&
    prevShot !== null &&
    absSec - activeShot.startSec < crossfadeDur;

  const fadeAlpha = inCrossfade
    ? interpolate(absSec, [activeShot.startSec, activeShot.startSec + crossfadeDur], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  // Crisp 8-frame warm dark dip on timeJump
  const shotLocalFrame = Math.max(0, Math.round((absSec - activeShot.startSec) * fps));
  const dipAlpha = activeShot.timeJump
    ? interpolate(shotLocalFrame, [0, 5], [0.88, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#2A1F17', overflow: 'hidden' }}>
      {/* 100% Untouched Original Voiceover — ZERO BGM */}
      <Audio src={staticFile('voice.mp3')} volume={1} />
      {SFX_EVENTS.map((ev, i) => {
        const cap = ev.file === 'sfx/pop.wav' ? 0.45 : 0.12;
        return (
          <Sequence
            key={i}
            from={Math.max(0, Math.round(ev.startSec * fps))}
            durationInFrames={Math.max(1, Math.round((ev.durationSec || 1.0) * fps))}
          >
            <Audio src={staticFile(ev.file)} volume={Math.min(cap, ev.volume)} />
          </Sequence>
        );
      })}

      <svg
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <clipPath id="stageClip">
            <rect x="0" y="0" width={STAGE_W} height={STAGE_H} />
          </clipPath>
        </defs>

        <g clipPath="url(#stageClip)">
          {inCrossfade && prevShot && (
            <RenderShotStage shot={prevShot} frame={frame} absSec={absSec} opacity={1} />
          )}
          <RenderShotStage shot={activeShot} frame={frame} absSec={absSec} opacity={fadeAlpha} />
        </g>

        {dipAlpha > 0.01 && <rect width={STAGE_W} height={STAGE_H} fill="#1D130C" opacity={dipAlpha} />}

        <SepiaVignetteLayer />
        {/* Z-Order Lock: Drifting @sfalovebd sits BELOW popups and SpeechBubbleLayer */}
        <DriftingWatermarkLayer frame={frame} totalFrames={durationInFrames} />
        <PopupCardLayer popups={POPUPS} currentSec={absSec} />
        <SpeechBubbleLayer bubbles={activeShot.speechBubbles} absSec={absSec} />
        <StaticWatermarkLayer />
        {activeShot.endCta && (
          <EndCtaCard
            absSec={absSec}
            startSec={activeShot.endCta.startSec}
            ctaLine={activeShot.endCta.ctaLine}
            debateQuestion={activeShot.endCta.debateQuestion}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
