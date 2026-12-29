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
    name: "Frozen Forest",
    hint: "Weave through snowy pines, time the moving ice saws, and cross crumbling pathways.",
    worldWidth: 2460,
    worldHeight: 860,
    spawn: { x: 100, y: 450 },
    portal: { x: 2290, y: 238 },
    palette: {
      skyTop: "#081628",
      skyMid: "#13304d",
      skyBottom: "#25546e",
      auroraA: "rgba(92, 232, 198, 0.17)",
      auroraB: "rgba(130, 196, 255, 0.11)"
    },
    platforms: [
      { x: 0, y: 520, w: 300, h: 340, kind: "solid" },
      { x: 370, y: 480, w: 145, h: 26, kind: "crumble" },
      { x: 575, y: 430, w: 150, h: 26, kind: "moving", dx: 110, dy: 0, speed: 1.7 },
      { x: 850, y: 420, w: 230, h: 440, kind: "solid" },
      { x: 1145, y: 370, w: 135, h: 26, kind: "crumble" },
      { x: 1345, y: 330, w: 145, h: 26, kind: "moving", dx: 0, dy: -95, speed: 1.9 },
      { x: 1560, y: 380, w: 220, h: 480, kind: "solid" },
      { x: 1845, y: 335, w: 130, h: 26, kind: "crumble" },
      { x: 2040, y: 320, w: 120, h: 26, kind: "moving", dx: 60, dy: -55, speed: 1.8 },
      { x: 2180, y: 320, w: 280, h: 540, kind: "solid" }
    ],
    spikes: [
      { x: 930, y: 404, w: 48 },
      { x: 1620, y: 364, w: 48 },
      { x: 1700, y: 364, w: 48 }
    ],
    icicles: [
      { x: 442, y: 90, range: 430 },
      { x: 1212, y: 70, range: 360 },
      { x: 1910, y: 60, range: 340 }
    ],
    movingObstacles: [
      { x: 640, y: 350, dx: 0, dy: 90, speed: 2.2, r: 16 },
      { x: 1000, y: 340, dx: 90, dy: 0, speed: 2.0, r: 16 },
      { x: 1415, y: 260, dx: 85, dy: 0, speed: 2.4, r: 16 },
      { x: 1675, y: 290, dx: 0, dy: 75, speed: 2.3, r: 16 }
    ],
    shards: [
      { x: 210, y: 455 },
      { x: 442, y: 410 },
      { x: 690, y: 340 },
      { x: 955, y: 300 },
      { x: 1212, y: 295 },
      { x: 1417, y: 175 },
      { x: 1670, y: 290 },
      { x: 1910, y: 260 },
      { x: 2120, y: 205 }
    ],
    ruins: [
      { x: 150, y: 520, h: 95 },
      { x: 2290, y: 320, h: 125 }
    ],
    trees: [
      { x: 60, y: 520, h: 110, s: 1.0 },
      { x: 235, y: 520, h: 85, s: 0.85 },
      { x: 885, y: 420, h: 125, s: 1.1 },
      { x: 1040, y: 420, h: 95, s: 0.9 },
      { x: 1585, y: 380, h: 115, s: 1.0 },
      { x: 1745, y: 380, h: 90, s: 0.85 },
      { x: 2215, y: 320, h: 105, s: 0.95 },
      { x: 2395, y: 320, h: 130, s: 1.15 }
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
