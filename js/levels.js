// Level definitions for Glacier Chronograph
// World coordinates are in pixels (baseline floor around y = 520)
window.LEVELS = [
  {
    name: "Snow Valley",
    hint: "Collect the glowing crystals and reach the Sundial Exit Gate.",
    worldWidth: 2050,
    worldHeight: 820,
    spawn: { x: 100, y: 440 },
    portal: { x: 1890, y: 398 },
    palette: {
      skyTop: "#0c1d36",
      skyMid: "#193a61",
      skyBottom: "#386f94",
      auroraA: "rgba(110, 238, 232, 0.16)",
      auroraB: "rgba(170, 210, 255, 0.12)"
    },
    platforms: [
      { x: 0, y: 520, w: 460, h: 300, kind: "solid" },
      { x: 520, y: 490, w: 230, h: 34, kind: "solid" },
      { x: 810, y: 460, w: 260, h: 360, kind: "solid" },
      { x: 1130, y: 430, w: 180, h: 28, kind: "moving", dx: 0, dy: -55, speed: 1.0 },
      { x: 1370, y: 470, w: 250, h: 350, kind: "solid" },
      { x: 1680, y: 480, w: 370, h: 340, kind: "solid" }
    ],
    spikes: [
      { x: 920, y: 444, w: 48 },
      { x: 1470, y: 454, w: 48 }
    ],
    icicles: [
      { x: 635, y: 120, range: 360 },
      { x: 1520, y: 110, range: 340 }
    ],
    shards: [
      { x: 260, y: 465 },
      { x: 635, y: 430 },
      { x: 944, y: 365 },
      { x: 1220, y: 315 },
      { x: 1494, y: 375 },
      { x: 1780, y: 420 }
    ],
    ruins: [
      { x: 180, y: 520, h: 80 },
      { x: 940, y: 460, h: 95 },
      { x: 1890, y: 480, h: 120 }
    ]
  },
  {
    name: "Pendulum Cavern",
    hint: "Slow time over crumbling bridges and press Q to rewind mistakes.",
    worldWidth: 2380,
    worldHeight: 860,
    spawn: { x: 100, y: 450 },
    portal: { x: 2180, y: 218 },
    palette: {
      skyTop: "#0a1324",
      skyMid: "#192d4a",
      skyBottom: "#264e6e",
      auroraA: "rgba(114, 214, 255, 0.14)",
      auroraB: "rgba(255, 212, 121, 0.08)"
    },
    platforms: [
      { x: 0, y: 520, w: 300, h: 340, kind: "solid" },
      { x: 370, y: 480, w: 130, h: 26, kind: "crumble" },
      { x: 560, y: 430, w: 130, h: 26, kind: "crumble" },
      { x: 750, y: 390, w: 220, h: 420, kind: "solid" },
      { x: 1040, y: 350, w: 140, h: 26, kind: "moving", dx: 120, dy: -60, speed: 1.8 },
      { x: 1330, y: 320, w: 160, h: 26, kind: "crumble" },
      { x: 1550, y: 390, w: 220, h: 420, kind: "solid" },
      { x: 1830, y: 340, w: 130, h: 26, kind: "moving", dx: 0, dy: -120, speed: 1.9 },
      { x: 2040, y: 300, w: 340, h: 520, kind: "solid" }
    ],
    spikes: [
      { x: 820, y: 374, w: 60 },
      { x: 1610, y: 374, w: 48 },
      { x: 1690, y: 374, w: 48 }
    ],
    icicles: [
      { x: 435, y: 80, range: 440 },
      { x: 625, y: 60, range: 420 },
      { x: 1120, y: 50, range: 360 },
      { x: 1410, y: 50, range: 360 },
      { x: 1895, y: 40, range: 380 }
    ],
    shards: [
      { x: 220, y: 455 },
      { x: 435, y: 410 },
      { x: 625, y: 360 },
      { x: 860, y: 300 },
      { x: 1170, y: 245 },
      { x: 1410, y: 245 },
      { x: 1660, y: 305 },
      { x: 1895, y: 170 }
    ],
    ruins: [
      { x: 150, y: 520, h: 100 },
      { x: 850, y: 390, h: 130 },
      { x: 1660, y: 390, h: 110 },
      { x: 2180, y: 300, h: 140 }
    ]
  },
  {
    name: "The Frozen Spire",
    hint: "Master the Chronograph to ascend the ancient summit.",
    worldWidth: 2550,
    worldHeight: 900,
    spawn: { x: 100, y: 590 },
    portal: { x: 2350, y: 178 },
    palette: {
      skyTop: "#081020",
      skyMid: "#142645",
      skyBottom: "#2a4e73",
      auroraA: "rgba(110, 247, 210, 0.16)",
      auroraB: "rgba(255, 200, 110, 0.10)"
    },
    platforms: [
      { x: 0, y: 660, w: 300, h: 260, kind: "solid" },
      { x: 360, y: 600, w: 140, h: 26, kind: "moving", dx: 90, dy: -40, speed: 1.8 },
      { x: 620, y: 520, w: 150, h: 26, kind: "crumble" },
      { x: 840, y: 460, w: 180, h: 420, kind: "solid" },
      { x: 1080, y: 400, w: 140, h: 26, kind: "moving", dx: 0, dy: -110, speed: 2.0 },
      { x: 1290, y: 310, w: 150, h: 26, kind: "crumble" },
      { x: 1500, y: 350, w: 200, h: 460, kind: "solid" },
      { x: 1760, y: 310, w: 130, h: 26, kind: "moving", dx: 110, dy: -50, speed: 2.1 },
      { x: 2020, y: 260, w: 130, h: 26, kind: "crumble" },
      { x: 2210, y: 260, w: 340, h: 640, kind: "solid" }
    ],
    spikes: [
      { x: 900, y: 444, w: 48 },
      { x: 1560, y: 334, w: 48 },
      { x: 1630, y: 334, w: 48 }
    ],
    icicles: [
      { x: 420, y: 120, range: 520 },
      { x: 695, y: 80, range: 480 },
      { x: 1150, y: 50, range: 390 },
      { x: 1365, y: 40, range: 340 },
      { x: 1830, y: 40, range: 340 },
      { x: 2085, y: 30, range: 310 }
    ],
    shards: [
      { x: 230, y: 590 },
      { x: 460, y: 505 },
      { x: 695, y: 450 },
      { x: 930, y: 375 },
      { x: 1150, y: 235 },
      { x: 1365, y: 235 },
      { x: 1600, y: 265 },
      { x: 1880, y: 190 },
      { x: 2085, y: 190 }
    ],
    ruins: [
      { x: 160, y: 660, h: 110 },
      { x: 930, y: 460, h: 120 },
      { x: 1600, y: 350, h: 110 },
      { x: 2350, y: 260, h: 150 }
    ]
  }
];
