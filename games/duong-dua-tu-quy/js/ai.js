(function () {
const { WORLD, BOT_LEVELS } = window.MarioDuel;

class BotController {
  constructor(levelId = 'medium') {
    this.setLevel(levelId);
    this.holdJumpTimer = 0;
    this.holdCrouchTimer = 0;
    this.jumpCooldown = 0;
    this.decisionTimer = 0;
    this.targetX = WORLD.START_PLAYER_X + 18;
    this.skippedIds = new WeakSet();
  }

  setLevel(levelId) {
    this.cfg = BOT_LEVELS[levelId] || BOT_LEVELS.medium;
  }

  reset() {
    this.holdJumpTimer = 0;
    this.holdCrouchTimer = 0;
    this.jumpCooldown = 0;
    this.decisionTimer = 0;
    this.targetX = WORLD.START_PLAYER_X + 18;
    this.skippedIds = new WeakSet();
  }

  _shouldMistake(entity) {
    if (this.skippedIds.has(entity)) return true;
    if (entity._botChecked) return false;
    entity._botChecked = true;
    if (Math.random() < this.cfg.mistakeChance) {
      this.skippedIds.add(entity);
      return true;
    }
    return false;
  }

  getInput(runner, dt) {
    const input = { left: false, right: false, up: false, down: false };
    if (!runner || !runner.alive) return input;

    const p = runner.player;
    const cfg = this.cfg;
    const speed = runner.speed;

    if (this.holdJumpTimer > 0) this.holdJumpTimer = Math.max(0, this.holdJumpTimer - dt);
    if (this.holdCrouchTimer > 0) this.holdCrouchTimer = Math.max(0, this.holdCrouchTimer - dt);
    if (this.jumpCooldown > 0) this.jumpCooldown = Math.max(0, this.jumpCooldown - dt);
    this.decisionTimer -= dt;

    // 1. Check upcoming Lava Pits first (highest priority!)
    let wantsJump = false;
    let wantsDoubleJump = false;
    let wantsCrouch = false;

    const reactDist = (105 + speed * 0.28) * cfg.reactionMult;

    for (const pit of runner.pits) {
      const dist = pit.x - (p.x + p.w);
      if (dist > -12 && dist < reactDist * 0.78) {
        if (p.onGround) {
          wantsJump = true;
        } else if (p.vy > -40 && p.jumpsLeft > 0 && p.x + p.w / 2 < pit.x + pit.w) {
          wantsDoubleJump = true;
        }
      }
    }

    // 2. Scan upcoming obstacles
    let nearestThreat = null;
    let nearestDist = Infinity;
    for (const obs of runner.obstacles) {
      if (obs.defeated) continue;
      if (obs.stationaryX) continue; // handled separately for fireballs
      const obsRight = obs.x + obs.w;
      if (obsRight < p.x - 6) continue;
      const dist = obs.x - (p.x + p.w);
      if (dist < reactDist && dist < nearestDist) {
        nearestDist = dist;
        nearestThreat = obs;
      }
    }

    if (nearestThreat && !this._shouldMistake(nearestThreat)) {
      const obs = nearestThreat;
      const obsRelSpeed = speed + (obs.extraSpeed || 0);
      const tti = nearestDist / Math.max(120, obsRelSpeed); // time to impact in sec

      if (obs.type === 'beam') {
        // Duck underneath hanging solid brick beam (or jump onto it if pushed back)!
        if (tti < 0.42 && nearestDist > -obs.w - 10) {
          if (Math.random() < cfg.crouchSkill || this.holdCrouchTimer > 0) {
            wantsCrouch = true;
            this.holdCrouchTimer = Math.max(this.holdCrouchTimer, 0.24);
          } else if (p.onGround && (tti < 0.34 || p.x < WORLD.MIN_PLAYER_X + 8)) {
            wantsJump = true;
          }
        }
      } else if (obs.type === 'bullet') {
        const isHighBullet = obs.y < WORLD.GROUND_Y - 56;
        if (isHighBullet && p.onGround && tti < 0.46) {
          if (Math.random() < cfg.crouchSkill || this.holdCrouchTimer > 0) {
            wantsCrouch = true;
            this.holdCrouchTimer = Math.max(this.holdCrouchTimer, 0.22);
          } else {
            wantsJump = true;
          }
        } else if (!isHighBullet && tti < 0.36) {
          if (p.onGround) wantsJump = true;
          else if (p.vy > 0 && p.jumpsLeft > 0) wantsDoubleJump = true;
        }
      } else if (obs.type === 'piranha') {
        // Tall Piranha Pipe — MUST jump early and double-jump over head!
        if (tti < 0.50) {
          if (p.onGround) {
            wantsJump = true;
          } else if (p.y + p.h > obs.y - 46 && p.vy > -180 && p.jumpsLeft > 0) {
            wantsDoubleJump = true;
          }
        }
      } else if (obs.type === 'pipe') {
        // Solid Pipe — MUST jump onto/over so we never get pushed off-screen!
        if (tti < 0.44 || p.x < WORLD.MIN_PLAYER_X + 4) {
          if (p.onGround) wantsJump = true;
          else if (p.y + p.h > obs.y + 4 && p.vy > 0 && p.jumpsLeft > 0) wantsDoubleJump = true;
        }
      } else if (obs.type === 'bomb' || obs.type === 'goomba') {
        if (tti < 0.4) {
          if (obs.bouncy && obs.y < WORLD.GROUND_Y - 82 && p.onGround) {
            wantsCrouch = true;
            this.holdCrouchTimer = Math.max(this.holdCrouchTimer, 0.22);
          } else if (p.onGround) {
            wantsJump = true;
          } else if (obs.type === 'bomb' && p.y + p.h > obs.y - 6 && p.vy > 0 && p.jumpsLeft > 0) {
            wantsDoubleJump = true;
          }
        }
      } else if (obs.type === 'bee') {
        const isMidOrHigh = obs.y < WORLD.GROUND_Y - 56;
        if (isMidOrHigh && tti < 0.38 && p.onGround) {
          // Safe to crouch or stomp; hard bot may jump to stomp, else duck under high ones
          if (obs.y < WORLD.GROUND_Y - 76 && !cfg.chaseItems) {
            // Flies over head safely
          } else if (cfg.chaseItems && tti < 0.34) {
            wantsJump = true;
          } else {
            wantsCrouch = true;
            this.holdCrouchTimer = Math.max(this.holdCrouchTimer, 0.2);
          }
        } else if (!isMidOrHigh && tti < 0.38 && p.onGround) {
          wantsJump = true;
        }
      }
    }

    // 3. Horizontal positioning: dodge falling fireballs + optionally collect bonuses/coins
    if (this.decisionTimer <= 0) {
      this.decisionTimer = 0.08;
      const baseHomeX = WORLD.START_PLAYER_X + 24;
      let desiredX = baseHomeX;

      // Dodge falling fireballs!
      if (cfg.dodgeFireball) {
        for (const obs of runner.obstacles) {
          if (obs.defeated || !obs.stationaryX) continue;
          if (obs.y > -80 && obs.y < WORLD.GROUND_Y - 12) {
            const obsCenter = obs.x + obs.w / 2;
            const pCenter = p.x + p.w / 2;
            if (Math.abs(obsCenter - pCenter) < 56) {
              desiredX = obsCenter > baseHomeX ? Math.max(WORLD.MIN_PLAYER_X + 20, obsCenter - 80) : Math.min(runner.maxPlayerX - 40, obsCenter + 80);
              break;
            }
          }
        }
      }

      // Opportunistically nudge toward nearby heart/star or jump for qblock
      if (cfg.chaseItems && desiredX === baseHomeX) {
        for (const qb of runner.qblocks) {
          if (!qb.used && qb.x > p.x - 10 && qb.x < p.x + 68 && p.onGround && !wantsCrouch) {
            wantsJump = true;
            break;
          }
        }
        for (const it of runner.items) {
          if (it.collected) continue;
          if ((it.type === 'star' || it.type === 'heart') && it.x > p.x - 15 && it.x < p.x + 110) {
            if (it.y < WORLD.GROUND_Y - 75 && p.onGround && !wantsCrouch) {
              wantsJump = true;
            }
            break;
          }
        }
      }

      this.targetX = desiredX;
    }

    if (p.x < this.targetX - 12) input.right = true;
    else if (p.x > this.targetX + 12) input.left = true;

    // 4. Execute jump / double-jump / crouch with natural key-hold timing
    if (wantsCrouch) {
      input.down = true;
      this.holdJumpTimer = 0;
    } else if (wantsDoubleJump && this.jumpCooldown <= 0) {
      // Release for 1 frame if held, then trigger 2nd jump
      if (p.wasJumpHeld) {
        input.up = false;
      } else {
        input.up = true;
        this.holdJumpTimer = 0.2;
        this.jumpCooldown = 0.16;
      }
    } else if (wantsJump && this.jumpCooldown <= 0) {
      if (p.wasJumpHeld) {
        input.up = false;
      } else {
        input.up = true;
        this.holdJumpTimer = 0.24;
        this.jumpCooldown = 0.14;
      }
    } else if (this.holdJumpTimer > 0) {
      input.up = true;
    } else if (this.holdCrouchTimer > 0) {
      input.down = true;
    }

    return input;
  }
}

window.MarioDuel.BotController = BotController;
})();
