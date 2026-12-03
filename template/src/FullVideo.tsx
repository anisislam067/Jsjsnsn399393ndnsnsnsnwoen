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
import { SceneBackground } from './Backgrounds';
import { RiggedCharacter } from './Characters';
import { SpeechBubbleLayer, PopupCardLayer, EndCtaCard } from './Overlays';
import { SHOTS_FULL, SFX_EVENTS } from './fullData';

export const FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  // Find active shot
  const shot =
    SHOTS_FULL.find((s) => currentSec >= s.startSec && currentSec < s.endSec) ||
    SHOTS_FULL[SHOTS_FULL.length - 1];

  const shotStartFrame = Math.round(shot.startSec * fps);
  const shotEndFrame = Math.round(shot.endSec * fps);
  const shotDurationFrames = Math.max(1, shotEndFrame - shotStartFrame);
  const shotLocalFrame = Math.max(0, frame - shotStartFrame);
  const shotProgress = Math.min(1, Math.max(0, shotLocalFrame / shotDurationFrames));

  // Smooth panoramic Pan + Zoom glide
  const zoom = shot.fromZoom + (shot.toZoom - shot.fromZoom) * shotProgress;
  const focusX = shot.fromFocusX + (shot.toFocusX - shot.fromFocusX) * shotProgress;
  const focusY = shot.fromFocusY + (shot.toFocusY - shot.fromFocusY) * shotProgress;

  // 8-frame dark-sepia dissolve ONLY on location/time changes (timeJump: true)
  const dissolveOpacity =
    shot.timeJump && shotLocalFrame < 8
      ? interpolate(shotLocalFrame, [0, 8], [0.88, 0], { extrapolateRight: 'clamp' })
      : 0;

  // Dual PNG Image Watermark Standard (v6.59+)
  // Floating watermark moves diagonally from (40, 40) to (562, 834), merging into static on last frame
  const wmProgress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));
  const floatX = 40 + wmProgress * 522;
  const floatY = 40 + wmProgress * 794;

  // Gentle BGM fade-out in last 1.5s
  const bgmVolume = (f: number) => {
    const fadeStart = durationInFrames - Math.round(1.5 * fps);
    if (f >= fadeStart) {
      return interpolate(f, [fadeStart, durationInFrames], [0.05, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.05;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#241811' }}>
      <style>
        {`
          @font-face {
            font-family: 'Li Kaium Simanto Unicode';
            src: url('${staticFile('Li Kaium Simanto Unicode.ttf')}') format('truetype');
            font-weight: 400 800;
            font-style: normal;
          }
        `}
      </style>

      {/* Main 1080x1350 Vector Canvas (720x900 SVG viewBox) */}
      <svg
        viewBox="0 0 720 900"
        width="1080"
        height="1350"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        {/* Camera Transform Group */}
        <g
          transform={`translate(360, 450) scale(${zoom.toFixed(4)}) translate(${-focusX.toFixed(
            2
          )}, ${-focusY.toFixed(2)})`}
        >
          <SceneBackground bg={shot.bg} frame={frame} />
          {shot.chars.map((c) => (
            <RiggedCharacter
              key={c.id}
              char={c}
              frame={frame}
              shotLocalFrame={shotLocalFrame}
              shotDurationFrames={shotDurationFrames}
            />
          ))}
        </g>

        {/* Subtle Warm-Sepia Film Vignette */}
        <rect
          width="720"
          height="900"
          fill="none"
          stroke="#2A1C12"
          strokeWidth="18"
          opacity="0.22"
        />

        {/* Head-Anchored Dialogue Speech Bubble (NO bottom subtitles!) */}
        {shot.bubble && (
          <SpeechBubbleLayer
            bubble={shot.bubble}
            chars={shot.chars}
            currentSec={currentSec}
            fps={fps}
            zoom={zoom}
            focusX={focusX}
            focusY={focusY}
            shotProgress={shotProgress}
          />
        )}

        {/* Word-Triggered Popup Card */}
        {shot.popup && (
          <PopupCardLayer popup={shot.popup} currentSec={currentSec} fps={fps} />
        )}

        {/* Final End CTA Card (164.3s - 168.8s) */}
        {shot.ctaCard && (
          <EndCtaCard cta={shot.ctaCard} localFrame={shotLocalFrame} fps={fps} />
        )}

        {/* 8-Frame Dark-Sepia Time-Jump Dissolve */}
        {dissolveOpacity > 0 && (
          <rect width="720" height="900" fill="#241811" opacity={dissolveOpacity} />
        )}

        {/* Mandatory Dual PNG Image Watermarks (v6.59+) */}
        <image
          href={staticFile('watermark-sfa-only.png')}
          x={floatX}
          y={floatY}
          width={140}
          height={52}
          opacity={0.25}
        />
        <image
          href={staticFile('watermark-sfa.png')}
          x={562}
          y={834}
          width={140}
          height={52}
          opacity={0.6}
        />
      </svg>

      {/* Main Voiceover: 150% Volume */}
      <Audio src={staticFile('voice.mp3')} volume={1.5} />

      {/* Background Music: 5% Volume, Looped with End Fade-Out */}
      <Audio src={staticFile('bgm.wav')} volume={bgmVolume} loop />

      {/* Subtle Contextual SFX */}
      {SFX_EVENTS.map((ev, idx) => (
        <Sequence key={idx} from={Math.max(0, Math.round(ev.startSec * fps))}>
          <Audio src={staticFile(ev.file)} volume={ev.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
