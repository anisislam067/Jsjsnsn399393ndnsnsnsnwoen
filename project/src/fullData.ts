import type { BgId } from './Backgrounds';
import type { CharacterConfig } from './Characters';
import type { BubbleConfig, PopupConfig } from './Overlays';

export interface SfxCue {
  file: string;
  volume: number;
  delayFrames: number;
}

export interface FullShot {
  id: string;
  start: number;
  end: number;
  startFrame: number;
  durationFrames: number;
  endFrame: number;
  bg: BgId;
  timeJump?: boolean;
  isCta?: boolean;
  activeSpeakerSide?: 'left' | 'right';
  droppedLock?: boolean;
  journeyMode?: 'bus' | 'boat';
  fromZoom: number;
  toZoom: number;
  fromFocusX: number;
  toFocusX: number;
  fromFocusY: number;
  toFocusY: number;
  chars: CharacterConfig[];
  bubble?: BubbleConfig;
  popup?: PopupConfig;
  sfx?: SfxCue[];
}

export const FPS = 30;
export const TOTAL_FRAMES = 5115;

export const SHOTS_FULL: FullShot[] = [
  {
    "id": "S01",
    "start": 0.0,
    "end": 2.8,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 480,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 340,
        "bottom": 805,
        "scale": 1.05,
        "expr": "upset",
        "pose": "stand",
        "look": "right",
        "objectProp": "bag"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "popup": {
      "kind": "year",
      "title": "১৪ বছর",
      "subtitle": "বিদেশে রক্ত পানি করা শ্রম",
      "x": 360,
      "y": 135,
      "startOffsetFrames": 6
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.19,
        "delayFrames": 6
      },
      {
        "file": "sfx/morning_birds.wav",
        "volume": 0.08,
        "delayFrames": 0
      }
    ],
    "startFrame": 0,
    "durationFrames": 84,
    "endFrame": 84
  },
  {
    "id": "S02",
    "start": 2.8,
    "end": 5.3,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.12,
    "toZoom": 1.22,
    "fromFocusX": 360,
    "toFocusX": 340,
    "fromFocusY": 470,
    "toFocusY": 455,
    "chars": [
      {
        "id": "shihab22",
        "x": 340,
        "bottom": 805,
        "scale": 1.05,
        "expr": "surprised",
        "pose": "stand",
        "look": "center",
        "objectProp": "bag"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 84,
    "durationFrames": 75,
    "endFrame": 159
  },
  {
    "id": "S03",
    "start": 5.3,
    "end": 7.92,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.22,
    "toZoom": 1.16,
    "fromFocusX": 340,
    "toFocusX": 350,
    "fromFocusY": 455,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 340,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "center",
        "objectProp": "bag"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 159,
    "durationFrames": 79,
    "endFrame": 238
  },
  {
    "id": "S04",
    "start": 7.92,
    "end": 10.6,
    "bg": "bg_saudi_construction",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 330,
    "fromFocusY": 480,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 310,
        "bottom": 800,
        "scale": 1.05,
        "expr": "normal",
        "pose": "stand",
        "look": "center"
      }
    ],
    "popup": {
      "kind": "location",
      "title": "সৌদি আরব",
      "subtitle": "নির্মাণ কোম্পানিতে কাজ",
      "x": 360,
      "y": 130,
      "startOffsetFrames": 12
    },
    "sfx": [
      {
        "file": "sfx/whoosh.wav",
        "volume": 0.11,
        "delayFrames": 0
      },
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 12
      }
    ],
    "startFrame": 238,
    "durationFrames": 80,
    "endFrame": 318
  },
  {
    "id": "S05",
    "start": 10.6,
    "end": 13.28,
    "bg": "bg_saudi_construction",
    "timeJump": false,
    "fromZoom": 1.12,
    "toZoom": 1.22,
    "fromFocusX": 330,
    "toFocusX": 315,
    "fromFocusY": 470,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 310,
        "bottom": 800,
        "scale": 1.05,
        "expr": "upset",
        "pose": "walk",
        "walkFromX": 265,
        "walkToX": 335,
        "look": "right"
      }
    ],
    "sfx": [
      {
        "file": "sfx/footsteps.wav",
        "volume": 0.11,
        "delayFrames": 4
      }
    ],
    "startFrame": 318,
    "durationFrames": 80,
    "endFrame": 398
  },
  {
    "id": "S06",
    "start": 13.28,
    "end": 14.98,
    "bg": "bg_saudi_construction",
    "timeJump": false,
    "fromZoom": 1.22,
    "toZoom": 1.25,
    "fromFocusX": 315,
    "toFocusX": 335,
    "fromFocusY": 450,
    "toFocusY": 440,
    "chars": [
      {
        "id": "shihab22",
        "x": 335,
        "bottom": 800,
        "scale": 1.05,
        "expr": "upset",
        "pose": "stand",
        "look": "center"
      }
    ],
    "sfx": [],
    "startFrame": 398,
    "durationFrames": 51,
    "endFrame": 449
  },
  {
    "id": "S07",
    "start": 14.98,
    "end": 17.78,
    "bg": "bg_saudi_mess_night",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.14,
    "fromFocusX": 360,
    "toFocusX": 340,
    "fromFocusY": 500,
    "toFocusY": 490,
    "chars": [
      {
        "id": "shihab22",
        "x": 325,
        "bottom": 765,
        "scale": 1.02,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "right"
      }
    ],
    "sfx": [
      {
        "file": "sfx/night_crickets.wav",
        "volume": 0.08,
        "delayFrames": 0
      }
    ],
    "startFrame": 449,
    "durationFrames": 84,
    "endFrame": 533
  },
  {
    "id": "S08",
    "start": 17.78,
    "end": 20.98,
    "bg": "bg_saudi_mess_night",
    "timeJump": false,
    "fromZoom": 1.14,
    "toZoom": 1.22,
    "fromFocusX": 340,
    "toFocusX": 330,
    "fromFocusY": 490,
    "toFocusY": 475,
    "chars": [
      {
        "id": "shihab22",
        "x": 325,
        "bottom": 765,
        "scale": 1.02,
        "expr": "normal",
        "pose": "sit_floor",
        "look": "center"
      }
    ],
    "popup": {
      "kind": "money",
      "title": "৳ ২৫,০০০ / মাস",
      "subtitle": "প্রতি মাসে দেশে পাঠানো টাকা",
      "x": 360,
      "y": 140,
      "startOffsetFrames": 12
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.2,
        "delayFrames": 12
      }
    ],
    "startFrame": 533,
    "durationFrames": 96,
    "endFrame": 629
  },
  {
    "id": "S09",
    "start": 20.98,
    "end": 24.18,
    "bg": "bg_village_house_jabbar",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 430,
    "fromFocusY": 480,
    "toFocusY": 470,
    "chars": [
      {
        "id": "dadi",
        "x": 235,
        "bottom": 790,
        "scale": 0.96,
        "expr": "normal",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "johirul",
        "x": 465,
        "bottom": 795,
        "scale": 1.02,
        "expr": "happy",
        "pose": "receive_object",
        "look": "left",
        "objectProp": "money"
      }
    ],
    "sfx": [
      {
        "file": "sfx/morning_birds.wav",
        "volume": 0.08,
        "delayFrames": 0
      }
    ],
    "startFrame": 629,
    "durationFrames": 96,
    "endFrame": 725
  },
  {
    "id": "S10",
    "start": 24.18,
    "end": 27.3,
    "bg": "bg_village_house_jabbar",
    "timeJump": false,
    "fromZoom": 1.12,
    "toZoom": 1.2,
    "fromFocusX": 430,
    "toFocusX": 270,
    "fromFocusY": 470,
    "toFocusY": 460,
    "chars": [
      {
        "id": "dadi",
        "x": 235,
        "bottom": 790,
        "scale": 0.96,
        "expr": "normal",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "johirul",
        "x": 465,
        "bottom": 795,
        "scale": 1.02,
        "expr": "normal",
        "pose": "stand",
        "look": "left",
        "objectProp": "money"
      }
    ],
    "sfx": [],
    "startFrame": 725,
    "durationFrames": 94,
    "endFrame": 819
  },
  {
    "id": "S11",
    "start": 27.3,
    "end": 30.54,
    "bg": "bg_village_house_jabbar",
    "timeJump": false,
    "fromZoom": 1.2,
    "toZoom": 1.06,
    "fromFocusX": 270,
    "toFocusX": 360,
    "fromFocusY": 460,
    "toFocusY": 475,
    "chars": [
      {
        "id": "dadi",
        "x": 235,
        "bottom": 790,
        "scale": 0.96,
        "expr": "normal",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "johirul",
        "x": 465,
        "bottom": 795,
        "scale": 1.02,
        "expr": "happy",
        "pose": "stand",
        "look": "center",
        "objectProp": "money"
      }
    ],
    "sfx": [],
    "startFrame": 819,
    "durationFrames": 97,
    "endFrame": 916
  },
  {
    "id": "S12",
    "start": 30.54,
    "end": 33.98,
    "bg": "bg_voice_call_split",
    "timeJump": true,
    "activeSpeakerSide": "right",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "normal",
        "pose": "phone_ear",
        "look": "right",
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "normal",
        "pose": "phone_ear",
        "look": "left",
        "talking": true,
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "sfx": [
      {
        "file": "sfx/phone_ring.wav",
        "volume": 0.12,
        "delayFrames": 0
      }
    ],
    "startFrame": 916,
    "durationFrames": 103,
    "endFrame": 1019
  },
  {
    "id": "S13",
    "start": 33.98,
    "end": 36.22,
    "bg": "bg_voice_call_split",
    "timeJump": false,
    "activeSpeakerSide": "right",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "happy",
        "pose": "phone_ear",
        "look": "right",
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "normal",
        "pose": "phone_ear",
        "look": "left",
        "talking": true,
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "bubble": {
      "text": "বাবা, ঠিকমতো খাইছিস?",
      "speakerX": 536,
      "speakerHeadTopY": 210,
      "yOverride": 84,
      "startOffsetFrames": 4
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 4
      }
    ],
    "startFrame": 1019,
    "durationFrames": 68,
    "endFrame": 1087
  },
  {
    "id": "S14",
    "start": 36.22,
    "end": 39.82,
    "bg": "bg_voice_call_split",
    "timeJump": false,
    "activeSpeakerSide": "left",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "happy",
        "pose": "phone_ear",
        "look": "right",
        "talking": true,
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "upset",
        "pose": "phone_ear",
        "look": "left",
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "bubble": {
      "text": "মা, বাড়ির কাজ কতদূর?",
      "speakerX": 184,
      "speakerHeadTopY": 210,
      "yOverride": 84,
      "startOffsetFrames": 18
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 18
      }
    ],
    "startFrame": 1087,
    "durationFrames": 108,
    "endFrame": 1195
  },
  {
    "id": "S15",
    "start": 39.82,
    "end": 42.83,
    "bg": "bg_voice_call_split",
    "timeJump": false,
    "activeSpeakerSide": "right",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "normal",
        "pose": "phone_ear",
        "look": "right",
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "upset",
        "pose": "phone_ear",
        "look": "left",
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "sfx": [],
    "startFrame": 1195,
    "durationFrames": 90,
    "endFrame": 1285
  },
  {
    "id": "S16",
    "start": 42.83,
    "end": 45.32,
    "bg": "bg_voice_call_split",
    "timeJump": false,
    "activeSpeakerSide": "right",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "normal",
        "pose": "phone_ear",
        "look": "right",
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "upset",
        "pose": "phone_ear",
        "look": "left",
        "talking": true,
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "bubble": {
      "text": "ভাই দেখতেছে, তুই চিন্তা করিস না।",
      "speakerX": 536,
      "speakerHeadTopY": 210,
      "yOverride": 84,
      "startOffsetFrames": 2
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 2
      }
    ],
    "startFrame": 1285,
    "durationFrames": 75,
    "endFrame": 1360
  },
  {
    "id": "S17",
    "start": 45.32,
    "end": 48.27,
    "bg": "bg_saudi_mess_night",
    "timeJump": true,
    "fromZoom": 1.05,
    "toZoom": 1.16,
    "fromFocusX": 360,
    "toFocusX": 345,
    "fromFocusY": 485,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 345,
        "bottom": 765,
        "scale": 1.04,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "center"
      }
    ],
    "sfx": [
      {
        "file": "sfx/night_crickets.wav",
        "volume": 0.07,
        "delayFrames": 0
      }
    ],
    "startFrame": 1360,
    "durationFrames": 88,
    "endFrame": 1448
  },
  {
    "id": "S18",
    "start": 48.27,
    "end": 50.83,
    "bg": "bg_saudi_mess_night",
    "timeJump": false,
    "fromZoom": 1.16,
    "toZoom": 1.24,
    "fromFocusX": 345,
    "toFocusX": 345,
    "fromFocusY": 470,
    "toFocusY": 455,
    "chars": [
      {
        "id": "shihab22",
        "x": 345,
        "bottom": 765,
        "scale": 1.04,
        "expr": "sad",
        "pose": "head_down",
        "look": "center"
      }
    ],
    "sfx": [],
    "startFrame": 1448,
    "durationFrames": 77,
    "endFrame": 1525
  },
  {
    "id": "S19",
    "start": 50.83,
    "end": 53.55,
    "bg": "bg_saudi_construction",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.14,
    "fromFocusX": 360,
    "toFocusX": 340,
    "fromFocusY": 480,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 340,
        "bottom": 800,
        "scale": 1.04,
        "expr": "upset",
        "pose": "stand",
        "look": "center"
      }
    ],
    "popup": {
      "kind": "year",
      "title": "১৪ বছরে একবারও না",
      "subtitle": "ছুটির টিকিটের টাকাও জমাতাম",
      "x": 360,
      "y": 135,
      "startOffsetFrames": 6
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.19,
        "delayFrames": 6
      }
    ],
    "startFrame": 1525,
    "durationFrames": 81,
    "endFrame": 1606
  },
  {
    "id": "S20",
    "start": 53.55,
    "end": 56.65,
    "bg": "bg_saudi_construction",
    "timeJump": false,
    "fromZoom": 1.14,
    "toZoom": 1.22,
    "fromFocusX": 340,
    "toFocusX": 340,
    "fromFocusY": 465,
    "toFocusY": 455,
    "chars": [
      {
        "id": "shihab22",
        "x": 340,
        "bottom": 800,
        "scale": 1.04,
        "expr": "normal",
        "pose": "stand",
        "look": "center"
      }
    ],
    "sfx": [],
    "startFrame": 1606,
    "durationFrames": 94,
    "endFrame": 1700
  },
  {
    "id": "S21",
    "start": 56.65,
    "end": 59.29,
    "bg": "bg_voice_call_split",
    "timeJump": true,
    "activeSpeakerSide": "right",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "happy",
        "pose": "phone_ear",
        "look": "right",
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "happy",
        "pose": "phone_ear",
        "look": "left",
        "talking": true,
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "bubble": {
      "text": "বিয়ে কর বাবা।",
      "speakerX": 536,
      "speakerHeadTopY": 210,
      "yOverride": 84,
      "startOffsetFrames": 14
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 14
      }
    ],
    "startFrame": 1700,
    "durationFrames": 79,
    "endFrame": 1779
  },
  {
    "id": "S22",
    "start": 59.29,
    "end": 62.17,
    "bg": "bg_voice_call_split",
    "timeJump": false,
    "activeSpeakerSide": "left",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 184,
        "bottom": 735,
        "scale": 1.12,
        "expr": "happy",
        "pose": "phone_ear",
        "look": "right",
        "talking": true,
        "clipRect": {
          "x": 16,
          "y": 165,
          "w": 335,
          "h": 574
        }
      },
      {
        "id": "dadi",
        "x": 536,
        "bottom": 735,
        "scale": 1.1,
        "expr": "normal",
        "pose": "phone_ear",
        "look": "left",
        "clipRect": {
          "x": 369,
          "y": 165,
          "w": 335,
          "h": 574
        }
      }
    ],
    "bubble": {
      "text": "আগে বাড়ি, তারপর বিয়ে।",
      "speakerX": 184,
      "speakerHeadTopY": 210,
      "yOverride": 84,
      "startOffsetFrames": 14
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 14
      }
    ],
    "startFrame": 1779,
    "durationFrames": 86,
    "endFrame": 1865
  },
  {
    "id": "S23",
    "start": 62.17,
    "end": 66.57,
    "bg": "bg_saudi_mess_night",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.14,
    "fromFocusX": 360,
    "toFocusX": 355,
    "fromFocusY": 480,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 355,
        "bottom": 790,
        "scale": 1.05,
        "expr": "happy",
        "pose": "stand",
        "look": "center",
        "objectProp": "bag"
      }
    ],
    "sfx": [
      {
        "file": "sfx/whoosh.wav",
        "volume": 0.1,
        "delayFrames": 0
      }
    ],
    "startFrame": 1865,
    "durationFrames": 132,
    "endFrame": 1997
  },
  {
    "id": "S24",
    "start": 66.57,
    "end": 69.45,
    "bg": "bg_gifts_closeup",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.18,
    "fromFocusX": 360,
    "toFocusX": 265,
    "fromFocusY": 450,
    "toFocusY": 445,
    "chars": [],
    "popup": {
      "kind": "item",
      "title": "চিকন পাড়ের সাদা শাড়ি",
      "subtitle": "মায়ের পছন্দের শাড়ি",
      "x": 360,
      "y": 135,
      "startOffsetFrames": 10
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.19,
        "delayFrames": 10
      }
    ],
    "startFrame": 1997,
    "durationFrames": 87,
    "endFrame": 2084
  },
  {
    "id": "S25",
    "start": 69.45,
    "end": 72.2,
    "bg": "bg_gifts_closeup",
    "timeJump": false,
    "fromZoom": 1.18,
    "toZoom": 1.15,
    "fromFocusX": 265,
    "toFocusX": 380,
    "fromFocusY": 445,
    "toFocusY": 455,
    "chars": [],
    "sfx": [],
    "startFrame": 2084,
    "durationFrames": 82,
    "endFrame": 2166
  },
  {
    "id": "S26",
    "start": 72.2,
    "end": 75.0,
    "bg": "bg_gifts_closeup",
    "timeJump": false,
    "fromZoom": 1.15,
    "toZoom": 1.24,
    "fromFocusX": 380,
    "toFocusX": 510,
    "fromFocusY": 455,
    "toFocusY": 465,
    "chars": [],
    "popup": {
      "kind": "item",
      "title": "নতুন তালা",
      "subtitle": "নিজের বাড়ির দরজার জন্য",
      "x": 360,
      "y": 135,
      "startOffsetFrames": 12
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.19,
        "delayFrames": 12
      }
    ],
    "startFrame": 2166,
    "durationFrames": 84,
    "endFrame": 2250
  },
  {
    "id": "S27",
    "start": 75.0,
    "end": 79.08,
    "bg": "bg_gifts_closeup",
    "timeJump": false,
    "fromZoom": 1.24,
    "toZoom": 1.04,
    "fromFocusX": 510,
    "toFocusX": 360,
    "fromFocusY": 465,
    "toFocusY": 450,
    "chars": [],
    "sfx": [],
    "startFrame": 2250,
    "durationFrames": 122,
    "endFrame": 2372
  },
  {
    "id": "S28",
    "start": 79.08,
    "end": 80.84,
    "bg": "bg_journey_bus_boat",
    "timeJump": true,
    "journeyMode": "bus",
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 320,
    "fromFocusY": 460,
    "toFocusY": 455,
    "chars": [
      {
        "id": "shihab22",
        "x": 260,
        "bottom": 765,
        "scale": 1.05,
        "expr": "happy",
        "pose": "sit_bus",
        "look": "left"
      }
    ],
    "sfx": [
      {
        "file": "sfx/bus_hum.wav",
        "volume": 0.1,
        "delayFrames": 0
      }
    ],
    "startFrame": 2372,
    "durationFrames": 53,
    "endFrame": 2425
  },
  {
    "id": "S29",
    "start": 80.84,
    "end": 82.8,
    "bg": "bg_journey_bus_boat",
    "timeJump": true,
    "journeyMode": "boat",
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 480,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 360,
        "bottom": 665,
        "scale": 0.85,
        "expr": "happy",
        "pose": "sit",
        "look": "right"
      }
    ],
    "sfx": [
      {
        "file": "sfx/morning_birds.wav",
        "volume": 0.08,
        "delayFrames": 0
      }
    ],
    "startFrame": 2425,
    "durationFrames": 59,
    "endFrame": 2484
  },
  {
    "id": "S30",
    "start": 82.8,
    "end": 86.87,
    "bg": "bg_village_path_return",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.16,
    "fromFocusX": 360,
    "toFocusX": 370,
    "fromFocusY": 480,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 360,
        "bottom": 810,
        "scale": 1.05,
        "expr": "happy",
        "pose": "walk",
        "walkFromX": 230,
        "walkToX": 440,
        "look": "right",
        "objectProp": "bag"
      }
    ],
    "sfx": [
      {
        "file": "sfx/footsteps.wav",
        "volume": 0.12,
        "delayFrames": 2
      },
      {
        "file": "sfx/morning_birds.wav",
        "volume": 0.08,
        "delayFrames": 0
      }
    ],
    "startFrame": 2484,
    "durationFrames": 122,
    "endFrame": 2606
  },
  {
    "id": "S31",
    "start": 86.87,
    "end": 90.07,
    "bg": "bg_stranger_house_banyan",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 380,
    "fromFocusY": 480,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 280,
        "bottom": 805,
        "scale": 1.05,
        "expr": "surprised",
        "pose": "stand",
        "look": "right",
        "objectProp": "lock"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [
      {
        "file": "sfx/whoosh.wav",
        "volume": 0.11,
        "delayFrames": 0
      }
    ],
    "startFrame": 2606,
    "durationFrames": 96,
    "endFrame": 2702
  },
  {
    "id": "S32",
    "start": 90.07,
    "end": 92.79,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.12,
    "toZoom": 1.22,
    "fromFocusX": 380,
    "toFocusX": 295,
    "fromFocusY": 470,
    "toFocusY": 455,
    "chars": [
      {
        "id": "shihab22",
        "x": 280,
        "bottom": 805,
        "scale": 1.05,
        "expr": "surprised",
        "pose": "stand",
        "look": "right",
        "objectProp": "lock"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 2702,
    "durationFrames": 82,
    "endFrame": 2784
  },
  {
    "id": "S33",
    "start": 92.79,
    "end": 96.95,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.22,
    "toZoom": 1.2,
    "fromFocusX": 295,
    "toFocusX": 400,
    "fromFocusY": 455,
    "toFocusY": 430,
    "chars": [
      {
        "id": "shihab22",
        "x": 280,
        "bottom": 805,
        "scale": 1.05,
        "expr": "upset",
        "pose": "stand",
        "look": "right",
        "objectProp": "lock"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 2784,
    "durationFrames": 124,
    "endFrame": 2908
  },
  {
    "id": "S34",
    "start": 96.95,
    "end": 99.49,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.2,
    "toZoom": 1.24,
    "fromFocusX": 400,
    "toFocusX": 530,
    "fromFocusY": 430,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 280,
        "bottom": 805,
        "scale": 1.05,
        "expr": "upset",
        "pose": "stand",
        "look": "right",
        "objectProp": "lock"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 2908,
    "durationFrames": 77,
    "endFrame": 2985
  },
  {
    "id": "S35",
    "start": 99.49,
    "end": 102.29,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "fromZoom": 1.24,
    "toZoom": 1.1,
    "fromFocusX": 530,
    "toFocusX": 250,
    "fromFocusY": 470,
    "toFocusY": 450,
    "chars": [
      {
        "id": "shihab22",
        "x": 280,
        "bottom": 805,
        "scale": 1.05,
        "expr": "upset",
        "pose": "stand",
        "look": "left",
        "objectProp": "lock"
      },
      {
        "id": "sakib",
        "x": 545,
        "bottom": 620,
        "scale": 0.62,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "tuni",
        "x": 615,
        "bottom": 625,
        "scale": 0.6,
        "expr": "happy",
        "pose": "stand",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 2985,
    "durationFrames": 84,
    "endFrame": 3069
  },
  {
    "id": "S36",
    "start": 102.29,
    "end": 107.49,
    "bg": "bg_stranger_house_banyan",
    "timeJump": true,
    "fromZoom": 1.06,
    "toZoom": 1.2,
    "fromFocusX": 240,
    "toFocusX": 230,
    "fromFocusY": 480,
    "toFocusY": 460,
    "chars": [
      {
        "id": "dadi",
        "x": 185,
        "bottom": 760,
        "scale": 0.96,
        "expr": "happy",
        "pose": "sit_floor",
        "look": "right"
      },
      {
        "id": "shihab9",
        "x": 280,
        "bottom": 765,
        "scale": 0.95,
        "expr": "happy",
        "pose": "sit_floor",
        "look": "left"
      }
    ],
    "sfx": [
      {
        "file": "sfx/morning_birds.wav",
        "volume": 0.08,
        "delayFrames": 0
      }
    ],
    "startFrame": 3069,
    "durationFrames": 156,
    "endFrame": 3225
  },
  {
    "id": "S37",
    "start": 107.49,
    "end": 111.57,
    "bg": "bg_stranger_house_banyan",
    "timeJump": true,
    "fromZoom": 1.05,
    "toZoom": 1.18,
    "fromFocusX": 360,
    "toFocusX": 310,
    "fromFocusY": 480,
    "toFocusY": 470,
    "chars": [
      {
        "id": "shihab22",
        "x": 310,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "center",
        "objectProp": "lock"
      }
    ],
    "sfx": [],
    "startFrame": 3225,
    "durationFrames": 122,
    "endFrame": 3347
  },
  {
    "id": "S38",
    "start": 111.57,
    "end": 115.33,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "droppedLock": true,
    "fromZoom": 1.18,
    "toZoom": 1.24,
    "fromFocusX": 310,
    "toFocusX": 310,
    "fromFocusY": 470,
    "toFocusY": 520,
    "chars": [
      {
        "id": "shihab22",
        "x": 310,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "head_down",
        "look": "center"
      }
    ],
    "sfx": [
      {
        "file": "sfx/lock_drop.wav",
        "volume": 0.15,
        "delayFrames": 18
      }
    ],
    "startFrame": 3347,
    "durationFrames": 113,
    "endFrame": 3460
  },
  {
    "id": "S39",
    "start": 115.33,
    "end": 118.61,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "droppedLock": true,
    "fromZoom": 1.24,
    "toZoom": 1.04,
    "fromFocusX": 310,
    "toFocusX": 380,
    "fromFocusY": 520,
    "toFocusY": 480,
    "chars": [
      {
        "id": "shihab22",
        "x": 260,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "jalal",
        "x": 500,
        "bottom": 805,
        "scale": 1.02,
        "expr": "upset",
        "pose": "walk",
        "walkFromX": 620,
        "walkToX": 495,
        "look": "left"
      }
    ],
    "sfx": [
      {
        "file": "sfx/footsteps.wav",
        "volume": 0.11,
        "delayFrames": 0
      }
    ],
    "startFrame": 3460,
    "durationFrames": 98,
    "endFrame": 3558
  },
  {
    "id": "S40",
    "start": 118.61,
    "end": 122.13,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "droppedLock": true,
    "fromZoom": 1.04,
    "toZoom": 1.18,
    "fromFocusX": 380,
    "toFocusX": 480,
    "fromFocusY": 480,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 260,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "jalal",
        "x": 495,
        "bottom": 805,
        "scale": 1.02,
        "expr": "sad",
        "pose": "head_down",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 3558,
    "durationFrames": 106,
    "endFrame": 3664
  },
  {
    "id": "S41",
    "start": 122.13,
    "end": 126.83,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "droppedLock": true,
    "fromZoom": 1.18,
    "toZoom": 1.2,
    "fromFocusX": 480,
    "toFocusX": 275,
    "fromFocusY": 465,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 260,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "right",
        "talking": true
      },
      {
        "id": "jalal",
        "x": 495,
        "bottom": 805,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "left"
      }
    ],
    "bubble": {
      "text": "চাচা, আমার মা কই?",
      "speakerX": 260,
      "speakerHeadTopY": 518,
      "startOffsetFrames": 36
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 36
      }
    ],
    "startFrame": 3664,
    "durationFrames": 141,
    "endFrame": 3805
  },
  {
    "id": "S42",
    "start": 126.83,
    "end": 129.8,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "droppedLock": true,
    "fromZoom": 1.2,
    "toZoom": 1.18,
    "fromFocusX": 275,
    "toFocusX": 475,
    "fromFocusY": 465,
    "toFocusY": 465,
    "chars": [
      {
        "id": "shihab22",
        "x": 260,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "jalal",
        "x": 495,
        "bottom": 805,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "left",
        "talking": true
      }
    ],
    "bubble": {
      "text": "চল বাবা।",
      "speakerX": 495,
      "speakerHeadTopY": 529,
      "startOffsetFrames": 48
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 48
      }
    ],
    "startFrame": 3805,
    "durationFrames": 89,
    "endFrame": 3894
  },
  {
    "id": "S43",
    "start": 129.8,
    "end": 132.59,
    "bg": "bg_stranger_house_banyan",
    "timeJump": false,
    "droppedLock": true,
    "fromZoom": 1.18,
    "toZoom": 1.08,
    "fromFocusX": 475,
    "toFocusX": 420,
    "fromFocusY": 465,
    "toFocusY": 475,
    "chars": [
      {
        "id": "shihab22",
        "x": 260,
        "bottom": 805,
        "scale": 1.05,
        "expr": "sad",
        "pose": "stand",
        "look": "right"
      },
      {
        "id": "jalal",
        "x": 495,
        "bottom": 805,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "left",
        "talking": true
      }
    ],
    "bubble": {
      "text": "নিজেকে একটু শক্ত করে নিস।",
      "speakerX": 495,
      "speakerHeadTopY": 529,
      "startOffsetFrames": 6
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 6
      }
    ],
    "startFrame": 3894,
    "durationFrames": 84,
    "endFrame": 3978
  },
  {
    "id": "S44",
    "start": 132.59,
    "end": 135.47,
    "bg": "bg_market_doba_shed",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 380,
    "fromFocusY": 480,
    "toFocusY": 475,
    "chars": [
      {
        "id": "jalal",
        "x": 465,
        "bottom": 805,
        "scale": 1.0,
        "expr": "upset",
        "pose": "walk",
        "walkFromX": 320,
        "walkToX": 480,
        "look": "right"
      },
      {
        "id": "shihab22",
        "x": 285,
        "bottom": 805,
        "scale": 1.02,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 140,
        "walkToX": 300,
        "look": "right"
      }
    ],
    "sfx": [
      {
        "file": "sfx/footsteps.wav",
        "volume": 0.12,
        "delayFrames": 0
      }
    ],
    "startFrame": 3978,
    "durationFrames": 86,
    "endFrame": 4064
  },
  {
    "id": "S45",
    "start": 135.47,
    "end": 138.51,
    "bg": "bg_market_doba_shed",
    "timeJump": false,
    "fromZoom": 1.1,
    "toZoom": 1.18,
    "fromFocusX": 380,
    "toFocusX": 410,
    "fromFocusY": 475,
    "toFocusY": 455,
    "chars": [
      {
        "id": "jalal",
        "x": 480,
        "bottom": 805,
        "scale": 1.0,
        "expr": "sad",
        "pose": "stand",
        "look": "left"
      },
      {
        "id": "shihab22",
        "x": 300,
        "bottom": 805,
        "scale": 1.02,
        "expr": "surprised",
        "pose": "stand",
        "look": "right"
      }
    ],
    "sfx": [],
    "startFrame": 4064,
    "durationFrames": 91,
    "endFrame": 4155
  },
  {
    "id": "S46",
    "start": 138.51,
    "end": 142.11,
    "bg": "bg_market_doba_shed",
    "timeJump": false,
    "fromZoom": 1.18,
    "toZoom": 1.14,
    "fromFocusX": 410,
    "toFocusX": 430,
    "fromFocusY": 455,
    "toFocusY": 465,
    "chars": [
      {
        "id": "jalal",
        "x": 480,
        "bottom": 805,
        "scale": 1.0,
        "expr": "sad",
        "pose": "stand",
        "look": "left",
        "talking": true
      },
      {
        "id": "shihab22",
        "x": 300,
        "bottom": 805,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "right"
      }
    ],
    "bubble": {
      "text": "তোর মা এখানেই থাকে।",
      "speakerX": 480,
      "speakerHeadTopY": 534,
      "startOffsetFrames": 36
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 36
      }
    ],
    "startFrame": 4155,
    "durationFrames": 108,
    "endFrame": 4263
  },
  {
    "id": "S47",
    "start": 142.11,
    "end": 145.71,
    "bg": "bg_broken_shed_interior",
    "timeJump": true,
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 380,
    "fromFocusY": 480,
    "toFocusY": 480,
    "chars": [
      {
        "id": "shihab22",
        "x": 205,
        "bottom": 785,
        "scale": 1.02,
        "expr": "surprised",
        "pose": "walk",
        "walkFromX": 120,
        "walkToX": 225,
        "look": "right"
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "left"
      }
    ],
    "sfx": [
      {
        "file": "sfx/door_creak.wav",
        "volume": 0.13,
        "delayFrames": 24
      }
    ],
    "startFrame": 4263,
    "durationFrames": 108,
    "endFrame": 4371
  },
  {
    "id": "S48",
    "start": 145.71,
    "end": 149.87,
    "bg": "bg_broken_shed_interior",
    "timeJump": false,
    "fromZoom": 1.1,
    "toZoom": 1.2,
    "fromFocusX": 380,
    "toFocusX": 455,
    "fromFocusY": 480,
    "toFocusY": 495,
    "chars": [
      {
        "id": "shihab22",
        "x": 225,
        "bottom": 785,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "right",
        "tears": true
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "surprised",
        "pose": "sit_floor",
        "look": "left"
      }
    ],
    "sfx": [],
    "startFrame": 4371,
    "durationFrames": 125,
    "endFrame": 4496
  },
  {
    "id": "S49",
    "start": 149.87,
    "end": 153.47,
    "bg": "bg_broken_shed_interior",
    "timeJump": false,
    "fromZoom": 1.2,
    "toZoom": 1.24,
    "fromFocusX": 455,
    "toFocusX": 470,
    "fromFocusY": 495,
    "toFocusY": 490,
    "chars": [
      {
        "id": "shihab22",
        "x": 225,
        "bottom": 785,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "right",
        "tears": true
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "left",
        "tears": true
      }
    ],
    "sfx": [],
    "startFrame": 4496,
    "durationFrames": 108,
    "endFrame": 4604
  },
  {
    "id": "S50",
    "start": 153.47,
    "end": 156.9,
    "bg": "bg_broken_shed_interior",
    "timeJump": false,
    "fromZoom": 1.24,
    "toZoom": 1.22,
    "fromFocusX": 470,
    "toFocusX": 460,
    "fromFocusY": 490,
    "toFocusY": 490,
    "chars": [
      {
        "id": "shihab22",
        "x": 225,
        "bottom": 785,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "right",
        "tears": true
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "sad",
        "pose": "wipe_eyes",
        "look": "left",
        "tears": true
      }
    ],
    "sfx": [],
    "startFrame": 4604,
    "durationFrames": 103,
    "endFrame": 4707
  },
  {
    "id": "S51",
    "start": 156.9,
    "end": 159.94,
    "bg": "bg_broken_shed_interior",
    "timeJump": false,
    "fromZoom": 1.22,
    "toZoom": 1.2,
    "fromFocusX": 460,
    "toFocusX": 450,
    "fromFocusY": 490,
    "toFocusY": 485,
    "chars": [
      {
        "id": "shihab22",
        "x": 225,
        "bottom": 785,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "right",
        "tears": true
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "left",
        "talking": true,
        "tears": true
      }
    ],
    "bubble": {
      "text": "তুই কেন এলি বাবা?",
      "speakerX": 475,
      "speakerHeadTopY": 538,
      "startOffsetFrames": 2
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 2
      }
    ],
    "startFrame": 4707,
    "durationFrames": 91,
    "endFrame": 4798
  },
  {
    "id": "S52",
    "start": 159.94,
    "end": 163.0,
    "bg": "bg_broken_shed_interior",
    "timeJump": false,
    "fromZoom": 1.2,
    "toZoom": 1.15,
    "fromFocusX": 450,
    "toFocusX": 385,
    "fromFocusY": 485,
    "toFocusY": 480,
    "chars": [
      {
        "id": "shihab22",
        "x": 225,
        "bottom": 785,
        "scale": 1.02,
        "expr": "sad",
        "pose": "stand",
        "look": "right",
        "tears": true
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "left",
        "talking": true,
        "tears": true
      }
    ],
    "bubble": {
      "text": "আমি তো চেয়েছিলাম,\nতুই কোনোদিন জানতেই না পারিস...",
      "speakerX": 475,
      "speakerHeadTopY": 538,
      "startOffsetFrames": 2
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 2
      }
    ],
    "startFrame": 4798,
    "durationFrames": 92,
    "endFrame": 4890
  },
  {
    "id": "S53",
    "start": 163.0,
    "end": 166.02,
    "bg": "bg_broken_shed_interior",
    "timeJump": false,
    "fromZoom": 1.15,
    "toZoom": 1.04,
    "fromFocusX": 385,
    "toFocusX": 360,
    "fromFocusY": 480,
    "toFocusY": 480,
    "chars": [
      {
        "id": "shihab22",
        "x": 225,
        "bottom": 785,
        "scale": 1.02,
        "expr": "sad",
        "pose": "head_down",
        "look": "right",
        "tears": true
      },
      {
        "id": "dadi",
        "x": 475,
        "bottom": 775,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "look": "left",
        "talking": true,
        "tears": true
      }
    ],
    "bubble": {
      "text": "তোর ভাই আমাদের সাথে\nকী করেছে।",
      "speakerX": 475,
      "speakerHeadTopY": 538,
      "startOffsetFrames": 2
    },
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 2
      }
    ],
    "startFrame": 4890,
    "durationFrames": 91,
    "endFrame": 4981
  },
  {
    "id": "CTA",
    "start": 166.02,
    "end": 170.5,
    "bg": "bg_broken_shed_interior",
    "timeJump": true,
    "isCta": true,
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "chars": [],
    "sfx": [
      {
        "file": "sfx/pop.wav",
        "volume": 0.18,
        "delayFrames": 6
      }
    ],
    "startFrame": 4981,
    "durationFrames": 134,
    "endFrame": 5115
  }
];
