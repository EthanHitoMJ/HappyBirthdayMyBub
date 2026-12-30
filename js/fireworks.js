export const PALETTE_NEW_YEAR = Object.freeze([
  '#FF7AA8',
  '#FADCE6',
  '#FFB6A3',
  '#F4C97A',
  '#FFF5F8',
]);

export function createFireworkParticles(x, y, count = 34, reducedMotion = false) {
  const actualCount = reducedMotion ? Math.min(8, count) : count;
  const particles = [];
  for (let i = 0; i < actualCount; i += 1) {
    const angle = (i / actualCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const speed = reducedMotion ? 0.15 : 1.5 + Math.random() * 3.1;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: reducedMotion ? 0.015 : 0.011 + Math.random() * 0.011,
      radius: reducedMotion ? 2.4 : 1.8 + Math.random() * 2.2,
      color: PALETTE_NEW_YEAR[i % PALETTE_NEW_YEAR.length],
    });
  }
  return particles;
}

export function createShootingStar(width, height) {
  const safeW = Math.max(320, width || 1280);
  const safeH = Math.max(320, height || 800);
  const startFromLeft = Math.random() < 0.65;
  return {
    x: startFromLeft ? safeW * (0.08 + Math.random() * 0.45) : safeW * (0.48 + Math.random() * 0.42),
    y: safeH * (0.04 + Math.random() * 0.22),
    vx: (startFromLeft ? 1 : -1) * (5.2 + Math.random() * 3.2),
    vy: 2.3 + Math.random() * 1.8,
    length: 56 + Math.random() * 44,
    alpha: 0.95,
    color: Math.random() < 0.5 ? '#F4C97A' : '#FADCE6',
  };
}

export function createAmbientScene(width, height, reducedMotion = false) {
  const safeW = Math.max(320, width || 1280);
  const safeH = Math.max(320, height || 800);

  const blossomCount = reducedMotion ? 10 : 34;
  const blossoms = [];
  for (let i = 0; i < blossomCount; i += 1) {
    blossoms.push({
      x: Math.random() * safeW,
      y: Math.random() * safeH,
      vx: 0.32 + Math.random() * 0.68,
      vy: 0.68 + Math.random() * 0.92,
      size: 5.5 + Math.random() * 6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.032,
      alpha: 0.42 + Math.random() * 0.32,
      kind: i % 3 === 0 ? 'flower' : 'petal',
      color: i % 2 === 0 ? '#E35B8D' : '#F497B8',
    });
  }

  const bokehCount = reducedMotion ? 6 : 18;
  const bokeh = [];
  for (let i = 0; i < bokehCount; i += 1) {
    bokeh.push({
      x: Math.random() * safeW,
      y: Math.random() * safeH,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.28 + Math.random() * 0.42),
      r: 18 + Math.random() * 34,
      alpha: 0.2 + Math.random() * 0.18,
      color: i % 3 === 0 ? '#F4C97A' : '#FF8FB7',
    });
  }

  const heartCount = reducedMotion ? 4 : 12;
  const hearts = [];
  for (let i = 0; i < heartCount; i += 1) {
    hearts.push({
      x: Math.random() * safeW,
      y: Math.random() * safeH,
      vy: -(0.42 + Math.random() * 0.55),
      size: 5.5 + Math.random() * 4.5,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.26 + Math.random() * 0.24,
      color: i % 2 === 0 ? '#E65389' : '#FF9BBF',
    });
  }

  const starCount = reducedMotion ? 22 : 58;
  const stars = [];
  for (let i = 0; i < starCount; i += 1) {
    stars.push({
      x: Math.random() * safeW,
      y: Math.random() * (safeH * 0.78),
      r: 1.1 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      diamond: i % 4 === 0,
      color: i % 3 === 0 ? '#F4C97A' : '#FADCE6',
    });
  }

  return { blossoms, bokeh, hearts, stars };
}

function drawSakuraFlower(ctx, size) {
  for (let k = 0; k < 5; k += 1) {
    ctx.save();
    ctx.rotate((k / 5) * Math.PI * 2);
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.65, size * 0.42, size * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.fillStyle = '#F4C97A';
  ctx.arc(0, 0, size * 0.26, 0, Math.PI * 2);
  ctx.fill();
}

function drawDiamondStar(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 2.1);
  ctx.quadraticCurveTo(x, y, x + r * 2.1, y);
  ctx.quadraticCurveTo(x, y, x, y + r * 2.1);
  ctx.quadraticCurveTo(x, y, x - r * 2.1, y);
  ctx.quadraticCurveTo(x, y, x, y - r * 2.1);
  ctx.fill();
}

