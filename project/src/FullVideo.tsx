import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BackgroundScene } from './Backgrounds';
import { CharacterActor } from './Characters';
import { EndCardBadge, IntroCard, PopupCard, SpeechBubble, Watermark } from './Overlays';
import { FPS, SHOTS_FULL, TOTAL_FRAMES } from './fullData';

const fontStyle = `
@font-face {
  font-family: 'Li Kaium Simanto Unicode';
  src: url('${staticFile('Li Kaium Simanto Unicode.ttf')}') format('truetype');
  font-weight: 400 700;
  font-style: normal;
}
`;

export const FullVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sec = frame / FPS;

  const shotIdx = Math.max(
    0,
    SHOTS_FULL.findIndex((sh, idx) => sec >= sh.startSec && (sec < sh.endSec || idx === SHOTS_FULL.length - 1))
  );
  const shot = SHOTS_FULL[shotIdx];
  const prevShot = shotIdx > 0 ? SHOTS_FULL[shotIdx - 1] : null;

  const shotStartFrame = Math.round(shot.startSec * FPS);
  const shotEndFrame = Math.round(shot.endSec * FPS);
  const shotDurFrames = Math.max(1, shotEndFrame - shotStartFrame);
  const shotFrame = Math.max(0, frame - shotStartFrame);
  const shotProgress = Math.min(1, shotFrame / shotDurFrames);

  // Smooth cubic ease for panoramic camera pan + zoom (1.00x - 1.25x)
  const ease = shotProgress < 0.5
    ? 2 * shotProgress * shotProgress
    : 1 - Math.pow(-2 * shotProgress + 2, 2) / 2;

  const zoom = shot.fromZoom + (shot.toZoom - shot.fromZoom) * ease;
  const fx = shot.fromFocusX + (shot.toFocusX - shot.fromFocusX) * ease;
  const fy = shot.fromFocusY + (shot.toFocusY - shot.fromFocusY) * ease;

  // Safe focus clamp so edges never expose black
  const minX = 360 / zoom;
  const maxX = 720 - minX;
  const minY = 450 / zoom;
  const maxY = 900 - minY;
  const clampedX = zoom <= 1.001 ? 360 : Math.max(minX, Math.min(maxX, fx));
  const clampedY = zoom <= 1.001 ? 450 : Math.max(minY, Math.min(maxY, fy));

  // 8-frame dark-sepia dissolve ONLY on bg change or timeJump
  const isDissolve = Boolean(prevShot && (shot.bg !== prevShot.bg || shot.timeJump) && shotFrame < 8);
  const dissolveOpacity = isDissolve ? 1 - shotFrame / 8 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#1C130C' }}>
      <style>{fontStyle}</style>

      {/* Main Voiceover at 150% starting after 1.50s Intro Card */}
      <Sequence from={45}>
        <Audio src={staticFile('voice.mp3')} volume={1.5} />
      </Sequence>

      {/* Background Music at 5% */}
      <Audio src={staticFile('bgm.wav')} volume={0.05} loop />

      {/* Soft Contextual SFX */}
      {SHOTS_FULL.map((sh) =>
        sh.sfx ? (
          <Sequence key={`sfx-${sh.id}`} from={Math.round(sh.startSec * FPS)}>
            <Audio src={staticFile(`sfx/${sh.sfx.file}`)} volume={sh.sfx.vol} />
          </Sequence>
        ) : null
      )}

      {/* 720x900 SVG Stage scaled cleanly to 1080x1350 */}
      <svg viewBox="0 0 720 900" width="1080" height="1350" style={{ width: '100%', height: '100%' }}>
        <g transform={`translate(360, 450) scale(${zoom.toFixed(4)}) translate(${-clampedX.toFixed(2)}, ${-clampedY.toFixed(2)})`}>
          <BackgroundScene bg={shot.bg} frame={frame} />
          {shot.chars.map((ch, i) => (
            <CharacterActor key={`${shot.id}-${ch.id}-${i}`} char={ch} frame={frame} shotProgress={shotProgress} />
          ))}
        </g>

        {/* Intro Card (0.00s - 1.50s) */}
        {shot.id === 'S00' && <IntroCard frame={shotFrame} />}

        {/* Head-Anchored Dialogue Bubble */}
        {shot.bubble && <SpeechBubble bubble={shot.bubble} shotFrame={shotFrame} />}

        {/* Solid Opaque Word-Triggered Popup Card */}
        {shot.popup && <PopupCard popup={shot.popup} shotFrame={shotFrame} />}

        {/* End Card */}
        {shot.endCard && <EndCardBadge opacity={Math.min(1, shotProgress * 2.2)} />}

        {/* 8-frame Dark-Sepia Dissolve Overlay */}
        {dissolveOpacity > 0.01 && (
          <rect x="0" y="0" width="720" height="900" fill="#1C120B" opacity={dissolveOpacity * 0.85} />
        )}

        {/* Warm Sepia Subtle Vignette */}
        <rect x="0" y="0" width="720" height="900" fill="none" stroke="#2B180D" strokeWidth="18" opacity="0.22" />

        {/* Dual PNG Image Watermarks (Global, Frame 0 to End) */}
        <Watermark frame={frame} totalFrames={durationInFrames || TOTAL_FRAMES} />
      </svg>
    </AbsoluteFill>
  );
};
