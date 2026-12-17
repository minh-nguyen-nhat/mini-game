(function () {
const { WORLD, STAGES, sound } = window.MarioDuel;

// Deterministic PRNG so both players face the exact same fair obstacle sequence
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class RunnerInstance {
  constructor(playerIndex, charDef, seed, onSendAttack = null, options = {}) {
    this.playerIndex = playerIndex; // 1 or 2
    this.charDef = charDef;
    this.rand = mulberry32(seed);
    this.onSendAttack = onSendAttack;

    this.mode = options.mode || 'survival'; // 'survival' | 'time60' | 'race500'
    this.solo = !!options.solo;
    this.worldWidth = options.worldWidth || (this.solo ? WORLD.SOLO_WIDTH : WORLD.WIDTH);
    this.maxPlayerX = this.worldWidth - 95;
    this.raceGoalM = WORLD.RACE_GOAL_M;

    this.alive = true;
    this.koReason = '';
    this.elapsed = 0;
    this.koTime = null;
    this.finishedRace = false;
    this.finishTime = null;
    this.animTime = 0;
    this.scrollOffset = 0;
    this.distance = 0;
    this.lastMilestone100 = 0;
    this.milestoneFlashTimer = 0;

    this.stage = 1;
    this.speed = WORLD.BASE_SCROLL_SPEED;
    this.speedMult = 1.0;
    this.stumbleTimer = 0;
    this.boostTimer = 0;

    // Day / Night cycle activates in Stage 4 (52s+)
    this.isNight = false;
    this.nightFactor = 0;

    // 3 full hearts = 6 half-hearts
    this.halfHearts = WORLD.START_HALF_HEARTS;
    this.coins = 0;
    this.coinMeter = 0;
    this.shieldGrantedThisCycle = false;
    this.attacksSent = 0;

    this.player = {
      x: WORLD.START_PLAYER_X,
      y: WORLD.GROUND_Y - 64,
      w: 42,
      h: 64,
      standW: 42,
      standH: 64,
      crouchW: 48,
      crouchH: 32,
      vx: 0,
      vy: 0,
      onGround: true,
      jumpsLeft: WORLD.MAX_JUMPS,
      doubleJumpSpin: 0,
      crouching: false,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      invincibleTimer: 0,
      starTimer: 0,
      healGlowTimer: 0,
      hasMushroomShield: false,
      wasJumpHeld: false,
      wasCrouchHeld: false,
      wasOnGround: true,
      fallingInPit: false,
      // Smooth animation state (squash & stretch, stride cadence, body lean, slide momentum)
      scaleX: 1,
      scaleY: 1,
      tilt: 0,
      stridePhase: 0,
      crouchBlend: 0,
      slideBoostTimer: 0,
      slideMarkTimer: 0,
    };

    this.obstacles = [];
    this.pits = [];
    this.items = [];
    this.qblocks = [];
    this.particles = [];
    this.slideMarks = []; // Ground skid marks left while sliding forward!
    this.rings = []; // Double-jump air rings
    this.popups = [];
    this.weather = this._initWeather();

    this.nextSpawnDist = 340; // Calm, spacious start so players settle in
    this.nextSkyDist = 620; // Distance until the next high sky food row (double-jump reward)
    this.patternCount = 0;
    this.shakeTime = 0;
    this.damageFlash = 0;
    this.attackWarningTimer = 0;
  }

  setWorldWidth(w) {
    if (!w || w === this.worldWidth) return;
    this.worldWidth = w;
    this.maxPlayerX = w - 95;
    if (this.player.x > this.maxPlayerX) {
      this.player.x = this.maxPlayerX;
    }
  }

  getTimeAttackScore() {
    return this.coins * 10 + this.distance;
  }

  getFinishLineX() {
    if (this.mode !== 'race500') return null;
    const goalPx = this.raceGoalM * WORLD.PIXELS_PER_METER;
    return this.player.x + this.player.w / 2 + (goalPx - this.scrollOffset);
  }

  _initWeather() {
    const arr = [];
    for (let i = 0; i < 26; i++) {
      arr.push({
        x: Math.random() * this.worldWidth,
        y: -260 + Math.random() * (WORLD.GROUND_Y + 260),
        size: 3 + Math.random() * 4,
        vx: -25 - Math.random() * 45,
        vy: 18 + Math.random() * 34,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 3,
        alpha: 0.35 + Math.random() * 0.45,
      });
    }
    return arr;
  }

  receiveAttack() {
    if (!this.alive || this.finishedRace) return;
    this.attackWarningTimer = 1.4;
    this.shakeTime = Math.max(this.shakeTime, 0.16);
    sound.playAttack();
    this._addPopup(this.worldWidth / 2, 126, '🚀 TÊN LỬA!', '#ff4d6d', 17);

    const lowShot = Math.random() < 0.45;
    this.obstacles.push({
      type: 'bullet',
      isPvpAttack: true,
      damageHalf: 2, // 1 full heart
      x: this.worldWidth + 150,
      y: lowShot ? WORLD.GROUND_Y - 40 : WORLD.GROUND_Y - 76,
      w: 68,
      h: 34,
      extraSpeed: 175 + this.speedMult * 40,
    });
  }

  update(dt, input) {
    this.animTime += dt;
    this._updateWeather(dt);
    this._updateParticles(dt);
    this._updateRings(dt);
    this._updatePopups(dt);

    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
    if (this.damageFlash > 0) this.damageFlash = Math.max(0, this.damageFlash - dt * 3.0);
    if (this.milestoneFlashTimer > 0) this.milestoneFlashTimer = Math.max(0, this.milestoneFlashTimer - dt);
    if (this.attackWarningTimer > 0) this.attackWarningTimer = Math.max(0, this.attackWarningTimer - dt);
    if (this.stumbleTimer > 0) this.stumbleTimer = Math.max(0, this.stumbleTimer - dt);
    if (this.boostTimer > 0) this.boostTimer = Math.max(0, this.boostTimer - dt);

    if (!this.alive || this.finishedRace) return;

    this.elapsed += dt;
    let baseSpeed = Math.min(
      WORLD.MAX_SCROLL_SPEED,
      WORLD.BASE_SCROLL_SPEED + this.elapsed * WORLD.SPEED_RAMP_PER_SEC
    );
    if (this.mode === 'race500' || this.mode === 'time60') {
      if (this.stumbleTimer > 0) {
        baseSpeed *= 0.68;
      } else if (this.player.starTimer > 0) {
        baseSpeed *= 1.18;
      } else if (this.boostTimer > 0) {
        baseSpeed *= 1.12;
      }
    }
    this.speed = baseSpeed;
    this.speedMult = this.speed / WORLD.BASE_SCROLL_SPEED;

    // Progressive Stage Transition (Stage 1 -> 2 -> 3 -> 4)
    let newStage = 1;
    for (const st of STAGES) {
      if (this.elapsed >= st.minSec) newStage = st.id;
    }
    if (newStage > this.stage) {
      this.stage = newStage;
      const stDef = STAGES[newStage - 1];
      sound.playSpeedUp();
      this._addPopup(this.worldWidth / 2, 138, stDef.banner, '#ffd166', 18);
    }

    // Day <-> Night Cycle activates only in Stage 4!
    if (this.stage >= 4) {
      const stage4Elapsed = this.elapsed - STAGES[3].minSec;
      const cycleIdx = Math.floor(stage4Elapsed / WORLD.NIGHT_CYCLE_SEC);
      const shouldBeNight = cycleIdx % 2 === 0; // Starts Night when entering Stage 4!
      if (shouldBeNight !== this.isNight) {
        this.isNight = shouldBeNight;
        sound.playNightShift(this.isNight);
      }
    } else {
      this.isNight = false;
    }
    const targetNight = this.isNight ? 1 : 0;
    this.nightFactor += (targetNight - this.nightFactor) * Math.min(1, dt * 2.0);

    const dx = this.speed * dt;
    this.scrollOffset += dx;
    this.distance = Math.floor(this.scrollOffset / WORLD.PIXELS_PER_METER);
    this._updateSlideMarks(dt, dx);

    // Race 500m Goal check!
    if (this.mode === 'race500' && this.distance >= this.raceGoalM) {
      this.distance = this.raceGoalM;
      this.finishedRace = true;
      this.finishTime = this.elapsed;
      sound.playVictory();
      this._spawnBurst(this.player.x + this.player.w / 2, this.player.y, '#ffe066', 24);
      this._addPopup(this.worldWidth / 2, 140, '👑 VỀ ĐÍCH!', '#ffe066', 22);
      return;
    }

    // Classic Chrome Dino 100m milestone beep + HUD flash
    const current100 = Math.floor(this.distance / 100);
    if (current100 > this.lastMilestone100) {
      this.lastMilestone100 = current100;
      this.milestoneFlashTimer = 1.2;
      sound.playMilestone();
    }

    this._updateWorldEntities(dt, dx);
    this._updatePlayer(dt, input);
    this._updateSpawning(dx);
    this._checkCollisions();
  }

  _isOverPit(footCenterX) {
    for (const pit of this.pits) {
      if (footCenterX > pit.x + 11 && footCenterX < pit.x + pit.w - 11) {
        return true;
      }
    }
    return false;
  }

  _updatePlayer(dt, input) {
    const p = this.player;
    const prevTop = p.y;
    const prevBottom = p.y + p.h;

    if (p.invincibleTimer > 0) p.invincibleTimer = Math.max(0, p.invincibleTimer - dt);
    if (p.healGlowTimer > 0) p.healGlowTimer = Math.max(0, p.healGlowTimer - dt);
    if (p.doubleJumpSpin > 0) p.doubleJumpSpin = Math.max(0, p.doubleJumpSpin - dt * 2.9);

    // Smoothly spring squash/stretch & crouch blend back toward rest
    const springK = Math.min(1, dt * 15);
    p.scaleX += (1 - p.scaleX) * springK;
    p.scaleY += (1 - p.scaleY) * springK;
    const targetCrouch = p.crouching ? 1 : 0;
    p.crouchBlend += (targetCrouch - p.crouchBlend) * Math.min(1, dt * 18);

    // Cadence synced to ground speed so feet glide smoothly without skating
    const cadenceSpeed = Math.max(180, this.speed + p.vx * 0.45);
    p.stridePhase += dt * (cadenceSpeed / 22.5);
    if (p.starTimer > 0) {
      p.starTimer = Math.max(0, p.starTimer - dt);
      if (Math.random() < 0.5) {
        this._spawnParticle(
          p.x + p.w * Math.random(),
          p.y + p.h * Math.random(),
          -100 - Math.random() * 50,
          (Math.random() - 0.5) * 60,
          `hsl(${Math.random() * 360}, 100%, 65%)`,
          4,
          0.32
        );
      }
    }

    // Horizontal movement (A/D or Left/Right) + subtle forward slide momentum!
    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    let slidePushVx = 0;
    if (p.slideBoostTimer > 0) {
      p.slideBoostTimer = Math.max(0, p.slideBoostTimer - dt);
      if (p.crouching && p.onGround) {
        slidePushVx = 145 * (p.slideBoostTimer / 0.22);
      }
    }
    p.vx = moveDir * WORLD.MOVE_SPEED + slidePushVx;
    const prevX = p.x;
    p.x += p.vx * dt;
    // Voluntary walking stops at MIN_PLAYER_X, but solid pipes CAN push player past it off-screen!
    if (p.x < WORLD.MIN_PLAYER_X && prevX >= WORLD.MIN_PLAYER_X) {
      p.x = WORLD.MIN_PLAYER_X;
    }
    if (p.x > this.maxPlayerX) p.x = this.maxPlayerX;

    // Forward Slide & Fast-fall (S or Down)
    const wantsCrouch = !!input.down;
    if (wantsCrouch && !p.crouching) {
      const bottom = p.y + p.h;
      p.crouching = true;
      p.w = p.crouchW;
      p.h = p.crouchH;
      p.y = bottom - p.h;
      p.scaleX = 1.08;
      p.scaleY = 0.94;
      if (p.onGround && !p.wasCrouchHeld) {
        p.slideBoostTimer = 0.22;
        p.slideMarkTimer = 0;
        sound.playCrouch();
        // Initial skid kickoff dust burst behind heels!
        const dustColor = this.charDef.id === 'dong' ? '#e8f7ff' : '#fff8e7';
        for (let i = 0; i < 6; i++) {
          this._spawnParticle(
            p.x + p.w * 0.65 + (Math.random() - 0.5) * 10,
            p.y + p.h - 2,
            -110 - Math.random() * 120,
            -35 - Math.random() * 75,
            i % 2 === 0 ? dustColor : this.charDef.grassTop,
            3.2 + Math.random() * 2.4,
            0.34 + Math.random() * 0.14
          );
        }
      }
    } else if (!wantsCrouch && p.crouching && !this._hasBeamCeilingAbove(p)) {
      const bottom = p.y + p.h;
      p.crouching = false;
      p.slideBoostTimer = 0;
      p.w = p.standW;
      p.h = p.standH;
      p.y = bottom - p.h;
      p.scaleX = 0.92;
      p.scaleY = 1.1;
    }
    p.wasCrouchHeld = wantsCrouch;

    // Jump + Combo Double Jump!
    const trappedUnderBeam = p.crouching && this._hasBeamCeilingAbove(p);
    const jumpPressedNow = !trappedUnderBeam && ((input.up && !p.wasJumpHeld) || !!input.jumpPressed);
    if (jumpPressedNow) {
      p.jumpBufferTimer = WORLD.JUMP_BUFFER_TIME;
    } else if (p.jumpBufferTimer > 0) {
      p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
    }

    if (p.onGround) {
      p.coyoteTimer = WORLD.COYOTE_TIME;
      p.jumpsLeft = WORLD.MAX_JUMPS;
    } else if (p.coyoteTimer > 0) {
      p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
    }

    // 1st Jump (from ground / pipe top / coyote time)
    if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0 && !p.fallingInPit) {
      this._standUpIfCrouching();
      p.vy = WORLD.JUMP_VELOCITY;
      p.onGround = false;
      p.coyoteTimer = 0;
      p.jumpBufferTimer = 0;
      p.jumpsLeft = WORLD.MAX_JUMPS - 1;
      p.scaleX = 0.82;
      p.scaleY = 1.24;
      sound.playJump();
      this._spawnBurst(p.x + p.w / 2, p.y + p.h, '#ffffff', 6);
    } else if (jumpPressedNow && !p.onGround && p.jumpsLeft > 0 && !p.fallingInPit) {
      // 2nd Jump (Combo Double Jump in mid-air!)
      this._standUpIfCrouching();
      p.vy = WORLD.DOUBLE_JUMP_VELOCITY;
      p.jumpsLeft--;
      p.jumpBufferTimer = 0;
      p.doubleJumpSpin = 1.0;
      p.scaleX = 0.85;
      p.scaleY = 1.2;
      sound.playDoubleJump();
      this.rings.push({ x: p.x + p.w / 2, y: p.y + p.h, r: 8, maxR: 32, life: 0.28, maxLife: 0.28 });
      this._spawnBurst(p.x + p.w / 2, p.y + p.h, '#a5f3fc', 8);
    }

    // Variable jump height on release
    // Only the 1st jump via keyboard hold is cuttable by early release;
    // double jumps and tap/click gesture jumps always reach full clean height.
    if (!input.up && !input.noJumpCut && p.wasJumpHeld && p.vy < -220 && p.jumpsLeft >= WORLD.MAX_JUMPS - 1) {
      p.vy *= WORLD.JUMP_CUT_MULTIPLIER;
    }
    p.wasJumpHeld = !!input.up;

    // Gravity (with fast-fall when holding Down in mid-air)
    const grav = (!p.onGround && wantsCrouch) ? WORLD.FAST_FALL_GRAVITY : WORLD.GRAVITY;
    p.vy += grav * dt;
    p.y += p.vy * dt;

    let landed = false;

    // Solid Static Blocks (Green Pipes, Piranha Pipes & Hanging Brick Beams)!
    // Pipes & Beams can be jumped onto and run across; Beams can also be slid underneath.
    // Failing to jump or slide blocks & pushes the player backward (KO if pushed off-screen)!
    for (const obs of this.obstacles) {
      if (obs.defeated || (obs.type !== 'pipe' && obs.type !== 'piranha' && obs.type !== 'beam')) continue;
      const horizOverlap = p.x + p.w - 6 > obs.x && p.x + 6 < obs.x + obs.w;

      // 1. Landing on top of a normal green pipe or solid brick beam
      if ((obs.type === 'pipe' || obs.type === 'beam') && horizOverlap && p.vy >= 0 && prevBottom <= obs.y + 20 && p.y + p.h >= obs.y) {
        p.y = obs.y - p.h;
        p.vy = 0;
        p.onGround = true;
        p.jumpsLeft = WORLD.MAX_JUMPS;
        landed = true;
        continue;
      }

      // 2. Bonking head against the underside of a solid hanging brick beam
      if (obs.type === 'beam' && horizOverlap && p.vy < 0 && prevTop >= obs.y + obs.h - 16 && p.y < obs.y + obs.h) {
        p.y = obs.y + obs.h;
        p.vy = 45;
        this._spawnBurst(p.x + p.w / 2, obs.y + obs.h, '#d97736', 4);
        continue;
      }

      // 3. Solid front-wall block: pushes player backward with the scrolling obstacle!
      if (
        p.y + p.h > obs.y + 10 &&
        p.y < obs.y + obs.h - 4 &&
        p.x + p.w > obs.x &&
        p.x < obs.x + obs.w * 0.65
      ) {
        if (p.starTimer > 0) {
          obs.defeated = true;
          sound.playStomp();
          this._spawnBurst(obs.x + obs.w / 2, obs.y + obs.h / 2, '#ffe066', 14);
          continue;
        }
        p.x = obs.x - p.w;
        // Pushed completely off the left edge of the screen -> eliminated!
        if (p.x + p.w <= 6) {
          if (this.mode === 'time60') {
            const lost = Math.min(4, this.coins);
            this.coins -= lost;
            this.stumbleTimer = 1.0;
            p.x = WORLD.START_PLAYER_X;
            p.y = WORLD.GROUND_Y - p.h - 90;
            p.vy = -260;
            p.invincibleTimer = WORLD.INVINCIBLE_AFTER_HIT;
            sound.playHit();
            this._addPopup(p.x + p.w / 2, p.y - 12, lost > 0 ? `-${lost} ${this.charDef.food.icon}` : 'CHẬM!', '#ff6b7b', 16);
          } else {
            const koLabel = obs.type === 'beam' ? 'Bị kẹt tường gạch!' : 'Bị kẹt ống cống!';
            const koColor = obs.type === 'beam' ? '#c96024' : '#43b047';
            this._instantKO(koLabel, koColor);
          }
          return;
        }
      }
    }

    // Ground & Lava Pit check (if not standing on a pipe)
    if (!landed) {
      const footCenterX = p.x + p.w / 2;
      const overPit = this._isOverPit(footCenterX);

      if (!overPit && !p.fallingInPit && p.y + p.h >= WORLD.GROUND_Y) {
        p.y = WORLD.GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
        p.jumpsLeft = WORLD.MAX_JUMPS;
      } else {
        p.onGround = false;
        if (overPit && p.y + p.h > WORLD.GROUND_Y + 6) {
          p.fallingInPit = true;
        }
        if (p.y + p.h >= WORLD.GROUND_Y + 24) {
          p.fallingInPit = false;
          p.y = WORLD.GROUND_Y - p.h - 4;
          p.vy = WORLD.JUMP_VELOCITY * 0.96;
          p.jumpsLeft = 1;
          this._damageFromLava();
          return;
        }
      }
    }

    // Landing squash & subtle dust puff when touching down
    if (p.onGround && !p.wasOnGround) {
      p.scaleX = 1.22;
      p.scaleY = 0.8;
      this._spawnBurst(p.x + p.w / 2, p.y + p.h, '#ffffff', 4);
    }
    p.wasOnGround = p.onGround;

    // Smooth forward lean while running, gentle pitch while jumping/falling
    const targetTilt = p.onGround
      ? (p.crouching ? 0.08 : 0.04 + (p.vx / WORLD.MOVE_SPEED) * 0.08 + Math.min(0.06, (this.speedMult - 1) * 0.04))
      : Math.max(-0.18, Math.min(0.2, p.vy * 0.00024));
    p.tilt += (targetTilt - p.tilt) * Math.min(1, dt * 14);

    // Continuous skid marks & heel spray while sliding on ground!
    if (p.onGround && p.crouching) {
      p.slideMarkTimer = (p.slideMarkTimer || 0) - dt;
      if (p.slideMarkTimer <= 0) {
        p.slideMarkTimer = 0.026;
        const onMainGround = Math.abs((p.y + p.h) - WORLD.GROUND_Y) < 4;
        if (onMainGround) {
          this.slideMarks.push({
            x: p.x + p.w - 14,
            y: WORLD.GROUND_Y + 2,
            w: 22 + this.speedMult * 8,
            life: 0.62,
            maxLife: 0.62,
          });
        }
      }
      // Kicked-up dust puffs & occasional friction sparks from sliding heels!
      if (Math.random() < 0.72) {
        const isWinter = this.charDef.id === 'dong';
        const col = Math.random() < 0.22
          ? '#ffe066'
          : (Math.random() < 0.55 ? (isWinter ? '#ffffff' : 'rgba(255, 248, 232, 0.92)') : this.charDef.grassTop);
        this._spawnParticle(
          p.x + p.w - 4 + (Math.random() - 0.5) * 8,
          p.y + p.h - 2,
          -this.speed * 0.48 - Math.random() * 75,
          -28 - Math.random() * 58,
          col,
          2.6 + Math.random() * 2.5,
          0.26 + Math.random() * 0.14
        );
      }
    } else if (p.onGround && Math.random() < 0.24) {
      // Normal running trail particles
      this._spawnParticle(
        p.x + 6,
        p.y + p.h - 2,
        -70 - Math.random() * 40,
        -14 - Math.random() * 20,
        this.isNight ? '#ff9e00' : this.charDef.particleColor,
        2.5,
        0.28
      );
    }
  }

  _hasBeamCeilingAbove(p) {
    const standTop = (p.y + p.h) - p.standH;
    for (const obs of this.obstacles) {
      if (obs.defeated || obs.type !== 'beam') continue;
      const horizOverlap = p.x + p.w - 6 > obs.x && p.x + 6 < obs.x + obs.w;
      if (horizOverlap && obs.y + obs.h > standTop && obs.y < p.y + p.h) {
        return true;
      }
    }
    return false;
  }

  _standUpIfCrouching() {
    const p = this.player;
    if (p.crouching) {
      const bottom = p.y + p.h;
      p.crouching = false;
      p.w = p.standW;
      p.h = p.standH;
      p.y = bottom - p.h;
    }
  }

  _updateSpawning(dx) {
    // Clear final runway approach before 500m Princess Castle
    if (this.mode === 'race500' && this.distance >= this.raceGoalM - 24) {
      return;
    }
    this.nextSkyDist -= dx;
    if (this.nextSkyDist <= 0) {
      this._spawnSkyRow();
    }

    this.nextSpawnDist -= dx;
    if (this.nextSpawnDist > 0) return;

    this.patternCount++;
    const spawnX = this.worldWidth + 60;
    const st = this.stage;

    // Gradual progression (9 distinct, well-paced obstacles — zero redundant duplicates!):
    // Stage 1 (0-15s): Solid Pipe (jump), Solid Beam (slide under or run on top), ? Block, Bee (stomp).
    // Stage 2 (15-30s): + Goomba (ground stomp), Piranha Pipe (double-jump!), 2-Step Pipe Stairs.
    // Stage 3 (30-46s): + Walking Bomb (-1 heart, no stomp), Bee Pair (aerial double-stomp), Warning Fireball (dodge Left/Right), Pipe + Bee.
    // Stage 4 (46s+): + Bullet Rocket, Bouncy Bomb, Lava Pit, Bomb + Beam Combo & Night Cycle!
    let pick;
    if (this.patternCount === 1) {
      pick = 'pipe_platform';
    } else if (this.patternCount === 2) {
      pick = 'beam_duck';
    } else if (this.patternCount === 3) {
      pick = 'bee_stomp';
    } else {
      const pool = ['pipe_platform', 'beam_duck', 'qblock_clear', 'bee_stomp'];

      if (st >= 2) {
        pool.push('goomba_stomp', 'piranha_pipe', 'piranha_pipe', 'pipe_stairs');
      }
      if (st >= 3) {
        pool.push('bomb_walk', 'bee_pair', 'fireball_drop', 'pipe_and_bee');
      }
      if (st >= 4) {
        pool.push('bullet_rocket', 'bullet_rocket', 'bomb_bounce', 'fireball_drop', 'lava_pit', 'jump_duck_combo');
      }
      pick = pool[Math.floor(this.rand() * pool.length)];
    }

    // Periodic bonus Heart or rare Star
    const shouldDropBonus = this.patternCount % 9 === 0;
    const bonusIsStar = this.patternCount % 27 === 0;

    let extraPatternWidth = 0;

    switch (pick) {
      // ===== STAGE 1: PIPE (JUMP), SOLID BEAM (SLIDE / RUN ON TOP), ? BLOCK, BEE =====
      case 'pipe_platform': {
        // Solid green pipe! Must jump onto/over or get pushed off screen!
        const pipeH = 56 + Math.floor(this.rand() * 22);
        const pipeW = 60 + Math.floor(this.rand() * 20);
        this.obstacles.push({
          type: 'pipe',
          x: spawnX,
          y: WORLD.GROUND_Y - pipeH,
          w: pipeW,
          h: pipeH,
          harmlessPlatform: true,
        });
        extraPatternWidth = pipeW;
        this._spawnCoinArc(spawnX + pipeW / 2, WORLD.GROUND_Y - pipeH - 68, 3, 42, 16);
        break;
      }

      case 'beam_duck': {
        // Solid hanging brick beam! Slide underneath for floor coins OR jump up to run on top for bonus rewards!
        const beamW = 128 + Math.floor(this.rand() * 44);
        const beamY = WORLD.GROUND_Y - 72;
        this.obstacles.push({
          type: 'beam',
          x: spawnX,
          y: beamY,
          w: beamW,
          h: 30,
          harmlessPlatform: true,
        });
        extraPatternWidth = beamW;
        // 3 cleanly spaced coins along the slide path underneath
        for (let i = 0; i < 3; i++) {
          this._pushItemSafe({
            type: 'coin',
            x: spawnX + 24 + i * 44,
            y: WORLD.GROUND_Y - 18,
            r: 13,
            phase: i * 0.5,
          }, 38);
        }
        // Risk-reward upper route on top of the brick!
        if (st >= 2 && this.rand() < 0.5) {
          this.qblocks.push({
            x: spawnX + Math.round(beamW / 2) - 22,
            y: beamY - 92,
            size: 44,
            used: false,
            bumpOffset: 0,
            bumpVel: 0,
            reward: this.rand() < 0.55 ? 'heart' : 'coins',
          });
        } else {
          this._spawnCoinArc(spawnX + beamW / 2, beamY - 56, 2, 46, 0);
        }
        break;
      }

      case 'qblock_clear': {
        // Dedicated ? Reward Block over clear flat ground
        this.qblocks.push({
          x: spawnX + 40,
          y: WORLD.GROUND_Y - 144,
          size: 44,
          used: false,
          bumpOffset: 0,
          bumpVel: 0,
          reward: this.rand() < 0.48 ? 'heart' : 'coins',
        });
        this._pushItemSafe({ type: 'coin', x: spawnX - 18, y: WORLD.GROUND_Y - 56, r: 13, phase: 0 }, 40);
        this._pushItemSafe({ type: 'coin', x: spawnX + 142, y: WORLD.GROUND_Y - 56, r: 13, phase: 0.7 }, 40);
        extraPatternWidth = 116;
        break;
      }

      case 'bee_stomp': {
        // Moving flying enemy: Bee hovering at jump-stomp height! (Stomping awards +3 food!)
        const beeY = WORLD.GROUND_Y - (this.rand() < 0.5 ? 66 : 94);
        this.obstacles.push({
          type: 'bee',
          x: spawnX + 10,
          y: beeY,
          baseY: beeY,
          w: 46,
          h: 36,
          extraSpeed: 46,
          phase: this.rand() * 6,
          stompable: true,
          damageHalf: 1,
        });
        break;
      }

      // ===== STAGE 2: GOOMBA (NẤM), PIRANHA PIPE (DOUBLE JUMP) & 2-STEP PIPE STAIRS =====
      case 'goomba_stomp': {
        // Ground enemy: jump to stomp (+3 food) or leap over cleanly
        this.obstacles.push({
          type: 'goomba',
          x: spawnX,
          y: WORLD.GROUND_Y - 42,
          w: 44,
          h: 42,
          extraSpeed: 34,
          stompable: true,
          damageHalf: 1,
        });
        break;
      }

      case 'piranha_pipe': {
        // Tall Pipe with biting Piranha Plant on top -> requires DOUBLE JUMP (×2)!
        const pipeH = 74;
        this.obstacles.push({
          type: 'piranha',
          x: spawnX,
          y: WORLD.GROUND_Y - pipeH,
          w: 54,
          h: pipeH,
          topDangerExtra: 36,
          damageHalf: 1,
        });
        extraPatternWidth = 54;
        this._spawnCoinArc(spawnX + 27, WORLD.GROUND_Y - 202, 3, 44, 18);
        break;
      }

      case 'pipe_stairs': {
        // 2-step ascending solid green pipes! Jump onto step 1, then leap onto step 2!
        const p1H = 52;
        const p1W = 62;
        const gap = 58;
        const p2H = 86;
        const p2W = 64;
        this.obstacles.push({
          type: 'pipe',
          x: spawnX,
          y: WORLD.GROUND_Y - p1H,
          w: p1W,
          h: p1H,
          harmlessPlatform: true,
        });
        this.obstacles.push({
          type: 'pipe',
          x: spawnX + p1W + gap,
          y: WORLD.GROUND_Y - p2H,
          w: p2W,
          h: p2H,
          harmlessPlatform: true,
        });
        extraPatternWidth = p1W + gap + p2W;
        // Ascending guiding coins from pipe 1 -> pipe 2
        this._pushItemSafe({ type: 'coin', x: spawnX + p1W / 2, y: WORLD.GROUND_Y - p1H - 42, r: 13, phase: 0 }, 38);
        this._pushItemSafe({ type: 'coin', x: spawnX + p1W + gap / 2, y: WORLD.GROUND_Y - p2H - 48, r: 13, phase: 0.5 }, 38);
        this._pushItemSafe({ type: 'coin', x: spawnX + p1W + gap + p2W / 2, y: WORLD.GROUND_Y - p2H - 46, r: 13, phase: 1.0 }, 38);
        break;
      }

      // ===== STAGE 3: WALKING BOMB, STAGGERED BEE PAIR, WARNING FIREBALL & PIPE+BEE =====
      case 'bomb_walk': {
        // Walking Bob-omb: DO NOT stomp! Jump cleanly over (-1 full heart!)
        this.obstacles.push({
          type: 'bomb',
          x: spawnX,
          y: WORLD.GROUND_Y - 46,
          baseY: WORLD.GROUND_Y - 46,
          w: 44,
          h: 46,
          extraSpeed: 54 + this.speedMult * 14,
          damageHalf: 2,
        });
        this._spawnCoinArc(spawnX + 22, WORLD.GROUND_Y - 122, 2, 44, 8);
        break;
      }

      case 'bee_pair': {
        // Staggered rising pair of Bees: stomp Bee 1 to bounce straight onto Bee 2 (+6 food combo)!
        const y1 = WORLD.GROUND_Y - 64;
        const y2 = WORLD.GROUND_Y - 118;
        this.obstacles.push({
          type: 'bee',
          x: spawnX + 10,
          y: y1,
          baseY: y1,
          w: 46,
          h: 36,
          extraSpeed: 52,
          phase: 0,
          stompable: true,
          damageHalf: 1,
        });
        this.obstacles.push({
          type: 'bee',
          x: spawnX + 125,
          y: y2,
          baseY: y2,
          w: 46,
          h: 36,
          extraSpeed: 52,
          phase: 1.7,
          stompable: true,
          damageHalf: 1,
        });
        extraPatternWidth = 140;
        this._spawnCoinArc(spawnX + 195, y2 - 42, 2, 44, 6);
        break;
      }

      case 'pipe_and_bee': {
        const pipeH = 58;
        const pipeW = 64;
        this.obstacles.push({
          type: 'pipe',
          x: spawnX,
          y: WORLD.GROUND_Y - pipeH,
          w: pipeW,
          h: pipeH,
          harmlessPlatform: true,
        });
        this.obstacles.push({
          type: 'bee',
          x: spawnX + pipeW + 84,
          y: WORLD.GROUND_Y - 98,
          baseY: WORLD.GROUND_Y - 98,
          w: 46,
          h: 36,
          extraSpeed: 35,
          phase: 1.2,
          stompable: true,
          damageHalf: 1,
        });
        extraPatternWidth = pipeW + 110;
        this._spawnCoinArc(spawnX + pipeW / 2, WORLD.GROUND_Y - pipeH - 64, 2, 42, 8);
        break;
      }

      case 'fireball_drop': {
        // Vertical falling fireball with 0.65s top-screen ⚠️ warning -> dodge Left / Right!
        const count = st >= 4 ? 2 : 1;
        const spread = Math.max(300, this.worldWidth - 200);
        for (let i = 0; i < count; i++) {
          const baseX = i === 0
            ? Math.max(84, Math.min(this.worldWidth - 130, Math.round(this.player.x + (this.rand() - 0.5) * 90)))
            : 95 + ((Math.floor(this.rand() * spread) + 180) % spread);
          this.obstacles.push({
            type: 'fireball',
            x: baseX,
            y: -48,
            w: 32,
            h: 32,
            vy: 235 + this.speedMult * 46,
            warnTimer: 0.65 + i * 0.35,
            warnMax: 0.65 + i * 0.35,
            stationaryX: true,
            damageHalf: 2,
          });
        }
        break;
      }

      // ===== STAGE 4: BULLET ROCKET (TÊN LỬA), BOUNCY BOMB, LAVA PIT & COMBO =====
      case 'bullet_rocket': {
        const yPos = this.rand() < 0.65 ? WORLD.GROUND_Y - 76 : WORLD.GROUND_Y - 40;
        this.obstacles.push({
          type: 'bullet',
          x: spawnX + 95,
          y: yPos,
          w: 68,
          h: 34,
          extraSpeed: 175 + this.speedMult * 42,
          damageHalf: 2,
        });
        if (yPos < WORLD.GROUND_Y - 52) {
          for (let i = 0; i < 2; i++) {
            this._pushItemSafe({
              type: 'coin',
              x: spawnX + 12 + i * 44,
              y: WORLD.GROUND_Y - 18,
              r: 13,
              phase: i * 0.5,
            }, 38);
          }
        }
        break;
      }

      case 'bomb_bounce': {
        // Bouncy Bob-omb! Hops rhythmically -> time your jump or slide beneath its arc (-1 full heart!)
        this.obstacles.push({
          type: 'bomb',
          bouncy: true,
          x: spawnX,
          y: WORLD.GROUND_Y - 46,
          baseY: WORLD.GROUND_Y - 46,
          bounceH: 64,
          phase: this.rand() * Math.PI,
          w: 44,
          h: 46,
          extraSpeed: 64 + this.speedMult * 16,
          damageHalf: 2,
        });
        this._spawnCoinArc(spawnX + 22, WORLD.GROUND_Y - 156, 2, 46, 8);
        break;
      }

      case 'lava_pit': {
        const pitW = Math.min(138, Math.floor(90 + this.speedMult * 18));
        this.pits.push({ x: spawnX, w: pitW });
        extraPatternWidth = pitW + 36;
        this._spawnCoinArc(spawnX + pitW / 2, WORLD.GROUND_Y - 118, 3, 42, 16);
        break;
      }

      case 'jump_duck_combo': {
        // Jump over Bomb -> slide under (or hop onto) solid hanging Brick Beam!
        this.obstacles.push({
          type: 'bomb',
          x: spawnX,
          y: WORLD.GROUND_Y - 46,
          baseY: WORLD.GROUND_Y - 46,
          w: 44,
          h: 46,
          extraSpeed: 42,
          damageHalf: 2,
        });
        const gap = Math.floor(235 + this.speedMult * 38);
        this.obstacles.push({
          type: 'beam',
          x: spawnX + gap,
          y: WORLD.GROUND_Y - 72,
          w: 124,
          h: 30,
          harmlessPlatform: true,
        });
        extraPatternWidth = gap + 124;
        break;
      }
    }

    if (shouldDropBonus) {
      this._pushItemSafe({
        type: bonusIsStar ? 'star' : 'heart',
        x: spawnX + extraPatternWidth + 105,
        y: WORLD.GROUND_Y - 134,
        r: 17,
        phase: 0,
      }, 48);
    }

    // Gradual spacing: extra generous & calm early on, steadily tighter in Stages 2 -> 3 -> 4!
    const stageTighten = st === 1 ? 1.48 : st === 2 ? 1.22 : st === 3 ? 1.02 : 0.88;
    const baseGap = (255 + this.speedMult * 72) * stageTighten;
    const variance = (55 + this.rand() * 100) * stageTighten;
    this.nextSpawnDist = extraPatternWidth + baseGap + variance;
  }

  // Spatial guard: prevents overlapping carrots/fish/corns/acorns or items stuck inside solid blocks
  _pushItemSafe(item, minDist = 38) {
    const minDistSq = minDist * minDist;
    for (const existing of this.items) {
      if (existing.collected) continue;
      const dx = existing.x - item.x;
      const dy = existing.y - item.y;
      if (dx * dx + dy * dy < minDistSq) {
        return false;
      }
    }
    for (const qb of this.qblocks) {
      if (
        item.x > qb.x - 16 &&
        item.x < qb.x + qb.size + 16 &&
        item.y > qb.y - 16 &&
        item.y < qb.y + qb.size + 16
      ) {
        return false;
      }
    }
    for (const obs of this.obstacles) {
      if (obs.defeated) continue;
      if (obs.type === 'pipe' || obs.type === 'piranha' || obs.type === 'beam') {
        if (
          item.x > obs.x - 10 &&
          item.x < obs.x + obs.w + 10 &&
          item.y > obs.y - 10 &&
          item.y < obs.y + obs.h + 10
        ) {
          return false;
        }
      }
    }
    this.items.push(item);
    return true;
  }

  // High food row floating in the sky: reward for skilled double-jumps (cleanly spaced, never overlaps!)
  _spawnSkyRow() {
    const count = 3 + Math.floor(this.rand() * 2); // 3-4 crisp spaced items
    const high = this.rand() < 0.5;
    const peakY = WORLD.GROUND_Y - (high ? 204 : 178);
    const centerX = this.worldWidth + 130 + count * 18;
    // Skip if a tall Piranha or ? block already occupies this sky column
    const crowded = this.obstacles.some((o) => !o.defeated && o.type === 'piranha' && Math.abs(o.x - centerX) < 180)
      || this.qblocks.some((qb) => Math.abs(qb.x - centerX) < 160);
    if (!crowded) {
      this._spawnCoinArc(centerX, peakY, count, 46, high ? 22 : 14);
    }
    this.nextSkyDist = 1080 + this.rand() * 520;
  }

  _spawnCoinArc(centerX, peakY, count, spacing = 42, arcDepth = 16) {
    const mid = (count - 1) / 2;
    for (let i = 0; i < count; i++) {
      const norm = mid === 0 ? 0 : (i - mid) / mid;
      this._pushItemSafe({
        type: 'coin',
        x: centerX + (i - mid) * spacing,
        y: peakY + norm * norm * arcDepth,
        r: 13,
        phase: i * 0.45,
      }, 38);
    }
  }

  _updateWorldEntities(dt, dx) {
    for (const pit of this.pits) {
      pit.x -= dx;
    }
    this.pits = this.pits.filter((pit) => pit.x + pit.w > -60);

    for (const obs of this.obstacles) {
      if (obs.stationaryX) {
        if (obs.warnTimer && obs.warnTimer > 0) {
          obs.warnTimer = Math.max(0, obs.warnTimer - dt);
        } else {
          obs.y += obs.vy * dt;
          if (obs.y > WORLD.GROUND_Y + 18) {
            obs.defeated = true;
            this._spawnBurst(obs.x + obs.w / 2, WORLD.GROUND_Y - 4, '#ff6d00', 8);
          }
        }
      } else {
        obs.x -= dx + (obs.extraSpeed || 0) * dt;
        if (obs.type === 'bee') {
          obs.y = obs.baseY + Math.sin(this.animTime * 7 + obs.phase) * 6;
        } else if (obs.type === 'bomb' && obs.bouncy) {
          obs.y = obs.baseY - Math.abs(Math.sin(this.animTime * 4.4 + obs.phase)) * (obs.bounceH || 64);
        }
      }
    }
    this.obstacles = this.obstacles.filter((o) => !o.defeated && o.x + o.w > -100);

    for (const qb of this.qblocks) {
      qb.x -= dx;
      if (qb.bumpOffset < 0 || qb.bumpVel !== 0) {
        qb.bumpOffset += qb.bumpVel * dt;
        qb.bumpVel += 950 * dt;
        if (qb.bumpOffset >= 0) {
          qb.bumpOffset = 0;
          qb.bumpVel = 0;
        }
      }
    }
    this.qblocks = this.qblocks.filter((qb) => qb.x + qb.size > -60);

    for (const item of this.items) {
      if (item.fromQBlock) {
        // Popped from ? block: arcs briskly ahead of the player with trailing mini-hearts & a cute bounce!
        item.x += (item.vx - this.speed) * dt;
        if (item.vy !== undefined) {
          item.vy += 1720 * dt;
          item.y += item.vy * dt;
          // Sparkling falling-heart trail while dropping
          if (item.type === 'heart') {
            item.trailTimer = (item.trailTimer || 0) - dt;
            if (item.trailTimer <= 0) {
              item.trailTimer = Math.abs(item.vy) > 40 ? 0.045 : 0.14;
              this._spawnParticle(
                item.x + (Math.random() - 0.5) * 10,
                item.y + (Math.random() - 0.5) * 8,
                -35 + (Math.random() - 0.5) * 30,
                -35 - Math.random() * 25,
                Math.random() < 0.5 ? '#ff4d79' : '#ff9ebb',
                4.5 + Math.random() * 2,
                0.42,
                { shape: 'heart', gravity: -45, rot: (Math.random() - 0.5) * 0.5, vrot: (Math.random() - 0.5) * 2 }
              );
            }
          }
          if (item.y >= WORLD.GROUND_Y - item.r) {
            item.y = WORLD.GROUND_Y - item.r;
            if (item.bouncesLeft && item.bouncesLeft > 0) {
              item.bouncesLeft--;
              item.vy = -215;
              item.vx = this.speed * 0.58;
              this.rings.push({
                x: item.x,
                y: WORLD.GROUND_Y - 2,
                r: 6,
                maxR: 28,
                life: 0.26,
                maxLife: 0.26,
                color: '255, 92, 138',
              });
            } else {
              item.vy = 0;
              item.vx = this.speed * 0.34;
            }
          }
        }
      } else {
        item.x -= dx * (item.type === 'heart' ? 0.92 : 1.0);
        if (item.vy !== undefined) {
          item.vy += 1200 * dt;
          item.y += item.vy * dt;
          if (item.y > WORLD.GROUND_Y - item.r) {
            item.y = WORLD.GROUND_Y - item.r;
            item.vy = item.type === 'star' ? -260 : 0;
          }
        }
      }
    }
    this.items = this.items.filter((it) => !it.collected && it.x > -60);
  }

  _checkCollisions() {
    const p = this.player;
    const px = p.x + 4;
    const py = p.y + 3;
    const pw = p.w - 8;
    const ph = p.h - 4;

    // 1. Question Blocks
    for (const qb of this.qblocks) {
      if (qb.used) continue;
      if (
        px < qb.x + qb.size &&
        px + pw > qb.x &&
        py < qb.y + qb.size &&
        py + ph > qb.y
      ) {
        if (p.vy < 0 && py > qb.y + qb.size * 0.35) {
          qb.used = true;
          qb.bumpVel = -220;
          p.vy = 60;
          sound.playBump();
          if (qb.reward === 'heart') {
            const hx = qb.x + qb.size / 2;
            const hy = qb.y - 10;
            this.items.push({
              type: 'heart',
              fromQBlock: true,
              bouncesLeft: 1,
              trailTimer: 0,
              x: hx,
              y: hy,
              r: 17,
              vx: this.speed * 0.85 + 75,
              vy: -205,
              phase: 0,
            });
            // Joyful pop effect when the heart jumps out of the ? block!
            this.rings.push({
              x: hx,
              y: hy,
              r: 6,
              maxR: 34,
              life: 0.3,
              maxLife: 0.3,
              color: '255, 92, 138',
              circle: true,
            });
            this._spawnHeartBurst(hx, hy, 7, false);
          } else {
            this._collectCoins(3, qb.x + qb.size / 2, qb.y - 12);
          }
        }
      }
    }

    // 2. Collectibles
    for (const item of this.items) {
      if (item.collected) continue;
      const distX = (px + pw / 2) - item.x;
      const distY = (py + ph / 2) - item.y;
      const hitDist = item.r + Math.max(pw, ph) * 0.45;
      if (distX * distX + distY * distY <= hitDist * hitDist) {
        item.collected = true;
        if (item.type === 'coin') {
          this._collectCoins(1, item.x, item.y);
        } else if (item.type === 'heart') {
          this._collectHeart(item.x, item.y);
        } else if (item.type === 'star') {
          p.starTimer = WORLD.STAR_DURATION;
          sound.playStar();
          this._spawnBurst(item.x, item.y, '#ffe066', 14);
          this._addPopup(p.x + p.w / 2, p.y - 14, '⭐ BẤT TỬ', '#ffe066', 16);
        }
      }
    }

    // 3. Obstacles & Enemies
    for (const obs of this.obstacles) {
      if (obs.defeated) continue;
      // Normal green pipes & solid beams are safe platforms — NEVER damage!
      if (obs.harmlessPlatform) continue;
      if (obs.type === 'bullet' && obs.x > this.worldWidth - 4) continue;
      if (obs.type === 'fireball' && obs.warnTimer > 0) continue;

      let ox, oy, ow, oh;
      if (obs.type === 'piranha') {
        // Tall biting Piranha Plant head rising above the pipe (requires double jump!)
        const extra = obs.topDangerExtra || 48;
        ox = obs.x + 6;
        oy = obs.y - extra;
        ow = obs.w - 12;
        oh = extra + 6;
      } else {
        ox = obs.x + 4;
        oy = obs.y + 3;
        ow = obs.w - 8;
        oh = obs.h - 5;
      }

      if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) {
        // Star power smashes everything!
        if (p.starTimer > 0) {
          obs.defeated = true;
          sound.playStomp();
          this._spawnBurst(obs.x + obs.w / 2, obs.y + obs.h / 2, '#ffe066', 12);
          this._collectCoins(2, obs.x + obs.w / 2, obs.y);
          continue;
        }

        // Stompable enemies (Nấm Goomba, Ong Bee, Rùa Bay Paratroopa!)
        if (obs.stompable && p.vy > 0 && (py + ph) - oy < 26) {
          obs.defeated = true;
          p.vy = WORLD.JUMP_VELOCITY * 0.72;
          p.jumpsLeft = Math.max(p.jumpsLeft, 1); // Bonus air jump after stomping!
          if (this.mode === 'race500' || this.mode === 'time60') {
            this.boostTimer = Math.max(this.boostTimer, 0.75);
          }
          sound.playStomp();
          const burstColor = obs.type === 'bee' ? '#ffd43b' : '#c97a40';
          this._spawnBurst(obs.x + obs.w / 2, obs.y + obs.h / 2, burstColor, 12);
          this._collectCoins(3, obs.x + obs.w / 2, obs.y - 10);
          continue;
        }

        if (p.invincibleTimer <= 0) {
          this._takeDamage(obs);
          if (!this.alive) return;
        }
      }
    }
  }

  _collectCoins(amount, x, y) {
    this.coins += amount;
    this.coinMeter += amount;
    const food = this.charDef.food;
    sound.playCoin();
    this._spawnBurst(x, y, food.color, 6);

    const px = this.player.x + this.player.w / 2;
    const py = this.player.y;

    const shieldTarget = WORLD.COINS_FOR_SHIELD || 15;
    const rocketTarget = WORLD.COINS_FOR_ROCKET || 30;

    // 15 favorite foods -> Shield; 30 favorite foods -> Rocket attack! (No auto heart healing)
    while (
      (!this.shieldGrantedThisCycle && this.coinMeter >= shieldTarget) ||
      this.coinMeter >= rocketTarget
    ) {
      if (!this.shieldGrantedThisCycle && this.coinMeter >= shieldTarget) {
        this.shieldGrantedThisCycle = true;
        this._grantShieldReward(px, py);
      }
      if (this.coinMeter >= rocketTarget) {
        this.coinMeter -= rocketTarget;
        this.shieldGrantedThisCycle = false;
        this._grantRocketReward(px, py);
      }
    }
  }

  _grantShieldReward(x, y) {
    if (!this.player.hasMushroomShield) {
      this.player.hasMushroomShield = true;
      sound.playMushroom();
      this._spawnBurst(x, y, '#ffd43b', 12);
      this._addPopup(x, y - 16, '🛡️ KHIÊN!', '#ffd43b', 16);
    } else {
      // Already shielded: grant a brief speed boost without healing hearts
      this.boostTimer = Math.max(this.boostTimer, 1.2);
      sound.playStar();
      this._spawnBurst(x, y, '#ffe066', 10);
      this._addPopup(x, y - 16, '⚡ TĂNG TỐC', '#ffe066', 15);
    }
  }

  _grantRocketReward(x, y) {
    if (this.solo || !this.onSendAttack) {
      // Solo 30-food milestone: bonus food + speed boost!
      this.coins += 5;
      this.boostTimer = Math.max(this.boostTimer, 1.8);
      sound.playStar();
      this._spawnBurst(x, y, '#ffe066', 14);
      this._addPopup(x, y - 16, `⚡ +5 ${this.charDef.food.icon}`, '#ffe066', 16);
    } else {
      this.attacksSent++;
      sound.playAttack();
      this._spawnBurst(x, y, '#ff2a44', 14);
      this._addPopup(x, y - 16, '🚀 TÊN LỬA!', '#ff6b7b', 17);
      this.onSendAttack(this.playerIndex);
    }
  }

  _collectHeart(x, y) {
    const p = this.player;
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h * 0.45;

    // Joyful heal glow + springy character pop + rising heart fountain + shockwave ring!
    p.healGlowTimer = 0.82;
    p.scaleX = 1.16;
    p.scaleY = 1.16;
    this.rings.push({
      x: cx,
      y: cy,
      r: 10,
      maxR: 54,
      life: 0.38,
      maxLife: 0.38,
      color: '255, 77, 130',
      circle: true,
    });
    this._spawnHeartBurst(cx, cy, 12, true);

    // Only Heart items restore hearts!
    if (this.mode !== 'time60' && this.halfHearts < WORLD.MAX_HALF_HEARTS) {
      const gained = Math.min(2, WORLD.MAX_HALF_HEARTS - this.halfHearts);
      this.halfHearts += gained;
      sound.playMushroom();
      this._spawnBurst(x, y, '#ff5c8a', 8);
      this._addPopup(cx, p.y - 16, gained === 2 ? '+1 ❤️' : '+½ ❤️', '#ff4d79', 18);
    } else if (!p.hasMushroomShield) {
      p.hasMushroomShield = true;
      sound.playMushroom();
      this._spawnBurst(x, y, '#ffd43b', 10);
      this._addPopup(cx, p.y - 16, '🛡️ KHIÊN!', '#ffd43b', 16);
    } else {
      this.boostTimer = Math.max(this.boostTimer, 1.4);
      sound.playStar();
      this._spawnBurst(x, y, '#ffe066', 10);
      this._addPopup(cx, p.y - 16, '⚡ TĂNG TỐC', '#ffe066', 15);
    }
  }

  _damageFromLava() {
    const p = this.player;
    this.shakeTime = 0.32;
    this.damageFlash = 1.0;
    this._spawnBurst(p.x + p.w / 2, WORLD.GROUND_Y + 4, '#ff6d00', 18);

    if (this.mode === 'time60') {
      const lost = Math.min(3, this.coins);
      this.coins -= lost;
      this.stumbleTimer = 1.0;
      p.invincibleTimer = WORLD.INVINCIBLE_AFTER_HIT;
      sound.playExplosion();
      this._addPopup(p.x + p.w / 2, WORLD.GROUND_Y - 38, lost > 0 ? `-${lost} ${this.charDef.food.icon}` : 'CHẬM!', '#ff9f1c', 16);
      return;
    }

    if (this.mode === 'race500') {
      this.stumbleTimer = 0.9;
    }

    this.halfHearts = Math.max(0, this.halfHearts - 2); // 1 full heart
    if (this.halfHearts <= 0) {
      this._instantKO('Hố Nham Thạch', '#ff6d00');
    } else {
      p.invincibleTimer = WORLD.INVINCIBLE_AFTER_HIT;
      sound.playExplosion();
      this._addPopup(p.x + p.w / 2, WORLD.GROUND_Y - 38, '-1 ❤️', '#ff9f1c', 17);
    }
  }

  _takeDamage(obs) {
    const p = this.player;
    const dmgHalf = obs.damageHalf || 1; // 1 = half heart, 2 = full heart!
    const isExplosive = obs.type === 'bomb' || obs.type === 'bullet' || obs.type === 'fireball';

    this.shakeTime = isExplosive ? 0.36 : 0.24;
    this.damageFlash = 1.0;

    if (obs.type !== 'piranha' && obs.type !== 'beam') {
      obs.defeated = true;
    }

    // Mushroom Shield absorbs 1 hit
    if (p.hasMushroomShield) {
      p.hasMushroomShield = false;
      p.invincibleTimer = WORLD.INVINCIBLE_AFTER_HIT;
      sound.playHit();
      this._spawnBurst(p.x + p.w / 2, p.y + p.h / 2, '#ffe066', 14);
      this._addPopup(p.x + p.w / 2, p.y - 16, 'VỠ KHIÊN', '#ffd166', 16);
      return;
    }

    // Time Attack 60s: no KO — deduct favorite food & brief stumble slowdown
    if (this.mode === 'time60') {
      const penalty = dmgHalf >= 2 ? 4 : 2;
      const lost = Math.min(penalty, this.coins);
      this.coins -= lost;
      this.stumbleTimer = 0.95;
      p.invincibleTimer = WORLD.INVINCIBLE_AFTER_HIT;
      if (isExplosive) {
        sound.playExplosion();
        this._spawnBurst(obs.x + obs.w / 2, obs.y + obs.h / 2, '#ff8800', 18);
      } else {
        sound.playHit();
        this._spawnBurst(p.x + p.w / 2, p.y + p.h / 2, '#ff5768', 12);
      }
      this._addPopup(p.x + p.w / 2, p.y - 16, lost > 0 ? `-${lost} ${this.charDef.food.icon}` : 'CHẬM!', '#ff6b7b', 16);
      return;
    }

    if (this.mode === 'race500') {
      this.stumbleTimer = dmgHalf >= 2 ? 1.0 : 0.7;
    }

    this.halfHearts = Math.max(0, this.halfHearts - dmgHalf);
    if (this.halfHearts <= 0) {
      const reason = obs.type === 'bomb'
        ? 'Trúng Bom'
        : obs.type === 'bullet'
          ? 'Trúng Tên Lửa'
          : obs.type === 'piranha'
            ? 'Hoa Ăn Thịt'
            : 'Hết mạng';
      this._instantKO(reason, isExplosive ? '#ff6d00' : '#ff4d6d');
    } else {
      p.invincibleTimer = WORLD.INVINCIBLE_AFTER_HIT;
      if (isExplosive) {
        sound.playExplosion();
        this._spawnBurst(obs.x + obs.w / 2, obs.y + obs.h / 2, '#ff8800', 22);
      } else {
        sound.playHit();
        this._spawnBurst(p.x + p.w / 2, p.y + p.h / 2, '#ff5768', 12);
      }
      const dmgLabel = dmgHalf >= 2 ? '-1 ❤️' : '-½ ❤️';
      this._addPopup(p.x + p.w / 2, p.y - 16, dmgLabel, dmgHalf >= 2 ? '#ff4d6d' : '#ff9ebb', dmgHalf >= 2 ? 17 : 15);
    }
  }

  _instantKO(reason, color) {
    const p = this.player;
    this.halfHearts = 0;
    this.alive = false;
    this.koTime = this.elapsed;
    this.koReason = reason;
    this.shakeTime = 0.36;
    this.damageFlash = 1.0;
    sound.playKO();
    this._spawnBurst(p.x + p.w / 2, Math.min(p.y + p.h / 2, WORLD.GROUND_Y), color, 26);
  }

  _updateWeather(dt) {
    for (const w of this.weather) {
      w.x += (w.vx - this.speed * 0.18) * dt;
      w.y += w.vy * dt;
      w.rot += w.vrot * dt;
      if (w.x < -20) w.x = this.worldWidth + 20;
      if (w.y > WORLD.GROUND_Y + 10) {
        w.y = -260;
        w.x = Math.random() * this.worldWidth;
      }
    }
  }

  _spawnParticle(x, y, vx, vy, color, size, life, opts = {}) {
    this.particles.push({
      x,
      y,
      vx,
      vy,
      color,
      size,
      life,
      maxLife: life,
      shape: opts.shape || 'circle',
      gravity: opts.gravity !== undefined ? opts.gravity : 280,
      rot: opts.rot || 0,
      vrot: opts.vrot || 0,
    });
  }

  _spawnHeartBurst(x, y, count, riseUp = true) {
    const palette = ['#ff2e63', '#ff5c8a', '#ff85a1', '#ffd6e0'];
    for (let i = 0; i < count; i++) {
      const ang = riseUp
        ? -Math.PI * 0.92 + (Math.PI * 0.84 * i) / Math.max(1, count - 1) + (Math.random() - 0.5) * 0.25
        : (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = riseUp ? 75 + Math.random() * 115 : 55 + Math.random() * 90;
      this._spawnParticle(
        x + (Math.random() - 0.5) * 14,
        y + (Math.random() - 0.5) * 10,
        Math.cos(ang) * spd,
        Math.sin(ang) * spd - (riseUp ? 55 : 40),
        palette[i % palette.length],
        5.5 + Math.random() * 3.5,
        riseUp ? 0.68 + Math.random() * 0.25 : 0.48,
        {
          shape: 'heart',
          gravity: riseUp ? -35 : 160,
          rot: (Math.random() - 0.5) * 0.5,
          vrot: (Math.random() - 0.5) * 2.6,
        }
      );
    }
  }

  _spawnBurst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 70 + Math.random() * 150;
      this._spawnParticle(x, y, Math.cos(ang) * spd, Math.sin(ang) * spd - 40, color, 3 + Math.random() * 3, 0.45);
    }
  }

  _addPopup(x, y, text, color, size = 15) {
    this.popups.push({ x, y, text, color, size, life: 0.78, maxLife: 0.78 });
  }

  _updateParticles(dt) {
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.gravity !== undefined ? p.gravity : 280) * dt;
      if (p.vrot) p.rot += p.vrot * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
  }

  _updateSlideMarks(dt, dx) {
    for (const m of this.slideMarks) {
      m.x -= dx;
      m.life -= dt;
    }
    this.slideMarks = this.slideMarks.filter((m) => m.life > 0 && m.x + m.w > -40);
  }

  _updateRings(dt) {
    for (const r of this.rings) {
      r.life -= dt;
      const prog = 1 - r.life / r.maxLife;
      r.r = 8 + (r.maxR - 8) * prog;
    }
    this.rings = this.rings.filter((r) => r.life > 0);
  }

  _updatePopups(dt) {
    for (const pop of this.popups) {
      pop.y -= 42 * dt;
      pop.life -= dt;
    }
    this.popups = this.popups.filter((pop) => pop.life > 0);
  }
}

window.MarioDuel.RunnerInstance = RunnerInstance;
})();
