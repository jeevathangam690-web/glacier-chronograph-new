// Glacier Chronograph — Core 2D Adventure Engine
(function () {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  // UI elements
  const hud = document.getElementById("hud");
  const controlsHint = document.getElementById("controlsHint");
  const hudLevel = document.getElementById("hudLevel");
  const hudHearts = document.getElementById("hudHearts");
  const hudShards = document.getElementById("hudShards");
  const hudScore = document.getElementById("hudScore");
  const hudTotalScore = document.getElementById("hudTotalScore");
  const hudTimer = document.getElementById("hudTimer");
  const hudTimerPill = document.getElementById("hudTimerPill");
  const chronoFill = document.getElementById("chronoFill");
  const chronoStatus = document.getElementById("chronoStatus");
  const btnPause = document.getElementById("btnPause");
  const btnMute = document.getElementById("btnMute");
  const btnRestart = document.getElementById("btnRestart");

  const pauseOverlay = document.getElementById("pauseOverlay");
  const btnResume = document.getElementById("btnResume");
  const btnPauseRestart = document.getElementById("btnPauseRestart");
  const btnPauseMenu = document.getElementById("btnPauseMenu");

  const titleOverlay = document.getElementById("titleOverlay");
  const btnPlay = document.getElementById("btnPlay");
  const btnInstructions = document.getElementById("btnInstructions");
  const btnSettings = document.getElementById("btnSettings");
  const btnExit = document.getElementById("btnExit");

  const instructionsOverlay = document.getElementById("instructionsOverlay");
  const btnInstructionsBack = document.getElementById("btnInstructionsBack");

  const settingsOverlay = document.getElementById("settingsOverlay");
  const btnSettingsBack = document.getElementById("btnSettingsBack");
  const toggleSound = document.getElementById("toggleSound");
  const toggleSnow = document.getElementById("toggleSnow");
  const selectRealm = document.getElementById("selectRealm");

  const exitOverlay = document.getElementById("exitOverlay");
  const btnReturnMenu = document.getElementById("btnReturnMenu");

  let snowEnabled = true;
  let startingRealm = 0;
  let unlockedLevel = 0;
  try {
    const saved = parseInt(localStorage.getItem("glacier_unlocked_level"), 10);
    if (!Number.isNaN(saved) && saved >= 0) {
      unlockedLevel = Math.min(window.LEVELS.length - 1, saved);
    }
  } catch (_) {}

  function refreshRealmSelect() {
    if (!selectRealm) return;
    Array.from(selectRealm.options).forEach((opt, i) => {
      const name = window.LEVELS[i] ? window.LEVELS[i].name : opt.textContent;
      const locked = i > unlockedLevel;
      opt.disabled = locked;
      opt.textContent = locked ? `🔒 ${i + 1} · ${name}` : `${i + 1} · ${name}`;
    });
    if (startingRealm > unlockedLevel) {
      startingRealm = unlockedLevel;
    }
    selectRealm.value = String(startingRealm);
  }

  function unlockNextLevel(completedIdx) {
    const nextIdx = Math.min(window.LEVELS.length - 1, completedIdx + 1);
    if (nextIdx > unlockedLevel) {
      unlockedLevel = nextIdx;
      try {
        localStorage.setItem("glacier_unlocked_level", String(unlockedLevel));
      } catch (_) {}
      refreshRealmSelect();
    }
  }

  const stateOverlay = document.getElementById("stateOverlay");
  const stateBadge = document.getElementById("stateBadge");
  const stateTitle = document.getElementById("stateTitle");
  const stateMessage = document.getElementById("stateMessage");
  const stateShards = document.getElementById("stateShards");
  const stateScore = document.getElementById("stateScore");
  const stateTotalScore = document.getElementById("stateTotalScore");
  const stateTime = document.getElementById("stateTime");
  const btnStateAction = document.getElementById("btnStateAction");

  const sound = new window.SoundEngine();

  // Constants
  const GRAVITY = 1520;
  const MOVE_SPEED = 335;
  const ACCEL = 2850;
  const FRICTION = 2400;
  const JUMP_VEL = -610;
  const COYOTE_TIME = 0.14;
  const JUMP_BUFFER = 0.14;
  const CHRONO_SCALE = 0.22;
  const MAX_HEARTS = 3;
  const MAX_CHRONO = 100;

  // Game state
  let mode = "title"; // "title" | "playing" | "levelComplete" | "victory" | "gameOver"
  let levelIndex = 0;
  let level = null;
  let platforms = [];
  let spikes = [];
  let icicles = [];
  let movingObstacles = [];
  let fallingBlocks = [];
  let switches = [];
  let gates = [];
  let shards = [];
  let particles = [];
  let snowflakes = [];
  let timeTrail = [];
  let worldTime = 0;
  let levelTimer = 0;
  let timeRemaining = 90;
  let shake = 0;
  let invulnTimer = 0;
  let hearts = MAX_HEARTS;
  let levelScore = 0;
  let totalScore = 0;
  let totalCrystalsCollected = 0;
  const LEVEL_CLEAR_BONUS = 500;
  let chronoEnergy = MAX_CHRONO;
  let chronoActive = false;
  let rewindActive = false;
  let trailSampleAccum = 0;

  // Camera
  const cam = { x: 0, y: 0, w: 1280, h: 720 };

  // Player
  const player = {
    x: 0,
    y: 0,
    w: 28,
    h: 44,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: false,
    coyote: 0,
    jumpBuffer: 0,
    onPlatform: null,
    scarfWave: 0,
    animTime: 0,
    squashX: 1,
    squashY: 1,
    stepPuffTimer: 0
  };

  // Input
  const keys = {
    left: false,
    right: false,
    jump: false,
    chrono: false,
    rewind: false
  };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cam.w = w;
    cam.h = h;
  }

  window.addEventListener("resize", resize);
  resize();

  function initSnow() {
    snowflakes = [];
    // Multi-depth realistic snowfall: far mist, mid flakes, near soft bokeh
    for (let i = 0; i < 160; i++) {
      const layer = i < 65 ? 0 : i < 130 ? 1 : 2;
      const r = layer === 0 ? 0.9 + Math.random() * 1.1 : layer === 1 ? 1.6 + Math.random() * 1.8 : 3.0 + Math.random() * 2.8;
      snowflakes.push({
        x: Math.random() * 2800,
        y: Math.random() * 960,
        r,
        layer,
        speed: layer === 0 ? 18 + Math.random() * 18 : layer === 1 ? 38 + Math.random() * 34 : 68 + Math.random() * 48,
        drift: layer === 0 ? -6 + Math.random() * 12 : layer === 1 ? -14 + Math.random() * 28 : -22 + Math.random() * 44,
        phase: Math.random() * Math.PI * 2,
        sway: 10 + Math.random() * 24,
        alpha: layer === 0 ? 0.18 + Math.random() * 0.25 : layer === 1 ? 0.35 + Math.random() * 0.4 : 0.22 + Math.random() * 0.28
      });
    }
  }

  function loadLevel(idx, keepHearts = false) {
    levelIndex = idx;
    level = window.LEVELS[idx];
    levelScore = 0;
    if (!keepHearts) {
      hearts = MAX_HEARTS;
      totalScore = 0;
      totalCrystalsCollected = 0;
    }
    chronoEnergy = MAX_CHRONO;
    chronoActive = false;
    rewindActive = false;
    levelTimer = 0;
    timeRemaining = level.timeLimit || 90;
    invulnTimer = 0;
    timeTrail = [];
    particles = [];
    shake = 0;

    platforms = level.platforms.map((p) => ({
      ...p,
      baseX: p.x,
      baseY: p.y,
      phase: Math.random() * Math.PI * 2,
      crumbleTimer: 0,
      broken: false,
      respawnTimer: 0,
      dxFrame: 0,
      dyFrame: 0
    }));

    spikes = level.spikes.map((s) => ({ ...s }));
    icicles = level.icicles.map((ic) => ({
      ...ic,
      baseY: ic.y,
      currY: ic.y,
      vy: 0,
      state: "hang", // "hang" | "shake" | "fall" | "wait"
      timer: 0
    }));
    movingObstacles = (level.movingObstacles || []).map((mo) => ({
      ...mo,
      baseX: mo.x,
      baseY: mo.y,
      currX: mo.x,
      currY: mo.y,
      phase: Math.random() * Math.PI * 2,
      spin: 0
    }));
    fallingBlocks = (level.fallingBlocks || []).map((fb) => ({
      ...fb,
      baseY: fb.y,
      currY: fb.y,
      vy: 0,
      state: "hang",
      timer: 0
    }));
    switches = (level.switches || []).map((sw) => ({ ...sw, active: false }));
    gates = (level.gates || []).map((gt) => ({ ...gt, open: false, openProgress: 0 }));
    shards = level.shards.map((sh) => ({
      ...sh,
      collected: false,
      bob: Math.random() * Math.PI * 2
    }));

    player.x = level.spawn.x;
    player.y = level.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.grounded = false;
    player.coyote = 0;
    player.jumpBuffer = 0;
    player.onPlatform = null;

    cam.x = Math.max(0, player.x - cam.w * 0.35);
    cam.y = Math.max(0, player.y - cam.h * 0.55);

    updateHud();
  }

  function spawnBurst(x, y, color, count = 12, speed = 150) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 35 + Math.random() * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 40,
        r: 2 + Math.random() * 3.5,
        color,
        life: 0.4 + Math.random() * 0.4,
        maxLife: 0.8
      });
    }
  }

  function updateHud() {
    hudLevel.textContent = `${levelIndex + 1} / ${window.LEVELS.length} · ${level.name}`;
    const collected = shards.filter((s) => s.collected).length;
    hudShards.textContent = `${collected} / ${shards.length}`;
    if (hudScore) hudScore.textContent = String(levelScore);
    if (hudTotalScore) hudTotalScore.textContent = String(totalScore);
    if (hudTimer) {
      const t = Math.max(0, Math.ceil(timeRemaining));
      const mins = String(Math.floor(t / 60)).padStart(2, "0");
      const secs = String(t % 60).padStart(2, "0");
      hudTimer.textContent = `${mins}:${secs}`;
      if (hudTimerPill) hudTimerPill.classList.toggle("low", t <= 15);
    }

    let heartsHtml = "";
    for (let i = 0; i < MAX_HEARTS; i++) {
      heartsHtml += `<span class="heart ${i < hearts ? "" : "empty"}">♥</span>`;
    }
    hudHearts.innerHTML = heartsHtml;

    chronoFill.style.width = `${Math.max(0, Math.min(100, chronoEnergy))}%`;
    if (rewindActive) {
      chronoStatus.textContent = "REWIND";
    } else if (chronoActive) {
      chronoStatus.textContent = "SLOWED";
    } else if (chronoEnergy < 12) {
      chronoStatus.textContent = "RECHARGING";
    } else {
      chronoStatus.textContent = "READY";
    }
  }

  function showOverlay(badge, title, message, actionLabel) {
    stateBadge.textContent = badge;
    stateTitle.textContent = title;
    stateMessage.textContent = message;
    const collected = shards.filter((s) => s.collected).length;
    stateShards.textContent = `${collected} / ${shards.length}`;
    if (stateScore) stateScore.textContent = String(levelScore);
    if (stateTotalScore) stateTotalScore.textContent = String(totalScore);
    stateTime.textContent = `${levelTimer.toFixed(1)}s`;
    btnStateAction.textContent = actionLabel;
    stateOverlay.classList.remove("hidden");
  }

  function startGame() {
    sound.unlock();
    titleOverlay.classList.add("hidden");
    instructionsOverlay.classList.add("hidden");
    settingsOverlay.classList.add("hidden");
    exitOverlay.classList.add("hidden");
    stateOverlay.classList.add("hidden");
    hud.classList.remove("hidden");
    hud.setAttribute("aria-hidden", "false");
    controlsHint.classList.remove("hidden");
    loadLevel(startingRealm, false);
    mode = "playing";
  }

  function showMainMenu() {
    mode = "title";
    hud.classList.add("hidden");
    hud.setAttribute("aria-hidden", "true");
    controlsHint.classList.add("hidden");
    stateOverlay.classList.add("hidden");
    instructionsOverlay.classList.add("hidden");
    settingsOverlay.classList.add("hidden");
    exitOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    titleOverlay.classList.remove("hidden");
  }

  function togglePause() {
    if (mode === "playing") {
      mode = "paused";
      pauseOverlay.classList.remove("hidden");
      if (btnPause) btnPause.textContent = "▶";
    } else if (mode === "paused") {
      mode = "playing";
      pauseOverlay.classList.add("hidden");
      if (btnPause) btnPause.textContent = "⏸";
    }
  }

  function damagePlayer() {
    if (invulnTimer > 0 || mode !== "playing") return;
    hearts--;
    sound.hurt();
    shake = 10;
    invulnTimer = 1.25;
    spawnBurst(player.x + player.w / 2, player.y + player.h / 2, "#ff7b89", 18, 200);

    if (hearts <= 0) {
      mode = "gameOver";
      updateHud();
      showOverlay("CHRONOGRAPH SHATTERED", level.name, "The glacier claimed your lantern. Try again!", "RETRY LEVEL");
      return;
    }

    // Reset player to spawn smoothly
    player.x = level.spawn.x;
    player.y = level.spawn.y;
    player.vx = 0;
    player.vy = 0;
    timeTrail = [];
    updateHud();
  }

  function rectOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function update(dt) {
    worldTime += dt;
    if (shake > 0) shake = Math.max(0, shake - dt * 28);
    if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);

    // Ambient realistic snowfall with gentle wind gusts and sinusoidal sway
    const snowScale = mode === "playing" && chronoActive ? CHRONO_SCALE : 1;
    const windGust = Math.sin(worldTime * 0.32) * 26 + Math.sin(worldTime * 0.87) * 10;
    for (const s of snowflakes) {
      const layerFactor = s.layer === 0 ? 0.45 : s.layer === 1 ? 0.85 : 1.25;
      s.phase += dt * (1.2 + s.layer * 0.4) * snowScale;
      s.y += s.speed * dt * snowScale;
      s.x += (s.drift + windGust * layerFactor + Math.sin(s.phase) * s.sway) * dt * snowScale;
      if (s.y > cam.h + 40) {
        s.y = -20;
        s.x = Math.random() * (cam.w + 300) - 150;
      }
      if (s.x < -180) s.x = cam.w + 120;
      if (s.x > cam.w + 180) s.x = -120;
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
    }

    if (mode !== "playing") {
      // Gentle camera pan on title screen
      if (mode === "title" && level) {
        cam.x = (Math.sin(worldTime * 0.14) * 0.5 + 0.5) * Math.max(0, level.worldWidth - cam.w);
        cam.y = Math.max(0, 120);
      }
      return;
    }

    levelTimer += dt;
    timeRemaining = Math.max(0, timeRemaining - dt);
    if (timeRemaining <= 0) {
      sound.hurt();
      mode = "gameOver";
      updateHud();
      showOverlay("TIME EXPIRED", level.name, "The glacier froze over before you reached the gate. Try again!", "RETRY LEVEL");
      return;
    }

    // Handle Chrono Rewind (hold Q)
    const canRewind = keys.rewind && timeTrail.length > 2 && chronoEnergy > 2;
    rewindActive = canRewind;

    if (rewindActive) {
      chronoActive = false;
      chronoEnergy = Math.max(0, chronoEnergy - dt * 36);
      const snap = timeTrail.pop();
      if (snap) {
        player.x = snap.x;
        player.y = snap.y;
        player.vx = snap.vx;
        player.vy = snap.vy;
        player.facing = snap.facing;
      }
      sound.rewind();
      if (Math.random() < 0.65) {
        spawnBurst(player.x + player.w / 2, player.y + player.h / 2, "#ffd479", 1, 60);
      }
      updateCamera(dt);
      updateHud();
      return;
    }

    // Handle Chrono Slow (hold Shift or E)
    const wantsChrono = keys.chrono && chronoEnergy > 2;
    if (wantsChrono && !chronoActive) {
      sound.chronoOn();
    }
    chronoActive = wantsChrono;
    if (chronoActive) {
      chronoEnergy = Math.max(0, chronoEnergy - dt * 28);
      sound.chronoTick(performance.now());
    } else {
      chronoEnergy = Math.min(MAX_CHRONO, chronoEnergy + dt * 22);
    }

    const envDt = dt * (chronoActive ? CHRONO_SCALE : 1);

    // Update platforms
    for (const p of platforms) {
      const oldX = p.x;
      const oldY = p.y;
      if (p.kind === "moving") {
        p.phase += envDt * p.speed;
        const t = (Math.sin(p.phase) + 1) * 0.5;
        p.x = p.baseX + (p.dx || 0) * t;
        p.y = p.baseY + (p.dy || 0) * t;
      }
      p.dxFrame = p.x - oldX;
      p.dyFrame = p.y - oldY;

      if (p.kind === "crumble") {
        if (p.broken) {
          p.respawnTimer -= envDt;
          if (p.respawnTimer <= 0) {
            p.broken = false;
            p.crumbleTimer = 0;
          }
        } else if (p.crumbleTimer > 0) {
          p.crumbleTimer += envDt;
          if (p.crumbleTimer > 0.65) {
            p.broken = true;
            p.respawnTimer = 2.6;
            sound.crack();
            spawnBurst(p.x + p.w / 2, p.y + p.h / 2, "#a8e6ff", 14, 140);
          }
        }
      }
    }

    // Carry player with moving platform
    if (player.onPlatform && !player.onPlatform.broken) {
      player.x += player.onPlatform.dxFrame;
      player.y += player.onPlatform.dyFrame;
    }

    // Player horizontal movement (lower friction on slippery ice)
    const onSlippery = player.grounded && player.onPlatform && player.onPlatform.slippery;
    const effAccel = onSlippery ? ACCEL * 0.42 : ACCEL;
    const effFriction = onSlippery ? FRICTION * 0.14 : FRICTION;
    let moveDir = 0;
    if (keys.left) moveDir -= 1;
    if (keys.right) moveDir += 1;

    if (moveDir !== 0) {
      player.facing = moveDir;
      player.vx += moveDir * effAccel * dt;
      if (Math.abs(player.vx) > MOVE_SPEED) {
        player.vx = moveDir * MOVE_SPEED;
      }
    } else {
      const decel = effFriction * dt;
      if (Math.abs(player.vx) <= decel) player.vx = 0;
      else player.vx -= Math.sign(player.vx) * decel;
    }

    const absVx = Math.abs(player.vx);
    player.scarfWave += dt * (4 + absVx * 0.032);
    player.animTime += dt * (player.grounded ? (absVx > 15 ? 4.5 + (absVx / MOVE_SPEED) * 8.5 : 2.2) : 3.0);

    // Smoothly recover squash & stretch toward (1, 1)
    player.squashX += (1 - player.squashX) * Math.min(1, dt * 14);
    player.squashY += (1 - player.squashY) * Math.min(1, dt * 14);

    // Snow footstep puffs while walking/running on ground
    if (player.grounded && absVx > 70) {
      player.stepPuffTimer -= dt;
      if (player.stepPuffTimer <= 0) {
        player.stepPuffTimer = absVx > 220 ? 0.14 : 0.24;
        spawnBurst(player.x + player.w / 2 - player.facing * 6, player.y + player.h, "#e6f8ff", 2, 42);
      }
    } else {
      player.stepPuffTimer = 0.05;
    }

    // Coyote & Jump buffer
    if (player.grounded) {
      player.coyote = COYOTE_TIME;
    } else {
      player.coyote = Math.max(0, player.coyote - dt);
    }
    if (player.jumpBuffer > 0) {
      player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
    }
    if (player.jumpBuffer > 0 && player.coyote > 0) {
      player.vy = JUMP_VEL;
      player.grounded = false;
      player.coyote = 0;
      player.jumpBuffer = 0;
      player.onPlatform = null;
      player.squashX = 0.78;
      player.squashY = 1.26;
      sound.jump();
      spawnBurst(player.x + player.w / 2, player.y + player.h, "#d8f4ff", 7, 90);
    }

    // Gravity
    player.vy = Math.min(920, player.vy + GRAVITY * dt);

    // Move X + resolve
    player.x += player.vx * dt;
    player.x = Math.max(0, Math.min(level.worldWidth - player.w, player.x));
    for (const p of platforms) {
      if (p.broken) continue;
      if (rectOverlap(player.x, player.y, player.w, player.h, p.x, p.y, p.w, p.h)) {
        if (player.vx > 0) player.x = p.x - player.w;
        else if (player.vx < 0) player.x = p.x + p.w;
        player.vx = 0;
      }
    }
    // Collide with locked ice barrier gates
    for (const gt of gates) {
      if (gt.open) continue;
      if (rectOverlap(player.x, player.y, player.w, player.h, gt.x, gt.y, gt.w, gt.h)) {
        if (player.vx > 0) player.x = gt.x - player.w;
        else if (player.vx < 0) player.x = gt.x + gt.w;
        player.vx = 0;
      }
    }

    // Move Y + resolve
    const wasGrounded = player.grounded;
    player.grounded = false;
    player.onPlatform = null;
    player.y += player.vy * dt;

    for (const p of platforms) {
      if (p.broken) continue;
      if (rectOverlap(player.x, player.y, player.w, player.h, p.x, p.y, p.w, p.h)) {
        if (player.vy >= 0 && player.y + player.h - player.vy * dt <= p.y + 18) {
          player.y = p.y - player.h;
          player.vy = 0;
          player.grounded = true;
          player.onPlatform = p;
          if (!wasGrounded) {
            sound.land();
            player.squashX = 1.24;
            player.squashY = 0.78;
            spawnBurst(player.x + player.w / 2, player.y + player.h, "#d8f4ff", 5, 75);
          }
          if (p.kind === "crumble" && p.crumbleTimer === 0) {
            p.crumbleTimer = 0.01;
          }
        } else if (player.vy < 0) {
          player.y = p.y + p.h;
          player.vy = 0;
        }
      }
    }

    // Fell out of world
    if (player.y > level.worldHeight + 120) {
      damagePlayer();
    }

    // Spikes
    for (const s of spikes) {
      if (rectOverlap(player.x + 4, player.y + 4, player.w - 8, player.h - 4, s.x, s.y, s.w, 16)) {
        damagePlayer();
      }
    }

    // Icicles (affected by Chrono Slow!)
    for (const ic of icicles) {
      const distX = Math.abs(player.x + player.w / 2 - ic.x);
      if (ic.state === "hang") {
        if (distX < 130 && player.y > ic.currY) {
          ic.state = "shake";
          ic.timer = 0.35;
        }
      } else if (ic.state === "shake") {
        ic.timer -= envDt;
        if (ic.timer <= 0) {
          ic.state = "fall";
          ic.vy = 100;
        }
      } else if (ic.state === "fall") {
        ic.vy += 900 * envDt;
        ic.currY += ic.vy * envDt;
        if (rectOverlap(player.x + 3, player.y + 3, player.w - 6, player.h - 6, ic.x - 10, ic.currY, 20, 38)) {
          damagePlayer();
          ic.state = "wait";
          ic.timer = 1.6;
        } else if (ic.currY > ic.baseY + ic.range) {
          spawnBurst(ic.x, ic.currY + 24, "#b8efff", 8, 100);
          ic.state = "wait";
          ic.timer = 1.8;
        }
      } else if (ic.state === "wait") {
        ic.timer -= envDt;
        if (ic.timer <= 0) {
          ic.currY = ic.baseY;
          ic.vy = 0;
          ic.state = "hang";
        }
      }
    }

    // Moving obstacles (spinning ice blades affected by Chrono Slow)
    for (const mo of movingObstacles) {
      mo.phase += envDt * mo.speed;
      mo.spin += envDt * 6;
      mo.currX = mo.baseX + Math.cos(mo.phase) * (mo.dx || 0);
      mo.currY = mo.baseY + Math.sin(mo.phase) * (mo.dy || 0);
      const px = player.x + player.w / 2;
      const py = player.y + player.h / 2;
      const dist = Math.hypot(px - mo.currX, py - mo.currY);
      if (dist < mo.r + 12) {
        damagePlayer();
      }
    }

    // Falling ice blocks (affected by Chrono Slow)
    for (const fb of fallingBlocks) {
      const distX = Math.abs(player.x + player.w / 2 - (fb.x + fb.w / 2));
      if (fb.state === "hang") {
        if (distX < 140 && player.y > fb.currY) {
          fb.state = "shake";
          fb.timer = 0.42;
        }
      } else if (fb.state === "shake") {
        fb.timer -= envDt;
        if (fb.timer <= 0) {
          fb.state = "fall";
          fb.vy = 70;
        }
      } else if (fb.state === "fall") {
        fb.vy += 860 * envDt;
        fb.currY += fb.vy * envDt;
        if (rectOverlap(player.x + 3, player.y + 3, player.w - 6, player.h - 6, fb.x + 2, fb.currY + 2, fb.w - 4, fb.h - 4)) {
          damagePlayer();
          fb.state = "wait";
          fb.timer = 1.9;
        } else if (fb.currY > fb.baseY + fb.range) {
          spawnBurst(fb.x + fb.w / 2, fb.currY + fb.h, "#b8efff", 12, 130);
          sound.crack();
          fb.state = "wait";
          fb.timer = 2.0;
        }
      } else if (fb.state === "wait") {
        fb.timer -= envDt;
        if (fb.timer <= 0) {
          fb.currY = fb.baseY;
          fb.vy = 0;
          fb.state = "hang";
        }
      }
    }

    // Crystal switches & puzzle gates
    for (const sw of switches) {
      if (!sw.active && rectOverlap(player.x, player.y, player.w, player.h, sw.x - 20, sw.y - 16, 40, 28)) {
        sw.active = true;
        sound.shard();
        shake = 6;
        spawnBurst(sw.x, sw.y, "#6ef0ff", 20, 180);
        for (const gt of gates) {
          if (gt.id === sw.id) {
            gt.open = true;
            spawnBurst(gt.x + gt.w / 2, gt.y + gt.h / 2, "#6ef0ff", 22, 160);
          }
        }
      }
    }
    for (const gt of gates) {
      if (gt.open && gt.openProgress < 1) {
        gt.openProgress = Math.min(1, gt.openProgress + dt * 2.2);
      }
    }

    // Shards
    for (const sh of shards) {
      if (sh.collected) continue;
      sh.bob += dt * 3.2;
      const sy = sh.y + Math.sin(sh.bob) * 6;
      if (rectOverlap(player.x, player.y, player.w, player.h, sh.x - 14, sy - 14, 28, 28)) {
        sh.collected = true;
        const pts = sh.hidden ? 200 : 100;
        levelScore += pts;
        totalScore += pts;
        totalCrystalsCollected++;
        sound.shard();
        chronoEnergy = Math.min(MAX_CHRONO, chronoEnergy + 20);
        spawnBurst(sh.x, sy, "#4fd9ff", 16, 160);
      }
    }

    // Portal
    const pt = level.portal;
    if (rectOverlap(player.x, player.y, player.w, player.h, pt.x - 28, pt.y - 20, 56, 95)) {
      sound.portal();
      levelScore += LEVEL_CLEAR_BONUS;
      totalScore += LEVEL_CLEAR_BONUS;
      unlockNextLevel(levelIndex);
      updateHud();
      spawnBurst(pt.x, pt.y + 30, "#a8e6ff", 24, 220);
      if (levelIndex + 1 < window.LEVELS.length) {
        mode = "levelComplete";
        showOverlay("REALM CLEARED", level.name, `The Sundial Gate hums to life (+${LEVEL_CLEAR_BONUS} completion bonus). Next realm unlocked!`, "NEXT REALM");
      } else {
        mode = "victory";
        const allPossible = window.LEVELS.reduce((sum, lv) => sum + lv.shards.length, 0);
        showOverlay(
          "CONGRATULATIONS!",
          "Adventure Complete!",
          `You conquered all five realms of the Glacier Chronograph (+${LEVEL_CLEAR_BONUS} bonus).`,
          "PLAY AGAIN"
        );
        stateShards.textContent = `${totalCrystalsCollected} / ${allPossible}`;
      }
    }

    // Record time-trail snapshot
    trailSampleAccum += dt;
    if (trailSampleAccum >= 0.03) {
      trailSampleAccum = 0;
      timeTrail.push({
        x: player.x,
        y: player.y,
        vx: player.vx,
        vy: player.vy,
        facing: player.facing
      });
      if (timeTrail.length > 120) timeTrail.shift();
    }

    updateCamera(dt);
    updateHud();
  }

  function updateCamera(dt) {
    const targetX = player.x + player.w / 2 - cam.w * 0.42 + player.facing * 50;
    const targetY = player.y + player.h / 2 - cam.h * 0.56;
    const maxCamX = Math.max(0, level.worldWidth - cam.w);
    const maxCamY = Math.max(0, level.worldHeight - cam.h);
    cam.x += (Math.max(0, Math.min(maxCamX, targetX)) - cam.x) * Math.min(1, dt * 6);
    cam.y += (Math.max(0, Math.min(maxCamY, targetY)) - cam.y) * Math.min(1, dt * 5);
  }

  // Rendering
  function drawBackground() {
    const pal = level.palette;
    const g = ctx.createLinearGradient(0, 0, 0, cam.h);
    g.addColorStop(0, pal.skyTop);
    g.addColorStop(0.55, pal.skyMid);
    g.addColorStop(1, pal.skyBottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cam.w, cam.h);

    // Subtle stars
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    for (let i = 0; i < 45; i++) {
      const sx = ((i * 197 + 43) % (cam.w + 80)) - ((cam.x * 0.04) % (cam.w + 80));
      const sy = (i * 89) % (cam.h * 0.55);
      const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(worldTime * 0.9 + i));
      ctx.globalAlpha = twinkle * 0.7;
      ctx.fillRect(sx < 0 ? sx + cam.w : sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;

    // Moon with icy winter halo
    const moonX = cam.w * 0.78 - cam.x * 0.02;
    const moonY = cam.h * 0.2;
    const halo = ctx.createRadialGradient(moonX, moonY, 18, moonX, moonY, 165);
    halo.addColorStop(0, "rgba(235, 249, 255, 0.55)");
    halo.addColorStop(0.28, "rgba(150, 220, 255, 0.22)");
    halo.addColorStop(0.6, "rgba(110, 190, 240, 0.06)");
    halo.addColorStop(1, "rgba(110, 190, 240, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 165, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#eefaff";
    ctx.beginPath();
    ctx.arc(moonX, moonY, 34, 0, Math.PI * 2);
    ctx.fill();

    // Aurora ribbons
    ctx.save();
    for (let r = 0; r < 2; r++) {
      ctx.fillStyle = r === 0 ? pal.auroraA : pal.auroraB;
      ctx.beginPath();
      const baseY = 95 + r * 52;
      ctx.moveTo(0, baseY);
      for (let x = 0; x <= cam.w; x += 60) {
        const y = baseY + Math.sin(x * 0.004 + worldTime * (0.28 + r * 0.12) + r * 2) * 34;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(cam.w, baseY + 115);
      ctx.lineTo(0, baseY + 115);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Multi-layer snowy mountain ranges with lit snow caps
    drawSnowyMountainLayer(0.08, cam.h * 0.62, 220, "#102845", "#c8ebff", 0.35);
    drawSnowyMountainLayer(0.18, cam.h * 0.70, 175, "#153459", "#dcf4ff", 0.55);
    drawSnowyMountainLayer(0.30, cam.h * 0.77, 125, "#1c436b", "#eefaff", 0.72);

    // Distant ice cave archways tucked along the lower ridge
    drawIceCaveSilhouettes();

    // Reflective frozen lake at the glacier basin
    const lakeY = cam.h * 0.81;
    const lakeGrad = ctx.createLinearGradient(0, lakeY, 0, cam.h);
    lakeGrad.addColorStop(0, "rgba(130, 212, 245, 0.52)");
    lakeGrad.addColorStop(0.28, "rgba(52, 122, 168, 0.68)");
    lakeGrad.addColorStop(1, "rgba(14, 38, 66, 0.92)");
    ctx.fillStyle = lakeGrad;
    ctx.fillRect(0, lakeY, cam.w, cam.h - lakeY);

    // Shimmering horizon frost line
    ctx.fillStyle = "rgba(230, 250, 255, 0.55)";
    ctx.fillRect(0, lakeY, cam.w, 2);

    // Moon & aurora reflection ripples on frozen lake
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const ry = lakeY + 8 + i * 9;
      const rw = Math.max(12, 92 - i * 4.5 + Math.sin(worldTime * 1.4 + i) * 14);
      ctx.fillStyle = `rgba(220, 248, 255, ${0.22 - i * 0.012})`;
      ctx.fillRect(moonX - rw / 2, ry, rw, 2);
    }
    ctx.restore();

    // Subtle diagonal ice cracks / specular sheen on the lake
    ctx.strokeStyle = "rgba(210, 245, 255, 0.16)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      const cx = ((i * 340 - cam.x * 0.35) % (cam.w + 340));
      const drawX = cx < -100 ? cx + cam.w + 340 : cx;
      ctx.beginPath();
      ctx.moveTo(drawX, lakeY + 6);
      ctx.lineTo(drawX + 42, lakeY + 28);
      ctx.lineTo(drawX + 18, lakeY + 56);
      ctx.stroke();
    }
  }

  function drawSnowyMountainLayer(parallax, baseY, amp, rockColor, snowColor, snowAlpha) {
    const step = 150;
    const offset = -(cam.x * parallax) % step;
    // Main mountain body
    ctx.fillStyle = rockColor;
    ctx.beginPath();
    ctx.moveTo(0, cam.h);
    const peaks = [];
    for (let x = offset - step; x <= cam.w + step * 2; x += step) {
      const idx = Math.floor((x - offset + cam.x * parallax) / step);
      const h = amp * (0.48 + 0.52 * Math.abs(Math.sin(idx * 1.7 + parallax * 11)));
      const px = x;
      const py = baseY - h;
      peaks.push({ x: px, y: py, nextX: x + step * 0.5, nextY: baseY - h * 0.36 });
      ctx.lineTo(px, py);
      ctx.lineTo(x + step * 0.5, baseY - h * 0.36);
    }
    ctx.lineTo(cam.w, cam.h);
    ctx.closePath();
    ctx.fill();

    // Lit snow caps on left-facing ridge slopes
    ctx.save();
    ctx.globalAlpha = snowAlpha;
    ctx.fillStyle = snowColor;
    for (const p of peaks) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + 28, p.y + 42);
      ctx.lineTo(p.x + 6, p.y + 34);
      ctx.lineTo(p.x - 24, p.y + 48);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawIceCaveSilhouettes() {
    const caveY = cam.h * 0.81;
    const spacing = 520;
    const offset = -(cam.x * 0.38) % spacing;
    for (let x = offset - spacing; x <= cam.w + spacing; x += spacing) {
      // Crystalline ice cliff surrounding the cave mouth
      ctx.fillStyle = "rgba(18, 48, 78, 0.72)";
      ctx.beginPath();
      ctx.moveTo(x - 105, caveY);
      ctx.lineTo(x - 75, caveY - 92);
      ctx.lineTo(x, caveY - 122);
      ctx.lineTo(x + 78, caveY - 88);
      ctx.lineTo(x + 108, caveY);
      ctx.closePath();
      ctx.fill();

      // Dark glowing ice cave archway interior
      const caveGrad = ctx.createRadialGradient(x, caveY - 22, 8, x, caveY - 22, 62);
      caveGrad.addColorStop(0, "rgba(110, 224, 255, 0.32)");
      caveGrad.addColorStop(0.55, "rgba(22, 58, 92, 0.82)");
      caveGrad.addColorStop(1, "rgba(8, 22, 42, 0.95)");
      ctx.fillStyle = caveGrad;
      ctx.beginPath();
      ctx.arc(x, caveY, 46, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();

      // Hanging stalactites inside cave mouth
      ctx.fillStyle = "rgba(195, 240, 255, 0.55)";
      for (let s = -2; s <= 2; s++) {
        const sx = x + s * 14;
        const sh = 12 + (2 - Math.abs(s)) * 5;
        ctx.beginPath();
        ctx.moveTo(sx - 4, caveY - 38 + Math.abs(s) * 4);
        ctx.lineTo(sx + 4, caveY - 38 + Math.abs(s) * 4);
        ctx.lineTo(sx, caveY - 38 + Math.abs(s) * 4 + sh);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function drawWorld() {
    ctx.save();
    const sx = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    const sy = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    ctx.translate(-Math.floor(cam.x) + sx, -Math.floor(cam.y) + sy);

    // Decorative ancient ruins pillars
    for (const r of level.ruins || []) {
      ctx.fillStyle = "rgba(170, 210, 235, 0.14)";
      ctx.fillRect(r.x - 18, r.y - r.h, 36, r.h);
      ctx.fillStyle = "rgba(255, 212, 121, 0.22)";
      ctx.fillRect(r.x - 22, r.y - r.h - 8, 44, 8);
    }

    // Frozen Castle backdrop (Glacier Kingdom)
    if (level.castle) {
      const cx = level.castle.x;
      const cy = level.castle.y;
      ctx.save();
      // Main keep
      const wallGrad = ctx.createLinearGradient(cx, cy - 220, cx, cy);
      wallGrad.addColorStop(0, "rgba(195, 238, 255, 0.72)");
      wallGrad.addColorStop(1, "rgba(42, 92, 138, 0.85)");
      ctx.fillStyle = wallGrad;
      ctx.fillRect(cx - 120, cy - 150, 240, 150);

      // Side towers & central spire
      const towers = [
        { x: cx - 125, w: 46, h: 195 },
        { x: cx + 79, w: 46, h: 195 },
        { x: cx - 38, w: 76, h: 235 }
      ];
      for (const t of towers) {
        ctx.fillStyle = wallGrad;
        ctx.fillRect(t.x, cy - t.h, t.w, t.h);
        // Pointed ice roof spire
        ctx.fillStyle = "#e6faff";
        ctx.beginPath();
        ctx.moveTo(t.x - 6, cy - t.h);
        ctx.lineTo(t.x + t.w / 2, cy - t.h - 68);
        ctx.lineTo(t.x + t.w + 6, cy - t.h);
        ctx.closePath();
        ctx.fill();
        // Glowing arched window
        ctx.fillStyle = "#ffd479";
        ctx.beginPath();
        ctx.arc(t.x + t.w / 2, cy - t.h + 44, 7, Math.PI, 0);
        ctx.lineTo(t.x + t.w / 2 + 7, cy - t.h + 62);
        ctx.lineTo(t.x + t.w / 2 - 7, cy - t.h + 62);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Snowy pine trees (Frozen Forest & any level with trees)
    for (const tr of level.trees || []) {
      const s = tr.s || 1;
      const trunkW = 12 * s;
      const trunkH = 26 * s;
      ctx.fillStyle = "#3a2c26";
      ctx.fillRect(tr.x - trunkW / 2, tr.y - trunkH, trunkW, trunkH);

      // Layered pine boughs with snow caps
      for (let tier = 0; tier < 3; tier++) {
        const tierY = tr.y - trunkH - tier * 24 * s;
        const halfW = (34 - tier * 8) * s;
        const boughH = 38 * s;

        ctx.fillStyle = tier === 0 ? "#123447" : tier === 1 ? "#174359" : "#1d526c";
        ctx.beginPath();
        ctx.moveTo(tr.x, tierY - boughH);
        ctx.lineTo(tr.x + halfW, tierY);
        ctx.lineTo(tr.x - halfW, tierY);
        ctx.closePath();
        ctx.fill();

        // Snow blanket on top of each pine tier
        ctx.fillStyle = "#e8f8ff";
        ctx.beginPath();
        ctx.moveTo(tr.x, tierY - boughH);
        ctx.lineTo(tr.x + halfW * 0.56, tierY - boughH * 0.44);
        ctx.lineTo(tr.x + halfW * 0.2, tierY - boughH * 0.54);
        ctx.lineTo(tr.x, tierY - boughH * 0.36);
        ctx.lineTo(tr.x - halfW * 0.22, tierY - boughH * 0.54);
        ctx.lineTo(tr.x - halfW * 0.56, tierY - boughH * 0.44);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Platforms
    for (const p of platforms) {
      if (p.broken) {
        // Faint ghostly outline where crumbling bridge will reform
        ctx.strokeStyle = "rgba(168, 230, 255, 0.28)";
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(p.x, p.y, p.w, p.h);
        ctx.setLineDash([]);
        continue;
      }

      const ox = p.crumbleTimer > 0 ? (Math.random() - 0.5) * 4 : 0;
      const bodyGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + Math.min(p.h, 80));
      if (p.kind === "moving") {
        bodyGrad.addColorStop(0, "#4690b8");
        bodyGrad.addColorStop(1, "#1c405e");
      } else if (p.kind === "crumble") {
        bodyGrad.addColorStop(0, "#7ab8d9");
        bodyGrad.addColorStop(1, "#355d78");
      } else {
        bodyGrad.addColorStop(0, "#2c557a");
        bodyGrad.addColorStop(1, "#102338");
      }
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(p.x + ox, p.y, p.w, p.h, 6);
      ctx.fill();

      // Snow / ice cap with distinct style per platform type
      ctx.fillStyle = p.kind === "moving" ? "#ffd479" : p.slippery ? "#7be7ff" : p.kind === "crumble" ? "#c2e6f5" : "#eefaff";
      ctx.beginPath();
      ctx.roundRect(p.x + ox, p.y, p.w, 8, [6, 6, 2, 2]);
      ctx.fill();

      // Glossy highlight on slippery ice
      if (p.slippery) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        ctx.fillRect(p.x + ox + 10, p.y + 2, Math.max(12, p.w - 20), 2);
      }

      // Crack lines on crumbling bridges
      if (p.kind === "crumble") {
        ctx.strokeStyle = "rgba(18, 52, 82, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p.x + ox + p.w * 0.28, p.y + 4);
        ctx.lineTo(p.x + ox + p.w * 0.34, p.y + p.h * 0.65);
        ctx.moveTo(p.x + ox + p.w * 0.72, p.y + 3);
        ctx.lineTo(p.x + ox + p.w * 0.66, p.y + p.h * 0.75);
        ctx.stroke();
      }

      // Subtle glowing core on moving clockwork platforms
      if (p.kind === "moving") {
        ctx.fillStyle = "rgba(255, 212, 121, 0.45)";
        ctx.fillRect(p.x + ox + 12, p.y + p.h - 5, Math.max(10, p.w - 24), 2.5);
      }

      // Hanging miniature icicle fringe on solid ledges
      if (p.kind === "solid" && p.h <= 40) {
        ctx.fillStyle = "rgba(180, 236, 255, 0.55)";
        for (let ix = p.x + 14; ix < p.x + p.w - 14; ix += 26) {
          ctx.beginPath();
          ctx.moveTo(ix - 5, p.y + p.h);
          ctx.lineTo(ix + 5, p.y + p.h);
          ctx.lineTo(ix, p.y + p.h + 9);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    // Spikes
    ctx.fillStyle = "#c8f0ff";
    for (const s of spikes) {
      const count = Math.floor(s.w / 16);
      for (let i = 0; i < count; i++) {
        const bx = s.x + i * 16;
        ctx.beginPath();
        ctx.moveTo(bx, s.y + 16);
        ctx.lineTo(bx + 8, s.y);
        ctx.lineTo(bx + 16, s.y + 16);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Icicles
    for (const ic of icicles) {
      if (ic.state === "wait") continue;
      const jx = ic.state === "shake" ? (Math.random() - 0.5) * 4 : 0;
      const grad = ctx.createLinearGradient(ic.x, ic.currY, ic.x, ic.currY + 38);
      grad.addColorStop(0, "#e6faff");
      grad.addColorStop(1, "#66c5eb");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(ic.x - 10 + jx, ic.currY);
      ctx.lineTo(ic.x + 10 + jx, ic.currY);
      ctx.lineTo(ic.x + jx, ic.currY + 38);
      ctx.closePath();
      ctx.fill();
    }

    // Moving spinning ice obstacles
    for (const mo of movingObstacles) {
      ctx.save();
      ctx.translate(mo.currX, mo.currY);
      ctx.rotate(mo.spin);
      ctx.fillStyle = "#7dd9f5";
      ctx.shadowColor = "rgba(125, 217, 245, 0.65)";
      ctx.shadowBlur = 12;
      const spikesCount = 8;
      ctx.beginPath();
      for (let i = 0; i < spikesCount * 2; i++) {
        const ang = (i * Math.PI) / spikesCount;
        const rad = i % 2 === 0 ? mo.r : mo.r * 0.52;
        const px = Math.cos(ang) * rad;
        const py = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#eefaff";
      ctx.beginPath();
      ctx.arc(0, 0, mo.r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Glowing cave crystal clusters
    for (const cr of level.decorCrystals || []) {
      ctx.save();
      ctx.translate(cr.x, cr.y);
      ctx.fillStyle = cr.color || "#6ef0ff";
      ctx.shadowColor = cr.color || "#6ef0ff";
      ctx.shadowBlur = 18;
      ctx.globalAlpha = 0.85;
      // Center spire
      ctx.beginPath();
      ctx.moveTo(-7, 0);
      ctx.lineTo(0, -cr.h);
      ctx.lineTo(7, 0);
      ctx.closePath();
      ctx.fill();
      // Left angled crystal
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-10, -cr.h * 0.62);
      ctx.lineTo(-4, 0);
      ctx.closePath();
      ctx.fill();
      // Right angled crystal
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(11, -cr.h * 0.56);
      ctx.lineTo(14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Crystal switches
    for (const sw of switches) {
      ctx.save();
      ctx.fillStyle = sw.active ? "#80ffdb" : "#c084fc";
      ctx.shadowColor = sw.active ? "#80ffdb" : "#c084fc";
      ctx.shadowBlur = sw.active ? 20 : 12;
      ctx.beginPath();
      ctx.roundRect(sw.x - 16, sw.y + (sw.active ? 8 : 0), 32, sw.active ? 8 : 16, 4);
      ctx.fill();
      ctx.restore();
    }

    // Locked ice barrier gates
    for (const gt of gates) {
      if (gt.openProgress >= 1) continue;
      const drawH = gt.h * (1 - gt.openProgress);
      ctx.save();
      ctx.fillStyle = "rgba(110, 240, 255, 0.52)";
      ctx.strokeStyle = "#d9fbff";
      ctx.lineWidth = 2;
      ctx.shadowColor = "rgba(110, 240, 255, 0.7)";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.roundRect(gt.x, gt.y, gt.w, drawH, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Falling ice blocks
    for (const fb of fallingBlocks) {
      if (fb.state === "wait") continue;
      const jx = fb.state === "shake" ? (Math.random() - 0.5) * 5 : 0;
      const grad = ctx.createLinearGradient(fb.x, fb.currY, fb.x, fb.currY + fb.h);
      grad.addColorStop(0, "#d9f7ff");
      grad.addColorStop(0.5, "#6dc5eb");
      grad.addColorStop(1, "#2a6f96");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(fb.x + jx, fb.currY, fb.w, fb.h, 6);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Chrono Shards (hidden crystals shimmer faintly until you get close)
    for (const sh of shards) {
      if (sh.collected) continue;
      const sy = sh.y + Math.sin(sh.bob) * 6;
      const dist = Math.hypot(player.x + player.w / 2 - sh.x, player.y + player.h / 2 - sy);
      const alpha = sh.hidden ? Math.max(0.18, Math.min(1, 1 - (dist - 70) / 140)) : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(sh.x, sy);
      ctx.rotate(worldTime * 1.4 + sh.bob);
      ctx.fillStyle = sh.hidden ? "#9ff3ff" : "#4fd9ff";
      ctx.shadowColor = "rgba(79, 217, 255, 0.95)";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(9.5, 0);
      ctx.lineTo(0, 14);
      ctx.lineTo(-9.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e6fbff";
      ctx.beginPath();
      ctx.moveTo(0, -7);
      ctx.lineTo(4, 0);
      ctx.lineTo(0, 7);
      ctx.lineTo(-4, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Clearly visible arched Exit Door (Special Royal Exit Gate on final level)
    const pt = level.portal;
    const doorLocked = gates.some((gt) => !gt.open);
    ctx.save();
    ctx.translate(pt.x, pt.y + 32);

    // Outer glow aura
    const auraRadius = level.specialPortal ? 78 : 60;
    const aura = ctx.createRadialGradient(0, 0, 12, 0, 0, auraRadius);
    if (doorLocked) {
      aura.addColorStop(0, "rgba(192, 132, 252, 0.32)");
      aura.addColorStop(1, "rgba(192, 132, 252, 0)");
    } else {
      aura.addColorStop(0, "rgba(255, 232, 155, 0.5)");
      aura.addColorStop(0.55, "rgba(110, 232, 255, 0.25)");
      aura.addColorStop(1, "rgba(110, 232, 255, 0)");
    }
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // Arched door interior
    ctx.fillStyle = doorLocked ? "rgba(46, 30, 74, 0.88)" : "rgba(38, 120, 168, 0.82)";
    ctx.beginPath();
    ctx.moveTo(-26, 48);
    ctx.lineTo(-26, -6);
    ctx.arc(0, -6, 26, Math.PI, 0, false);
    ctx.lineTo(26, 48);
    ctx.closePath();
    ctx.fill();

    // Ornate golden door frame
    ctx.strokeStyle = doorLocked ? "#c084fc" : level.specialPortal ? "#ffe39e" : "#ffd479";
    ctx.lineWidth = level.specialPortal ? 6 : 5;
    ctx.shadowColor = doorLocked ? "rgba(192, 132, 252, 0.75)" : "rgba(255, 212, 121, 0.85)";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(-26, 48);
    ctx.lineTo(-26, -6);
    ctx.arc(0, -6, 26, Math.PI, 0, false);
    ctx.lineTo(26, 48);
    ctx.closePath();
    ctx.stroke();

    // Spinning chronograph ring inside the door
    ctx.save();
    ctx.rotate(worldTime * (chronoActive ? 0.25 : 1.1));
    ctx.strokeStyle = doorLocked ? "#e0c3fc" : "#a8e6ff";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(0, 4, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Door threshold base
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#eefaff";
    ctx.beginPath();
    ctx.roundRect(-34, 46, 68, 7, 3);
    ctx.fill();

    // Floating EXIT sign above the door
    const bobSign = Math.sin(worldTime * 3.0) * 3;
    ctx.font = "bold 12px Segoe UI, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = level.specialPortal ? "ROYAL EXIT" : "EXIT";
    const pillW = level.specialPortal ? 88 : 54;
    ctx.fillStyle = "rgba(9, 21, 41, 0.85)";
    ctx.strokeStyle = doorLocked ? "#c084fc" : "#ffd479";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-pillW / 2, -62 + bobSign, pillW, 20, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = doorLocked ? "#e0c3fc" : "#ffe39e";
    ctx.fillText(label, 0, -52 + bobSign);

    ctx.restore();

    // Rewind / Time Trail
    if (timeTrail.length > 2) {
      ctx.save();
      ctx.strokeStyle = rewindActive ? "rgba(255, 212, 121, 0.8)" : "rgba(168, 230, 255, 0.16)";
      ctx.lineWidth = rewindActive ? 4 : 2;
      ctx.beginPath();
      for (let i = 0; i < timeTrail.length; i += 2) {
        const t = timeTrail[i];
        const px = t.x + player.w / 2;
        const py = t.y + player.h / 2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Player
    drawPlayer();

    // Particles
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    // Screen-space multi-depth realistic snowfall
    if (snowEnabled) {
      for (const s of snowflakes) {
        ctx.save();
        ctx.globalAlpha = s.alpha;
        if (s.layer === 2) {
          // Soft bokeh glow on foreground flakes
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 2);
          g.addColorStop(0, "rgba(255, 255, 255, 0.95)");
          g.addColorStop(1, "rgba(200, 240, 255, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#eefaff";
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  function drawPlayer() {
    if (invulnTimer > 0 && Math.floor(invulnTimer * 16) % 2 === 0) return;

    const absVx = Math.abs(player.vx);
    const speedRatio = Math.min(1, absVx / MOVE_SPEED);
    const isMoving = player.grounded && absVx > 15;
    const isRunning = player.grounded && absVx > 200;
    const isJumping = !player.grounded && player.vy < 0;
    const isFalling = !player.grounded && player.vy >= 0;

    // Animation parameters
    const cycle = player.animTime;
    const stride = isMoving ? Math.sin(cycle) * (0.45 + speedRatio * 0.55) : 0;
    const bob = isMoving
      ? Math.abs(Math.sin(cycle)) * (isRunning ? -4.2 : -2.4)
      : player.grounded
        ? Math.sin(cycle) * 1.1
        : 0;
    const lean = player.grounded ? (player.facing * speedRatio * 0.16) : (player.facing * 0.08 * (isJumping ? 1 : -0.5));

    const cx = player.x + player.w / 2;
    const footY = player.y + player.h;

    ctx.save();
    // Anchor at feet so squash & stretch feels grounded
    ctx.translate(cx, footY);
    ctx.scale(player.squashX, player.squashY);
    ctx.translate(0, -22 + bob);

    // Subtle ground contact shadow
    if (player.grounded) {
      ctx.save();
      ctx.fillStyle = "rgba(6, 16, 30, 0.34)";
      ctx.beginPath();
      ctx.ellipse(0, 22 - bob, 13, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.rotate(lean);

    // Flowing golden scarf reacting to movement & air
    const scarfLift = isFalling ? -10 : isJumping ? 8 : 0;
    const wave = Math.sin(player.scarfWave) * (4 + speedRatio * 4);
    ctx.fillStyle = "#ffd479";
    ctx.beginPath();
    ctx.moveTo(-player.facing * 4, -7);
    ctx.quadraticCurveTo(
      -player.facing * (18 + speedRatio * 10),
      -5 + wave + scarfLift * 0.5,
      -player.facing * (28 + speedRatio * 14),
      2 + wave + scarfLift
    );
    ctx.lineTo(-player.facing * (23 + speedRatio * 12), 8 + wave + scarfLift);
    ctx.quadraticCurveTo(
      -player.facing * (13 + speedRatio * 6),
      2 + wave * 0.6 + scarfLift * 0.4,
      -player.facing * 4,
      0
    );
    ctx.closePath();
    ctx.fill();

    // Articulated legs & boots
    const drawLeg = (angle, isBack) => {
      ctx.save();
      ctx.translate(0, 8);
      ctx.rotate(angle);
      ctx.fillStyle = isBack ? "#142640" : "#1c3658";
      ctx.beginPath();
      ctx.roundRect(-4, 0, 8, 11, 3);
      ctx.fill();
      // Winter boot
      ctx.fillStyle = isBack ? "#5a3d24" : "#8b5d34";
      ctx.beginPath();
      ctx.roundRect(-5 + player.facing * 1.5, 9, 10, 5, 2.5);
      ctx.fill();
      ctx.restore();
    };

    const backLegAngle = isJumping ? -0.55 : isFalling ? -0.25 : -stride * 0.85;
    const frontLegAngle = isJumping ? 0.65 : isFalling ? 0.35 : stride * 0.85;
    drawLeg(backLegAngle, true);
    drawLeg(frontLegAngle, false);

    // Back arm
    const drawArm = (angle, isBack) => {
      ctx.save();
      ctx.translate(0, -4);
      ctx.rotate(angle);
      ctx.fillStyle = isBack ? "#18304f" : "#274a75";
      ctx.beginPath();
      ctx.roundRect(-3.5, 0, 7, 13, 3.5);
      ctx.fill();
      // Glove
      ctx.fillStyle = "#d99e46";
      ctx.beginPath();
      ctx.arc(0, 12.5, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const armBackAngle = isJumping ? -0.9 : isFalling ? -1.4 : stride * 0.75;
    const armFrontAngle = isJumping ? 0.85 : isFalling ? 1.35 : -stride * 0.75;
    drawArm(armBackAngle, true);

    // Brass Chronograph pack on back
    ctx.fillStyle = "#b9802c";
    ctx.beginPath();
    ctx.roundRect(player.facing > 0 ? -15 : 7, -6, 8, 14, 3);
    ctx.fill();
    ctx.fillStyle = "#ffe39e";
    ctx.beginPath();
    ctx.arc(player.facing > 0 ? -11 : 11, 1, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Fur-trimmed winter parka torso
    ctx.fillStyle = "#203b60";
    ctx.beginPath();
    ctx.roundRect(-11, -8, 22, 20, 7);
    ctx.fill();

    // Brass belt trim
    ctx.fillStyle = "#ffd479";
    ctx.fillRect(-10, 5, 20, 3);

    // White fur collar
    ctx.fillStyle = "#eefaff";
    ctx.beginPath();
    ctx.roundRect(-11, -10, 22, 5, 3);
    ctx.fill();

    // Hood / Head
    ctx.fillStyle = "#dff6ff";
    ctx.beginPath();
    ctx.arc(0, -15, 10, 0, Math.PI * 2);
    ctx.fill();

    // Dark face opening + glowing visor eyes
    ctx.fillStyle = "#102138";
    ctx.beginPath();
    ctx.roundRect(player.facing > 0 ? -1 : -8, -19, 9, 8, 3);
    ctx.fill();

    ctx.fillStyle = "#ffd479";
    ctx.fillRect(player.facing > 0 ? 1 : -7, -17, 6, 3.5);

    // Front arm
    drawArm(armFrontAngle, false);

    ctx.restore();
  }

  function drawChronoOverlay() {
    if (!chronoActive && !rewindActive) return;
    ctx.save();
    const grad = ctx.createRadialGradient(
      cam.w / 2, cam.h / 2, Math.min(cam.w, cam.h) * 0.25,
      cam.w / 2, cam.h / 2, Math.max(cam.w, cam.h) * 0.72
    );
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, rewindActive ? "rgba(255, 200, 90, 0.26)" : "rgba(80, 210, 255, 0.24)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cam.w, cam.h);

    // Subtle clockwork ring in center
    ctx.translate(cam.w / 2, cam.h / 2);
    ctx.rotate(worldTime * (rewindActive ? -1.4 : 0.25));
    ctx.strokeStyle = rewindActive ? "rgba(255, 212, 121, 0.22)" : "rgba(168, 230, 255, 0.16)";
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 16]);
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(cam.w, cam.h) * 0.36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function render() {
    drawBackground();
    if (level) drawWorld();
    if (level && level.darkness) {
      // Mysterious cave darkness with warm lantern glow around player
      const px = player.x + player.w / 2 - cam.x;
      const py = player.y + player.h / 2 - cam.y;
      ctx.save();
      const dark = ctx.createRadialGradient(px, py, 75, px, py, 340);
      dark.addColorStop(0, "rgba(3, 8, 20, 0)");
      dark.addColorStop(0.6, `rgba(3, 8, 20, ${(level.darkness * 0.55).toFixed(2)})`);
      dark.addColorStop(1, `rgba(3, 8, 20, ${level.darkness})`);
      ctx.fillStyle = dark;
      ctx.fillRect(0, 0, cam.w, cam.h);
      ctx.restore();
    }
    drawChronoOverlay();
  }

  // Input listeners
  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(code)) {
      e.preventDefault();
    }
    sound.unlock();

    if (code === "ArrowLeft" || code === "KeyA") keys.left = true;
    if (code === "ArrowRight" || code === "KeyD") keys.right = true;
    if (code === "Space" || code === "ArrowUp" || code === "KeyW") {
      if (!keys.jump) player.jumpBuffer = JUMP_BUFFER;
      keys.jump = true;
    }
    if (code === "ShiftLeft" || code === "ShiftRight" || code === "KeyE") keys.chrono = true;
    if (code === "KeyQ") keys.rewind = true;
    if (code === "KeyR" && mode === "playing") loadLevel(levelIndex, false);
    if (code === "KeyP" && (mode === "playing" || mode === "paused")) togglePause();
    if (code === "Escape" && (mode === "playing" || mode === "paused")) showMainMenu();
  });

  window.addEventListener("keyup", (e) => {
    const code = e.code;
    if (code === "ArrowLeft" || code === "KeyA") keys.left = false;
    if (code === "ArrowRight" || code === "KeyD") keys.right = false;
    if (code === "Space" || code === "ArrowUp" || code === "KeyW") {
      keys.jump = false;
      // Variable jump height for smoother short hops
      if (player.vy < -220) {
        player.vy *= 0.55;
      }
    }
    if (code === "ShiftLeft" || code === "ShiftRight" || code === "KeyE") keys.chrono = false;
    if (code === "KeyQ") keys.rewind = false;
  });

  // Prevent stuck movement keys if the window loses focus
  window.addEventListener("blur", () => {
    keys.left = false;
    keys.right = false;
    keys.jump = false;
    keys.chrono = false;
    keys.rewind = false;
  });

  btnPlay.addEventListener("click", startGame);
  btnInstructions.addEventListener("click", () => {
    titleOverlay.classList.add("hidden");
    instructionsOverlay.classList.remove("hidden");
  });
  btnInstructionsBack.addEventListener("click", showMainMenu);

  btnSettings.addEventListener("click", () => {
    titleOverlay.classList.add("hidden");
    settingsOverlay.classList.remove("hidden");
  });
  btnSettingsBack.addEventListener("click", showMainMenu);

  toggleSound.addEventListener("click", () => {
    sound.unlock();
    const muted = sound.toggleMute();
    toggleSound.textContent = muted ? "OFF" : "ON";
    toggleSound.classList.toggle("active", !muted);
    btnMute.textContent = muted ? "🔇" : "🔊";
  });

  toggleSnow.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    toggleSnow.textContent = snowEnabled ? "ON" : "OFF";
    toggleSnow.classList.toggle("active", snowEnabled);
  });

  selectRealm.addEventListener("change", () => {
    const chosen = parseInt(selectRealm.value, 10) || 0;
    if (chosen <= unlockedLevel) {
      startingRealm = chosen;
    } else {
      selectRealm.value = String(startingRealm);
    }
  });

  btnExit.addEventListener("click", () => {
    titleOverlay.classList.add("hidden");
    exitOverlay.classList.remove("hidden");
  });
  btnReturnMenu.addEventListener("click", showMainMenu);

  btnMute.addEventListener("click", () => {
    const muted = sound.toggleMute();
    btnMute.textContent = muted ? "🔇" : "🔊";
    toggleSound.textContent = muted ? "OFF" : "ON";
    toggleSound.classList.toggle("active", !muted);
  });
  btnPause.addEventListener("click", togglePause);
  btnResume.addEventListener("click", togglePause);
  btnPauseRestart.addEventListener("click", () => {
    pauseOverlay.classList.add("hidden");
    if (btnPause) btnPause.textContent = "⏸";
    loadLevel(levelIndex, false);
    mode = "playing";
  });
  btnPauseMenu.addEventListener("click", showMainMenu);
  btnRestart.addEventListener("click", () => {
    if (mode === "playing") loadLevel(levelIndex, false);
  });
  btnStateAction.addEventListener("click", () => {
    stateOverlay.classList.add("hidden");
    if (mode === "levelComplete") {
      loadLevel(levelIndex + 1, true);
    } else if (mode === "victory") {
      loadLevel(0, false);
    } else {
      loadLevel(levelIndex, false);
    }
    mode = "playing";
  });

  // Main loop
  refreshRealmSelect();
  initSnow();
  loadLevel(0, false);
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
