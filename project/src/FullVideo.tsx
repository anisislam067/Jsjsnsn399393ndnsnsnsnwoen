import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { SceneBackground } from './Backgrounds';
import { LibraryCharacter } from './Characters';
import { EndCtaCard, InfoPopup, SpeechBubble, Watermark } from './Overlays';
import { SHOTS_FULL, TOTAL_FRAMES, type FullShot } from './fullData';

function clampFocus(val: number, halfSpan: number, zoom: number): number {
  const maxOffset = halfSpan - halfSpan / zoom;
  const minVal = halfSpan - maxOffset;
  const maxVal = halfSpan + maxOffset;
  return Math.min(maxVal, Math.max(minVal, val));
}

export const FullVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Locate active shot
  let shotIndex = SHOTS_FULL.findIndex(
    (s) => frame >= s.startFrame && frame < s.endFrame
  );
  if (shotIndex === -1) {
    shotIndex = SHOTS_FULL.length - 1;
  }
  const shot: FullShot = SHOTS_FULL[shotIndex];
  const prevShot: FullShot | null = shotIndex > 0 ? SHOTS_FULL[shotIndex - 1] : null;
  const localFrame = Math.max(0, frame - shot.startFrame);
  const progress = Math.min(1, localFrame / Math.max(1, shot.durationFrames));

  // Smooth continuous Pan + Zoom (1.00x - 1.25x)
  const zoom = interpolate(progress, [0, 1], [shot.fromZoom, shot.toZoom], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rawFocusX = interpolate(progress, [0, 1], [shot.fromFocusX, shot.toFocusX], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rawFocusY = interpolate(progress, [0, 1], [shot.fromFocusY, shot.toFocusY], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const focusX = clampFocus(rawFocusX, 360, zoom);
  const focusY = clampFocus(rawFocusY, 450, zoom);

  // 8-frame dark-sepia dissolve ONLY on location change or timeJump
  const isDissolve = Boolean(
    prevShot && (shot.bg !== prevShot.bg || shot.timeJump) && localFrame < 8
  );
  const dissolveOpacity = isDissolve
    ? interpolate(localFrame, [0, 8], [0.82, 0], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#1f160f' }}>
      {/* Mandatory Font Declaration: Li Kaium Simanto Unicode */}
      <style>{`
        @font-face {
          font-family: 'Li Kaium Simanto Unicode';
          src: url('${staticFile('Li Kaium Simanto Unicode.ttf')}') format('truetype');
          font-weight: 400 800;
          font-style: normal;
        }
      `}</style>

      {/* Mandatory Audio Mix: Main Voiceover 150% (1.5), BGM 5% (0.05) */}
      <Audio src={staticFile('voice.mp3')} volume={1.5} />
      <Audio src={staticFile('bgm.mp3')} volume={0.05} loop />

      {/* Subtle Contextual SFX (0.06 - 0.22) */}
      {SHOTS_FULL.map((s) =>
        (s.sfx || []).map((cue, idx) => (
          <Sequence
            key={`${s.id}_sfx_${idx}`}
            from={s.startFrame + cue.delayFrames}
            durationInFrames={Math.max(15, s.durationFrames - cue.delayFrames)}
          >
            <Audio src={staticFile(cue.file)} volume={cue.volume} />
          </Sequence>
        ))
      )}

      {/* Master 720x900 Vector Canvas scaled cleanly to 1080x1350 */}
      <svg
        viewBox="0 0 720 900"
        width={1080}
        height={1350}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {shot.isCta ? (
          <EndCtaCard localFrame={localFrame} />
        ) : (
          <g
            transform={`translate(360, 450) scale(${zoom.toFixed(4)}) translate(${(-focusX).toFixed(2)}, ${(-focusY).toFixed(2)})`}
          >
            <SceneBackground
              bg={shot.bg}
              frame={frame}
              activeSpeakerSide={shot.activeSpeakerSide}
              droppedLock={shot.droppedLock}
              journeyMode={shot.journeyMode}
            />
            {shot.chars.map((c, idx) => (
              <LibraryCharacter
                key={`${shot.id}_${c.id}_${idx}`}
                char={c}
                index={idx}
                localFrame={localFrame}
                shotDuration={shot.durationFrames}
                globalFrame={frame}
              />
            ))}
          </g>
        )}

        {/* Word-Triggered Solid Popups & Speaker-Anchored Speech Bubbles (NEVER bottom subtitles) */}
        {!shot.isCta && shot.popup && (
          <InfoPopup popup={shot.popup} localFrame={localFrame} />
        )}
        {!shot.isCta && shot.bubble && (
          <SpeechBubble bubble={shot.bubble} localFrame={localFrame} />
        )}

        {/* Soft Sepia Vignette */}
        <defs>
          <radialGradient id="sepiaVignette" cx="50%" cy="50%" r="72%">
            <stop offset="68%" stopColor="#261910" stopOpacity="0" />
            <stop offset="100%" stopColor="#261910" stopOpacity="0.28" />
          </radialGradient>
        </defs>
        <rect width={720} height={900} fill="url(#sepiaVignette)" pointerEvents="none" />

        {/* 8-frame Dark-Sepia Dissolve Overlay on Location/Time Jump */}
        {dissolveOpacity > 0 && (
          <rect width={720} height={900} fill="#1f150e" opacity={dissolveOpacity} pointerEvents="none" />
        )}

        {/* Mandatory Global Dual PNG Image Watermarks */}
        <Watermark frame={frame} totalFrames={TOTAL_FRAMES} />
      </svg>
    </AbsoluteFill>
  );
};
