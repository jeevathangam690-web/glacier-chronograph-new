// Level definitions for Glacier Chronograph
// World coordinates are in pixels (baseline floor around y = 520)
window.LEVELS = [
  {
    name: "Frostfall Ridge",
    hint: "Use Shift to slow falling icicles and moving ice platforms.",
    worldWidth: 2150,
    worldHeight: 820,
    spawn: { x: 110, y: 420 },
    portal: { x: 1960, y: 318 },
    palette: {
      skyTop: "#091529",
      skyMid: "#132e4f",
      skyBottom: "#2a5d82",
      auroraA: "rgba(92, 235, 224, 0.16)",
      auroraB: "rgba(138, 180, 255, 0.12)"
    },
    platforms: [
      { x: 0, y: 500, w: 420, h: 320, kind: "solid" },
      { x: 490, y: 460, w: 180, h: 30, kind: "solid" },
      { x: 740, y: 410, w: 150, h: 26, kind: "moving", dx: 0, dy: -90, speed: 1.3 },
      { x: 960, y: 340, w: 200, h: 28, kind: "crumble" },
      { x: 1220, y: 420, w: 240, h: 360, kind: "solid" },
      { x: 1530, y: 380, w: 140, h: 26, kind: "moving", dx: 130, dy: 0, speed: 1.6 },
      { x: 1820, y: 400, w: 330, h: 420, kind: "solid" }
    ],
    spikes: [
      { x: 1290, y: 404, w: 48 },
      { x: 1380, y: 404, w: 48 }
    ],
    icicles: [
      { x: 580, y: 90, range: 400 },
      { x: 1060, y: 70, range: 360 },
      { x: 1620, y: 80, range: 380 }
    ],
    shards: [
      { x: 310, y: 440 },
      { x: 580, y: 390 },
      { x: 815, y: 265 },
      { x: 1060, y: 270 },
      { x: 1355, y: 330 },
      { x: 1660, y: 305 },
      { x: 1885, y: 335 }
    ],
    ruins: [
      { x: 180, y: 500, h: 90 },
      { x: 1340, y: 420, h: 120 },
      { x: 1960, y: 400, h: 130 }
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
