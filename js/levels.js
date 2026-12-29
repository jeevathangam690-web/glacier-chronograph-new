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
    name: "Ice Mountains",
    hint: "Watch your footing on slippery ice, dodge falling ice blocks, and seek out hidden crystals!",
    worldWidth: 2620,
    worldHeight: 920,
    spawn: { x: 95, y: 610 },
    portal: { x: 2430, y: 178 },
    palette: {
      skyTop: "#060e1d",
      skyMid: "#112442",
      skyBottom: "#284c75",
      auroraA: "rgba(110, 247, 210, 0.16)",
      auroraB: "rgba(255, 200, 110, 0.12)"
    },
    platforms: [
      { x: 0, y: 680, w: 280, h: 240, kind: "solid" },
      { x: 350, y: 620, w: 145, h: 26, kind: "solid", slippery: true },
      { x: 565, y: 545, w: 135, h: 26, kind: "solid", slippery: true },
      { x: 765, y: 465, w: 140, h: 26, kind: "crumble" },
      { x: 970, y: 410, w: 185, h: 510, kind: "solid", slippery: true },
      { x: 1225, y: 355, w: 130, h: 26, kind: "moving", dx: 0, dy: -95, speed: 2.1 },
      { x: 1435, y: 270, w: 140, h: 26, kind: "crumble" },
      { x: 1645, y: 315, w: 210, h: 605, kind: "solid", slippery: true },
      { x: 1925, y: 285, w: 125, h: 26, kind: "moving", dx: 95, dy: -45, speed: 2.2 },
      { x: 2170, y: 260, w: 105, h: 26, kind: "solid", slippery: true },
      { x: 2330, y: 260, w: 290, h: 660, kind: "solid" }
    ],
    spikes: [
      { x: 1040, y: 394, w: 48 },
      { x: 1715, y: 299, w: 48 },
      { x: 1785, y: 299, w: 48 }
    ],
    icicles: [
      { x: 632, y: 90, range: 480 },
      { x: 1290, y: 50, range: 360 },
      { x: 1990, y: 40, range: 310 }
    ],
    fallingBlocks: [
      { x: 405, y: 180, w: 54, h: 48, range: 440 },
      { x: 810, y: 110, w: 58, h: 50, range: 370 },
      { x: 1475, y: 30, w: 56, h: 48, range: 260 },
      { x: 2195, y: 30, w: 52, h: 46, range: 240 }
    ],
    shards: [
      { x: 215, y: 615 },
      { x: 422, y: 545 },
      { x: 632, y: 470 },
      { x: 835, y: 350, hidden: true },
      { x: 1062, y: 325 },
      { x: 1290, y: 195 },
      { x: 1505, y: 180, hidden: true },
      { x: 1750, y: 215 },
      { x: 2020, y: 170, hidden: true },
      { x: 2222, y: 190 }
    ],
    ruins: [
      { x: 140, y: 680, h: 110 },
      { x: 1062, y: 410, h: 115 },
      { x: 2430, y: 260, h: 150 }
    ]
  }
];