function drawHeartShape(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(-size * 0.1, -size * 0.25, -size * 0.9, -size * 0.25, -size * 0.9, size * 0.22);
  ctx.bezierCurveTo(-size * 0.9, size * 0.68, -size * 0.22, size * 0.92, 0, size * 1.15);
  ctx.bezierCurveTo(size * 0.22, size * 0.92, size * 0.9, size * 0.68, size * 0.9, size * 0.22);
  ctx.bezierCurveTo(size * 0.9, -size * 0.25, size * 0.1, -size * 0.25, 0, size * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export class CelebrationCanvas {
  #canvas;
  #ctx;
  #width = 0;
  #height = 0;
  #dpr = 1;
  #theme = 'senja';
  #reducedMotion = false;
  #celebrating = false;
  #celebrationUntil = 0;
  #nextBurstAt = 0;
  #nextMeteorAt = 0;
  #rafId = 0;
  #disposed = false;
  #particles = [];
  #hearts = [];
  #ambientHearts = [];
  #petals = [];
  #bokeh = [];
  #stars = [];
  #meteors = [];
  #resizeObserver = null;

  constructor(canvas, options = {}) {
    this.#canvas = canvas;
    this.#ctx = canvas.getContext('2d');
    this.#reducedMotion = Boolean(options.reducedMotion);
    this.#resize();
    this.#startLoop();

    if (typeof ResizeObserver !== 'undefined') {
      this.#resizeObserver = new ResizeObserver(() => this.#resize());
      this.#resizeObserver.observe(document.documentElement);
    }
  }

  #resize() {
    if (!this.#canvas || !this.#ctx) return;
    this.#dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.#width = Math.max(320, window.innerWidth);
    this.#height = Math.max(320, window.innerHeight);
    this.#canvas.width = Math.round(this.#width * this.#dpr);
    this.#canvas.height = Math.round(this.#height * this.#dpr);
    this.#ctx.setTransform(this.#dpr, 0, 0, this.#dpr, 0, 0);
    this.#seedAmbient();
  }

  #seedAmbient() {
    const ambient = createAmbientScene(this.#width, this.#height, this.#reducedMotion);
    this.#petals = ambient.blossoms;
    this.#bokeh = ambient.bokeh;
    this.#ambientHearts = ambient.hearts;
    this.#stars = ambient.stars;
  }

  #launchBurst(x, y, count = 36) {
    const burst = createFireworkParticles(x, y, count, this.#reducedMotion);
    this.#particles.push(...burst);
  }

  startCelebration() {
    this.#celebrating = true;
    const now = performance.now();
    this.#celebrationUntil = now + (this.#reducedMotion ? 1600 : 4500);
    this.#nextBurstAt = now;

    const yTop = this.#height * 0.22;
    this.#launchBurst(this.#width * 0.24, yTop + 20, 38);
    this.#launchBurst(this.#width * 0.52, yTop - 15, 44);
    this.#launchBurst(this.#width * 0.78, yTop + 28, 38);
    this.#startLoop();
  }

  emitHugHearts(originX, originY) {
    const count = this.#reducedMotion ? 4 : 14;
    for (let i = 0; i < count; i += 1) {
      this.#hearts.push({
        x: originX + (Math.random() - 0.5) * 60,
        y: originY - Math.random() * 14,
        vx: (Math.random() - 0.5) * (this.#reducedMotion ? 0.3 : 1.6),
        vy: -(this.#reducedMotion ? 0.6 : 1.5 + Math.random() * 1.6),
        size: 6.5 + Math.random() * 5,
        alpha: 0.94,
        color: i % 2 === 0 ? '#FF7AA8' : '#D63870',
      });
    }
    this.#startLoop();
  }

  setTheme(theme) {
    this.#theme = theme === 'malam' ? 'malam' : 'senja';
    this.#meteors = [];
    this.#nextMeteorAt = performance.now() + 900;
    this.#startLoop();
  }

  stopCelebration() {
    this.#celebrating = false;
    this.#celebrationUntil = 0;
  }

  setReducedMotion(reduced) {
    this.#reducedMotion = Boolean(reduced);
    this.#meteors = [];
    this.#seedAmbient();
    this.#startLoop();
  }

  #startLoop() {
    if (this.#disposed || this.#rafId) return;
    this.#rafId = requestAnimationFrame((now) => this.#tick(now));
  }

  #tick(now) {
    if (this.#disposed || !this.#ctx) return;

    const ctx = this.#ctx;
    ctx.clearRect(0, 0, this.#width, this.#height);

    // 1. Soft glowing bokeh lights drifting slowly upward
    for (const orb of this.#bokeh) {
      if (!this.#reducedMotion) {
        orb.x += orb.vx + Math.sin(now * 0.0007 + orb.y * 0.01) * 0.18;
        orb.y += orb.vy;
        if (orb.y < -orb.r * 2) {
          orb.y = this.#height + orb.r * 2;
          orb.x = Math.random() * this.#width;
        }
      }
      ctx.save();
      ctx.globalAlpha = this.#theme === 'malam' ? orb.alpha * 1.15 : orb.alpha;
      const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
      grad.addColorStop(0, orb.color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Gentle ambient floating mini hearts across lower & outer backdrop
    for (const h of this.#ambientHearts) {
      if (!this.#reducedMotion) {
        h.y += h.vy;
        h.x += Math.sin(now * 0.0014 + h.phase) * 0.45;
        if (h.y < -24) {
          h.y = this.#height + 20;
          h.x = Math.random() * this.#width;
        }
      }
      ctx.save();
      ctx.globalAlpha = this.#theme === 'malam' ? h.alpha * 0.85 : h.alpha;
      ctx.fillStyle = h.color;
      drawHeartShape(ctx, h.x, h.y, h.size);
      ctx.restore();
    }

    // 3. Theme-specific sky motion: sakura breeze (senja) vs stars, shooting stars & fireworks (malam)
    if (this.#theme === 'senja') {
      for (const petal of this.#petals) {
        if (!this.#reducedMotion) {
          petal.x += petal.vx + Math.sin(now * 0.0015 + petal.y * 0.012) * 0.35;
          petal.y += petal.vy;
          petal.angle += petal.spin;
          if (petal.y > this.#height + 24) {
            petal.y = -18;
            petal.x = Math.random() * this.#width;
          }
          if (petal.x > this.#width + 24) {
            petal.x = -18;
          }
        }
        ctx.save();
        ctx.translate(petal.x, petal.y);
        ctx.rotate(petal.angle);
        ctx.globalAlpha = petal.alpha;
        ctx.fillStyle = petal.color;
        if (petal.kind === 'flower') {
          drawSakuraFlower(ctx, petal.size);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, petal.size, petal.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    } else {
      for (const star of this.#stars) {
        const twinkle = this.#reducedMotion ? 0.65 : 0.32 + (Math.sin(now * 0.0022 + star.phase) + 1) * 0.34;
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = star.color;
        if (star.diamond) {
          drawDiamondStar(ctx, star.x, star.y, star.r * 1.35);
        } else {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!this.#reducedMotion) {
        if (now >= this.#nextMeteorAt) {
          this.#meteors.push(createShootingStar(this.#width, this.#height));
          this.#nextMeteorAt = now + 1800 + Math.random() * 1400;
        }
        for (let i = this.#meteors.length - 1; i >= 0; i -= 1) {
          const m = this.#meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.alpha -= 0.015;
          if (m.alpha <= 0) {
            this.#meteors.splice(i, 1);
            continue;
          }
          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;
          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, m.color);
          grad.addColorStop(1, 'transparent');
          ctx.save();
          ctx.globalAlpha = m.alpha;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // 4. Periodic celebration bursts (framed gently toward left/right edges after opening)
    if (this.#celebrating) {
      const inOpeningWave = now < this.#celebrationUntil;
      if (now >= this.#nextBurstAt) {
        const useLeftEdge = Math.random() < 0.5;
        const bx = inOpeningWave
          ? this.#width * (0.15 + Math.random() * 0.7)
          : this.#width * (useLeftEdge ? 0.08 + Math.random() * 0.2 : 0.72 + Math.random() * 0.2);
        const by = this.#height * (0.12 + Math.random() * 0.3);
        this.#launchBurst(bx, by, inOpeningWave ? 36 : 26);
        const interval = inOpeningWave
          ? (this.#reducedMotion ? 900 : 450)
          : (this.#reducedMotion ? 3600 : 1400);
        this.#nextBurstAt = now + interval;
      }
    }

    for (let i = this.#particles.length - 1; i >= 0; i -= 1) {
      const p = this.#particles[i];
      if (!this.#reducedMotion) {
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.036;
        p.x += p.vx;
        p.y += p.vy;
      }
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        this.#particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = this.#hearts.length - 1; i >= 0; i -= 1) {
      const h = this.#hearts[i];
      h.x += h.vx;
      h.y += h.vy;
      h.alpha -= 0.014;
      if (h.alpha <= 0) {
        this.#hearts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = h.alpha;
      ctx.fillStyle = h.color;
      drawHeartShape(ctx, h.x, h.y, h.size);
      ctx.restore();
    }

    const hasActiveWork =
      (!this.#reducedMotion && (this.#theme === 'senja' || this.#theme === 'malam')) ||
      this.#celebrating ||
      this.#particles.length > 0 ||
      this.#hearts.length > 0;
    if (hasActiveWork) {
      this.#rafId = requestAnimationFrame((ts) => this.#tick(ts));
    } else {
      this.#rafId = 0;
    }
  }

  stop() {
    this.#celebrating = false;
    if (this.#rafId) {
      cancelAnimationFrame(this.#rafId);
      this.#rafId = 0;
    }
  }

  dispose() {
    this.#disposed = true;
    this.stop();
    if (this.#resizeObserver) {
      this.#resizeObserver.disconnect();
      this.#resizeObserver = null;
    }
  }
}
