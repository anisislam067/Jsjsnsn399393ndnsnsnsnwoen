import { BgId } from './Backgrounds';
import { ShotChar } from './Characters';
import { BubbleConfig, PopupConfig } from './Overlays';

export interface FullShot {
  id: string;
  startSec: number;
  endSec: number;
  bg: BgId;
  fromZoom: number;
  toZoom: number;
  fromFocusX: number;
  toFocusX: number;
  fromFocusY: number;
  toFocusY: number;
  timeJump?: boolean;
  chars: ShotChar[];
  bubble?: BubbleConfig;
  popup?: PopupConfig;
  sfx?: { file: string; vol: number };
  endCard?: boolean;
}

export const FPS = 30;
export const TOTAL_DURATION_SEC = 155.30;
export const TOTAL_FRAMES = Math.round(TOTAL_DURATION_SEC * FPS);

export const SHOTS_FULL: FullShot[] = [
  {
    "id": "S00",
    "startSec": 0.0,
    "endSec": 1.5,
    "bg": "black_intro",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": []
  },
  {
    "id": "S01",
    "startSec": 1.5,
    "endSec": 3.9,
    "bg": "broken_hut_interior",
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 355,
    "fromFocusY": 460,
    "toFocusY": 480,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S02",
    "startSec": 3.9,
    "endSec": 5.66,
    "bg": "broken_hut_interior",
    "fromZoom": 1.12,
    "toZoom": 1.2,
    "fromFocusX": 355,
    "toFocusX": 360,
    "fromFocusY": 480,
    "toFocusY": 495,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "upset",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S03",
    "startSec": 5.66,
    "endSec": 8.2,
    "bg": "hands_closeup_insert",
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 460,
    "timeJump": true,
    "chars": [],
    "popup": {
      "label": "প্রবাস জীবন",
      "value": "১৪ বছর",
      "x": 360,
      "y": 170,
      "accent": "#8C5230"
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.19
    }
  },
  {
    "id": "S04",
    "startSec": 8.2,
    "endSec": 10.94,
    "bg": "hands_closeup_insert",
    "fromZoom": 1.1,
    "toZoom": 1.18,
    "fromFocusX": 360,
    "toFocusX": 355,
    "fromFocusY": 460,
    "toFocusY": 470,
    "timeJump": false,
    "chars": []
  },
  {
    "id": "S05",
    "startSec": 10.94,
    "endSec": 13.5,
    "bg": "broken_hut_interior",
    "fromZoom": 1.06,
    "toZoom": 1.18,
    "fromFocusX": 330,
    "toFocusX": 290,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "upset",
        "pose": "sit_floor",
        "talking": true,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "মা, বাড়ি কই?\nভাই কই?",
      "speakerX": 245,
      "speakerHeadTopY": 480
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S06",
    "startSec": 13.5,
    "endSec": 16.71,
    "bg": "broken_hut_interior",
    "fromZoom": 1.18,
    "toZoom": 1.18,
    "fromFocusX": 290,
    "toFocusX": 445,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "upset",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "head_down",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S07",
    "startSec": 16.71,
    "endSec": 19.6,
    "bg": "broken_hut_interior",
    "fromZoom": 1.18,
    "toZoom": 1.22,
    "fromFocusX": 445,
    "toFocusX": 460,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "জব্বার তোর টাকায় জমি\nকিনেছিল, বাড়িও তুলেছিল",
      "speakerX": 475,
      "speakerHeadTopY": 475
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S08",
    "startSec": 19.6,
    "endSec": 22.16,
    "bg": "flashback_new_house",
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "johirul",
        "x": 360,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "center",
        "flip": false
      }
    ]
  },
  {
    "id": "S09",
    "startSec": 22.16,
    "endSec": 24.88,
    "bg": "flashback_new_house",
    "fromZoom": 1.12,
    "toZoom": 1.2,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 445,
    "timeJump": false,
    "chars": [
      {
        "id": "johirul",
        "x": 360,
        "bottom": 795,
        "scale": 1.0,
        "expr": "normal",
        "pose": "stand",
        "talking": true,
        "tears": false,
        "look": "center",
        "flip": false
      }
    ],
    "bubble": {
      "text": "সবকিছু নিজের নামে\nলিখে নিয়েছিল",
      "speakerX": 360,
      "speakerHeadTopY": 412
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S10",
    "startSec": 24.88,
    "endSec": 28.48,
    "bg": "flashback_new_house",
    "fromZoom": 1.2,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 445,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "johirul",
        "x": 360,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": true,
        "tears": false,
        "look": "center",
        "flip": false
      }
    ],
    "bubble": {
      "text": "বড় ছেলের নামেই থাকুক,\nতোর ঝামেলা হবে না",
      "speakerX": 360,
      "speakerHeadTopY": 412
    }
  },
  {
    "id": "S11",
    "startSec": 28.48,
    "endSec": 31.4,
    "bg": "flashback_paddy_loss",
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 320,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "johirul",
        "x": 255,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      }
    ]
  },
  {
    "id": "S12",
    "startSec": 31.4,
    "endSec": 33.6,
    "bg": "flashback_paddy_loss",
    "fromZoom": 1.12,
    "toZoom": 1.2,
    "fromFocusX": 320,
    "toFocusX": 420,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "johirul",
        "x": 255,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "head_down",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "bariwala",
        "x": 485,
        "bottom": 795,
        "scale": 1.02,
        "expr": "angry",
        "pose": "stand",
        "talking": true,
        "look": "left"
      }
    ],
    "bubble": {
      "text": "সুদে ঋণ... টাকা ফেরত দে!",
      "speakerX": 485,
      "speakerHeadTopY": 415
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S13",
    "startSec": 33.6,
    "endSec": 35.88,
    "bg": "flashback_paddy_loss",
    "fromZoom": 1.2,
    "toZoom": 1.05,
    "fromFocusX": 420,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "johirul",
        "x": 255,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "head_down",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "bariwala",
        "x": 485,
        "bottom": 795,
        "scale": 1.02,
        "expr": "angry",
        "pose": "stand",
        "talking": false,
        "look": "left"
      }
    ]
  },
  {
    "id": "S14",
    "startSec": 35.88,
    "endSec": 38.04,
    "bg": "broken_hut_interior",
    "fromZoom": 1.08,
    "toZoom": 1.18,
    "fromFocusX": 320,
    "toFocusX": 280,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "upset",
        "pose": "sit_floor",
        "talking": true,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "আর তোমাকে?",
      "speakerX": 245,
      "speakerHeadTopY": 480
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S15",
    "startSec": 38.04,
    "endSec": 41.8,
    "bg": "flashback_city_leave",
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 340,
    "toFocusX": 410,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "johirul",
        "x": 320,
        "bottom": 795,
        "scale": 1.0,
        "expr": "normal",
        "pose": "walk",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false,
        "walkFromX": 240,
        "walkToX": 560
      },
      {
        "id": "bou",
        "x": 220,
        "bottom": 790,
        "scale": 0.95,
        "expr": "normal",
        "pose": "walk",
        "look": "right",
        "walkFromX": 140,
        "walkToX": 460
      },
      {
        "id": "shishu",
        "x": 140,
        "bottom": 790,
        "scale": 0.88,
        "expr": "normal",
        "pose": "walk",
        "look": "right",
        "walkFromX": 60,
        "walkToX": 380
      }
    ],
    "sfx": {
      "file": "footsteps.wav",
      "vol": 0.13
    }
  },
  {
    "id": "S16",
    "startSec": 41.8,
    "endSec": 44.6,
    "bg": "flashback_city_leave",
    "fromZoom": 1.1,
    "toZoom": 1.05,
    "fromFocusX": 410,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "ma",
        "x": 190,
        "bottom": 785,
        "scale": 0.98,
        "expr": "sad",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 560,
        "bottom": 795,
        "scale": 1.0,
        "expr": "normal",
        "pose": "walk",
        "talking": true,
        "tears": false,
        "look": "left",
        "flip": false,
        "walkFromX": 490,
        "walkToX": 810
      }
    ],
    "bubble": {
      "text": "মা, আজিজ চাচার বাড়িতে থাকো,\nআমি এসে নিয়ে যাব",
      "speakerX": 480,
      "speakerHeadTopY": 415
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S17",
    "startSec": 44.6,
    "endSec": 46.92,
    "bg": "broken_hut_interior",
    "fromZoom": 1.12,
    "toZoom": 1.2,
    "fromFocusX": 430,
    "toFocusX": 465,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "popup": {
      "label": "অপেক্ষা",
      "value": "২ বছর",
      "x": 360,
      "y": 155,
      "accent": "#7A4236"
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.19
    }
  },
  {
    "id": "S18",
    "startSec": 46.92,
    "endSec": 50.92,
    "bg": "broken_hut_interior",
    "fromZoom": 1.2,
    "toZoom": 1.22,
    "fromFocusX": 465,
    "toFocusX": 285,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "surprised",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "head_down",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "দুই বছর!",
      "speakerX": 245,
      "speakerHeadTopY": 480
    }
  },
  {
    "id": "S19",
    "startSec": 50.92,
    "endSec": 54.4,
    "bg": "phone_call_split",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 188,
        "bottom": 690,
        "scale": 0.92,
        "expr": "normal",
        "pose": "phone_ear",
        "talking": true,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 532,
        "bottom": 690,
        "scale": 0.9,
        "expr": "sad",
        "pose": "phone_ear",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "মা, বাড়ির কাজ কতদূর?",
      "speakerX": 240,
      "speakerHeadTopY": 240,
      "inTopLane": true
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S20",
    "startSec": 54.4,
    "endSec": 57.41,
    "bg": "phone_call_split",
    "fromZoom": 1.0,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 188,
        "bottom": 690,
        "scale": 0.92,
        "expr": "upset",
        "pose": "phone_ear",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 532,
        "bottom": 690,
        "scale": 0.9,
        "expr": "sad",
        "pose": "phone_ear",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "ভাই দেখতেছে বাবা...",
      "speakerX": 480,
      "speakerHeadTopY": 240,
      "inTopLane": true
    }
  },
  {
    "id": "S21",
    "startSec": 57.41,
    "endSec": 60.4,
    "bg": "broken_hut_interior",
    "fromZoom": 1.18,
    "toZoom": 1.22,
    "fromFocusX": 275,
    "toFocusX": 265,
    "fromFocusY": 475,
    "toFocusY": 475,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S22",
    "startSec": 60.4,
    "endSec": 64.5,
    "bg": "broken_hut_interior",
    "fromZoom": 1.22,
    "toZoom": 1.18,
    "fromFocusX": 265,
    "toFocusX": 455,
    "fromFocusY": 475,
    "toFocusY": 475,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "সত্যি বললে ছেলেটা কাজ ফেলে\nপাগল হয়ে যাবে",
      "speakerX": 475,
      "speakerHeadTopY": 475
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S23",
    "startSec": 64.5,
    "endSec": 68.72,
    "bg": "broken_hut_interior",
    "fromZoom": 1.18,
    "toZoom": 1.12,
    "fromFocusX": 455,
    "toFocusX": 445,
    "fromFocusY": 475,
    "toFocusY": 475,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S24",
    "startSec": 68.72,
    "endSec": 71.36,
    "bg": "broken_hut_interior",
    "fromZoom": 1.12,
    "toZoom": 1.16,
    "fromFocusX": 445,
    "toFocusX": 465,
    "fromFocusY": 475,
    "toFocusY": 475,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "তাই বলতাম, ভাই দেখতেছে",
      "speakerX": 475,
      "speakerHeadTopY": 475
    }
  },
  {
    "id": "S25",
    "startSec": 71.36,
    "endSec": 75.75,
    "bg": "biscuit_tin_closeup",
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 470,
    "timeJump": true,
    "chars": [],
    "sfx": {
      "file": "tin_open.wav",
      "vol": 0.15
    }
  },
  {
    "id": "S26",
    "startSec": 75.75,
    "endSec": 78.8,
    "bg": "biscuit_tin_closeup",
    "fromZoom": 1.1,
    "toZoom": 1.18,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 470,
    "toFocusY": 485,
    "timeJump": false,
    "chars": [],
    "popup": {
      "label": "মায়ের জমানো টাকা",
      "value": "৳ ৭,০০০",
      "x": 360,
      "y": 160,
      "accent": "#3D6B4A"
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.2
    }
  },
  {
    "id": "S27",
    "startSec": 78.8,
    "endSec": 82.7,
    "bg": "broken_hut_interior",
    "fromZoom": 1.05,
    "toZoom": 1.15,
    "fromFocusX": 360,
    "toFocusX": 430,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "receive_object",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "give_object",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "নকশি কাঁথা সেলাই করে জমিয়েছি,\nমোট সাত হাজার টাকা",
      "speakerX": 475,
      "speakerHeadTopY": 475
    }
  },
  {
    "id": "S28",
    "startSec": 82.7,
    "endSec": 85.6,
    "bg": "broken_hut_interior",
    "fromZoom": 1.15,
    "toZoom": 1.2,
    "fromFocusX": 430,
    "toFocusX": 455,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "তোর বিয়ের জন্য রেখেছিলাম বাবা",
      "speakerX": 475,
      "speakerHeadTopY": 475
    }
  },
  {
    "id": "S29",
    "startSec": 85.6,
    "endSec": 88.34,
    "bg": "broken_hut_interior",
    "fromZoom": 1.2,
    "toZoom": 1.16,
    "fromFocusX": 455,
    "toFocusX": 445,
    "fromFocusY": 470,
    "toFocusY": 470,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "বউয়ের হাতে একটা চুড়ি\nঅন্তত দেব",
      "speakerX": 475,
      "speakerHeadTopY": 475
    }
  },
  {
    "id": "S30",
    "startSec": 88.34,
    "endSec": 90.3,
    "bg": "broken_hut_interior",
    "fromZoom": 1.16,
    "toZoom": 1.22,
    "fromFocusX": 445,
    "toFocusX": 360,
    "fromFocusY": 470,
    "toFocusY": 485,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 295,
        "bottom": 785,
        "scale": 1.0,
        "expr": "sad",
        "pose": "wipe_eyes",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S31",
    "startSec": 90.3,
    "endSec": 93.54,
    "bg": "broken_hut_interior",
    "fromZoom": 1.22,
    "toZoom": 1.25,
    "fromFocusX": 360,
    "toFocusX": 385,
    "fromFocusY": 485,
    "toFocusY": 495,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 330,
        "bottom": 792,
        "scale": 1.0,
        "expr": "sad",
        "pose": "cry_lap",
        "talking": false,
        "tears": true,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 780,
        "scale": 0.98,
        "expr": "sad",
        "pose": "sit_floor",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S32",
    "startSec": 93.54,
    "endSec": 96.58,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.0,
    "toZoom": 1.08,
    "fromFocusX": 360,
    "toFocusX": 390,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 560,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "walk",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false,
        "walkFromX": 790,
        "walkToX": 495
      }
    ],
    "sfx": {
      "file": "footsteps.wav",
      "vol": 0.14
    }
  },
  {
    "id": "S33",
    "startSec": 96.58,
    "endSec": 99.8,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.08,
    "toZoom": 1.18,
    "fromFocusX": 390,
    "toFocusX": 455,
    "fromFocusY": 450,
    "toFocusY": 480,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "kneel",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S34",
    "startSec": 99.8,
    "endSec": 102.6,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.18,
    "toZoom": 1.22,
    "fromFocusX": 455,
    "toFocusX": 470,
    "fromFocusY": 480,
    "toFocusY": 485,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "kneel",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "আমাকে মাফ করে দে কামাল!",
      "speakerX": 480,
      "speakerHeadTopY": 485
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S35",
    "startSec": 102.6,
    "endSec": 104.89,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.22,
    "toZoom": 1.14,
    "fromFocusX": 470,
    "toFocusX": 360,
    "fromFocusY": 485,
    "toFocusY": 465,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "kneel",
        "talking": true,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "আমি সব হারিয়ে ফেলেছি",
      "speakerX": 480,
      "speakerHeadTopY": 485
    }
  },
  {
    "id": "S36",
    "startSec": 104.89,
    "endSec": 107.22,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.14,
    "toZoom": 1.18,
    "fromFocusX": 360,
    "toFocusX": 275,
    "fromFocusY": 465,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "kneel",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S37",
    "startSec": 107.22,
    "endSec": 110.73,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.18,
    "toZoom": 1.2,
    "fromFocusX": 275,
    "toFocusX": 265,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "upset",
        "pose": "stand",
        "talking": true,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "kneel",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "ভাই, টাকা তো গেছে, যাক",
      "speakerX": 235,
      "speakerHeadTopY": 415
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S38",
    "startSec": 110.73,
    "endSec": 113.71,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.2,
    "toZoom": 1.22,
    "fromFocusX": 265,
    "toFocusX": 290,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "stand",
        "talking": true,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "kneel",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ],
    "bubble": {
      "text": "কিন্তু মাকে এই ভাঙা চালায়\nফেলে গেলি কীভাবে?",
      "speakerX": 235,
      "speakerHeadTopY": 415
    }
  },
  {
    "id": "S39",
    "startSec": 113.71,
    "endSec": 115.79,
    "bg": "broken_hut_courtyard",
    "fromZoom": 1.22,
    "toZoom": 1.18,
    "fromFocusX": 290,
    "toFocusX": 465,
    "fromFocusY": 450,
    "toFocusY": 470,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 235,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "johirul",
        "x": 480,
        "bottom": 795,
        "scale": 1.0,
        "expr": "sad",
        "pose": "head_down",
        "talking": false,
        "tears": true,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S40",
    "startSec": 115.79,
    "endSec": 118.6,
    "bg": "highway_bus_dhaka",
    "fromZoom": 1.0,
    "toZoom": 1.08,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 215,
        "bottom": 705,
        "scale": 0.95,
        "expr": "normal",
        "pose": "sit_bus",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 505,
        "bottom": 705,
        "scale": 0.94,
        "expr": "normal",
        "pose": "sit_bus",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ],
    "sfx": {
      "file": "bus_hum.wav",
      "vol": 0.1
    }
  },
  {
    "id": "S41",
    "startSec": 118.6,
    "endSec": 122.35,
    "bg": "dhaka_small_room",
    "fromZoom": 1.0,
    "toZoom": 1.1,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "normal",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "normal",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false
      }
    ]
  },
  {
    "id": "S42",
    "startSec": 122.35,
    "endSec": 125.2,
    "bg": "white_saree_mirror",
    "fromZoom": 1.0,
    "toZoom": 1.12,
    "fromFocusX": 360,
    "toFocusX": 390,
    "fromFocusY": 450,
    "toFocusY": 445,
    "timeJump": true,
    "chars": [
      {
        "id": "ma",
        "x": 315,
        "bottom": 790,
        "scale": 1.02,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ]
  },
  {
    "id": "S43",
    "startSec": 125.2,
    "endSec": 127.56,
    "bg": "white_saree_mirror",
    "fromZoom": 1.12,
    "toZoom": 1.2,
    "fromFocusX": 390,
    "toFocusX": 415,
    "fromFocusY": 445,
    "toFocusY": 440,
    "timeJump": false,
    "chars": [
      {
        "id": "ma",
        "x": 315,
        "bottom": 790,
        "scale": 1.02,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ]
  },
  {
    "id": "S44",
    "startSec": 127.56,
    "endSec": 131.65,
    "bg": "door_padlock_closeup",
    "fromZoom": 1.0,
    "toZoom": 1.16,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 455,
    "timeJump": true,
    "chars": [],
    "sfx": {
      "file": "lock_click.wav",
      "vol": 0.16
    }
  },
  {
    "id": "S45",
    "startSec": 131.65,
    "endSec": 134.8,
    "bg": "dhaka_small_room",
    "fromZoom": 1.0,
    "toZoom": 1.08,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": true,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ],
    "sfx": {
      "file": "morning_birds.wav",
      "vol": 0.09
    }
  },
  {
    "id": "S46",
    "startSec": 134.8,
    "endSec": 138.53,
    "bg": "dhaka_small_room",
    "fromZoom": 1.08,
    "toZoom": 1.14,
    "fromFocusX": 360,
    "toFocusX": 340,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ]
  },
  {
    "id": "S47",
    "startSec": 138.53,
    "endSec": 143.46,
    "bg": "dhaka_small_room",
    "fromZoom": 1.14,
    "toZoom": 1.2,
    "fromFocusX": 340,
    "toFocusX": 290,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": true,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ],
    "bubble": {
      "text": "মা, তুমি কেমন আছো?",
      "speakerX": 245,
      "speakerHeadTopY": 415
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S48",
    "startSec": 143.46,
    "endSec": 148.18,
    "bg": "dhaka_small_room",
    "fromZoom": 1.2,
    "toZoom": 1.22,
    "fromFocusX": 290,
    "toFocusX": 445,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "happy",
        "pose": "stand",
        "talking": true,
        "tears": false,
        "look": "left",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ],
    "bubble": {
      "text": "ভালো আছি বাবা",
      "speakerX": 475,
      "speakerHeadTopY": 410
    },
    "sfx": {
      "file": "pop.wav",
      "vol": 0.18
    }
  },
  {
    "id": "S49",
    "startSec": 148.18,
    "endSec": 151.6,
    "bg": "dhaka_small_room",
    "fromZoom": 1.22,
    "toZoom": 1.12,
    "fromFocusX": 445,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ]
  },
  {
    "id": "S50",
    "startSec": 151.6,
    "endSec": 155.3,
    "bg": "dhaka_small_room",
    "fromZoom": 1.12,
    "toZoom": 1.0,
    "fromFocusX": 360,
    "toFocusX": 360,
    "fromFocusY": 450,
    "toFocusY": 450,
    "timeJump": false,
    "chars": [
      {
        "id": "shihab22",
        "x": 245,
        "bottom": 795,
        "scale": 1.0,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "right",
        "flip": false
      },
      {
        "id": "ma",
        "x": 475,
        "bottom": 790,
        "scale": 0.98,
        "expr": "happy",
        "pose": "stand",
        "talking": false,
        "tears": false,
        "look": "left",
        "flip": false,
        "outfitVariant": "white_saree"
      }
    ],
    "endCard": true
  }
];
