const THREE_CDN_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const IMPORT_TIMEOUT_MS = 6000;

export function clampPitch(angle) {
  return Math.max(-0.35, Math.min(0.55, angle));
}

export function buildFallbackCakeMarkup() {
  return `
    <div class="fallback-cake-wrap" data-fallback-cake>
      <svg class="fallback-cake-svg" viewBox="0 0 320 300" role="img" aria-label="Ilustrasi kue ulang tahun pink dengan lilin menyala">
        <defs>
          <linearGradient id="fbTierBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f9b4cb" />
            <stop offset="100%" stop-color="#ee8cad" />
          </linearGradient>
          <linearGradient id="fbTierTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffd9e6" />
            <stop offset="100%" stop-color="#f7adc6" />
          </linearGradient>
          <radialGradient id="fbFlameGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff4b8" stop-opacity="0.95" />
            <stop offset="55%" stop-color="#f4c97a" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#f4c97a" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Pedestal plate -->
        <ellipse cx="160" cy="264" rx="76" ry="12" fill="#e8b4c7" opacity="0.55" />
        <rect x="144" y="236" width="32" height="28" rx="6" fill="#f7dbe5" stroke="#d99ab1" stroke-width="2" />
        <ellipse cx="160" cy="236" rx="108" ry="18" fill="#fff5f8" stroke="#e4a9be" stroke-width="2.5" />

        <!-- Bottom tier -->
        <rect x="76" y="168" width="168" height="66" rx="16" fill="url(#fbTierBottom)" stroke="#cf698d" stroke-width="2" />
        <path d="M76 184c14 14 24 0 34 8s18 12 28 2 18-6 26 6 20 8 28-2 18-6 26 4 16 4 26-8v-16H76Z" fill="#fff6f9" />
        <rect x="76" y="206" width="168" height="10" fill="#c42b61" opacity="0.82" />

        <!-- Top tier -->
        <rect x="102" y="114" width="116" height="58" rx="14" fill="url(#fbTierTop)" stroke="#d97599" stroke-width="2" />
        <path d="M102 128c12 10 20 2 28 7s16 8 24 0 14-2 22 6 16 6 24-2 10-2 18 3v-18H102Z" fill="#fff9fb" />

        <!-- Cute strawberries -->
        <ellipse cx="122" cy="112" rx="9" ry="11" fill="#e24b73" />
        <path d="M116 103l6 4 6-4-3 5h-6Z" fill="#68a678" />
        <ellipse cx="198" cy="112" rx="9" ry="11" fill="#e24b73" />
        <path d="M192 103l6 4 6-4-3 5h-6Z" fill="#68a678" />

        <!-- Mini gift box -->
        <g transform="translate(226 196)">
          <rect x="0" y="8" width="38" height="32" rx="6" fill="#ffd2e2" stroke="#cf698d" stroke-width="2" />
          <rect x="15" y="8" width="8" height="32" fill="#c42b61" opacity="0.85" />
          <rect x="0" y="20" width="38" height="7" fill="#c42b61" opacity="0.85" />
          <path d="M19 8c-6-9-15-6-12 0 2 3 8 2 12 0Zm0 0c6-9 15-6 12 0-2 3-8 2-12 0Z" fill="#e44b80" />
        </g>

        <!-- Interactive candle + flame + smoke -->
        <g data-candle-trigger class="fallback-candle" tabindex="0" role="button" aria-label="Tiup lilin pada kue">
          <rect x="153" y="68" width="14" height="46" rx="5" fill="#fff7fa" stroke="#d97599" stroke-width="2" />
          <path d="M154 78l12 6M154 90l12 6M154 102l12 6" stroke="#f092b3" stroke-width="2.5" stroke-linecap="round" />
          <line x1="160" y1="62" x2="160" y2="68" stroke="#5b3243" stroke-width="2.2" stroke-linecap="round" />
          <g data-flame class="fallback-flame-group">
            <circle cx="160" cy="50" r="22" fill="url(#fbFlameGlow)" />
            <path d="M160 32c7 9 9 15 9 20a9 9 0 1 1-18 0c0-5 2-11 9-20Z" fill="#f7b24c" />
            <path d="M160 40c4 5 5 8 5 11a5 5 0 1 1-10 0c0-3 1-6 5-11Z" fill="#fff6ca" />
          </g>
          <g data-smoke class="fallback-smoke-group" opacity="0">
            <circle cx="158" cy="48" r="5" fill="#d9c6cf" />
            <circle cx="164" cy="36" r="7" fill="#d9c6cf" opacity="0.7" />
            <circle cx="156" cy="24" r="6" fill="#d9c6cf" opacity="0.45" />
          </g>
        </g>
      </svg>
    </div>
  `;
}

function isWebGLAvailable() {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

async function loadThreeWithTimeout(url, timeoutMs) {
  let timerId;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error('Three.js import timed out')), timeoutMs);
  });
  try {
    return await Promise.race([import(url), timeoutPromise]);
  } finally {
    clearTimeout(timerId);
  }
}

function createCandleStripeTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff6f9';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#f28bb0';
  ctx.lineWidth = 18;
  for (let i = -128; i < 256; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHeartGeometry(THREE, scale = 1, depth = 0.08) {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.32 * scale);
  shape.bezierCurveTo(0.08 * scale, -0.22 * scale, 0.42 * scale, -0.02 * scale, 0.42 * scale, 0.22 * scale);
  shape.bezierCurveTo(0.42 * scale, 0.42 * scale, 0.16 * scale, 0.46 * scale, 0, 0.26 * scale);
  shape.bezierCurveTo(-0.16 * scale, 0.46 * scale, -0.42 * scale, 0.42 * scale, -0.42 * scale, 0.22 * scale);
  shape.bezierCurveTo(-0.42 * scale, -0.02 * scale, -0.08 * scale, -0.22 * scale, 0, -0.32 * scale);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.45,
    bevelSize: depth * 0.35,
    bevelSegments: 4,
    curveSegments: 18,
  });
  geo.center();
  return geo;
}

function buildProceduralCakeScene(THREE) {
  const root = new THREE.Group();
  const disposables = [];
  const track = (item) => {
    disposables.push(item);
    return item;
  };

  // Shared materials
  const porcelainMat = track(
    new THREE.MeshStandardMaterial({ color: 0xfff5f8, roughness: 0.28, metalness: 0.05 }),
  );
  const plateRimMat = track(
    new THREE.MeshStandardMaterial({ color: 0xf7b9ce, roughness: 0.35, metalness: 0.06 }),
  );
  const bottomSpongeMat = track(
    new THREE.MeshStandardMaterial({ color: 0xf59bb9, roughness: 0.58, metalness: 0.02 }),
  );
  const topSpongeMat = track(
    new THREE.MeshStandardMaterial({ color: 0xffbfd5, roughness: 0.55, metalness: 0.02 }),
  );
  const creamMat = track(
    new THREE.MeshStandardMaterial({ color: 0xfff7fa, roughness: 0.34, metalness: 0.03 }),
  );
  const ribbonMat = track(
    new THREE.MeshStandardMaterial({ color: 0xc42b61, roughness: 0.36, metalness: 0.14 }),
  );
  const berryMat = track(
    new THREE.MeshStandardMaterial({ color: 0xe6456e, roughness: 0.32, metalness: 0.05 }),
  );
  const leafMat = track(
    new THREE.MeshStandardMaterial({ color: 0x62a875, roughness: 0.52, metalness: 0.02 }),
  );
  const heartMat = track(
    new THREE.MeshStandardMaterial({ color: 0xff6e9f, roughness: 0.22, metalness: 0.18 }),
  );

  // Pedestal plate
  const plateGroup = new THREE.Group();
  const footGeo = track(new THREE.CylinderGeometry(0.42, 0.68, 0.18, 28));
  const foot = new THREE.Mesh(footGeo, plateRimMat);
  foot.position.y = -0.95;
  foot.receiveShadow = true;

  const stemGeo = track(new THREE.CylinderGeometry(0.22, 0.28, 0.34, 24));
  const stem = new THREE.Mesh(stemGeo, porcelainMat);
  stem.position.y = -0.72;

  const platterGeo = track(new THREE.CylinderGeometry(1.52, 1.44, 0.12, 32));
  const platter = new THREE.Mesh(platterGeo, porcelainMat);
  platter.position.y = -0.52;
  platter.receiveShadow = true;
  platter.castShadow = true;

  plateGroup.add(foot, stem, platter);

  const beadGeo = track(new THREE.SphereGeometry(0.065, 14, 14));
  for (let i = 0; i < 24; i += 1) {
    const angle = (i / 24) * Math.PI * 2;
    const bead = new THREE.Mesh(beadGeo, plateRimMat);
    bead.position.set(Math.cos(angle) * 1.46, -0.5, Math.sin(angle) * 1.46);
    plateGroup.add(bead);
  }
  root.add(plateGroup);

  // Bottom tier
  const bottomGeo = track(new THREE.CylinderGeometry(1.06, 1.1, 0.72, 32));
  const bottomTier = new THREE.Mesh(bottomGeo, bottomSpongeMat);
  bottomTier.position.y = -0.1;
  bottomTier.castShadow = true;
  bottomTier.receiveShadow = true;
  root.add(bottomTier);

  const sashGeo = track(new THREE.CylinderGeometry(1.088, 1.094, 0.11, 32));
  const sash = new THREE.Mesh(sashGeo, ribbonMat);
  sash.position.y = -0.25;
  root.add(sash);

  const bottomGlazeGeo = track(new THREE.CylinderGeometry(1.08, 1.08, 0.12, 32));
  const bottomGlaze = new THREE.Mesh(bottomGlazeGeo, creamMat);
  bottomGlaze.position.y = 0.24;
  bottomGlaze.receiveShadow = true;
  root.add(bottomGlaze);

  const bottomLipGeo = track(new THREE.TorusGeometry(1.06, 0.052, 12, 36));
  const bottomLip = new THREE.Mesh(bottomLipGeo, creamMat);
  bottomLip.rotation.x = Math.PI * 0.5;
  bottomLip.position.y = 0.22;
  root.add(bottomLip);

  const dripStemGeo = track(new THREE.CylinderGeometry(0.054, 0.044, 0.2, 12));
  const dripTipGeo = track(new THREE.SphereGeometry(0.048, 12, 12));
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2 + 0.15;
    const dripLen = 0.12 + ((i * 7) % 5) * 0.032;
    const dx = Math.cos(angle) * 1.045;
    const dz = Math.sin(angle) * 1.045;
    const stemMesh = new THREE.Mesh(dripStemGeo, creamMat);
    stemMesh.scale.y = dripLen / 0.2;
    stemMesh.position.set(dx, 0.21 - dripLen * 0.5, dz);
    const tipMesh = new THREE.Mesh(dripTipGeo, creamMat);
    tipMesh.position.set(dx, 0.21 - dripLen, dz);
    root.add(stemMesh, tipMesh);
  }

  // Top tier
  const topGeo = track(new THREE.CylinderGeometry(0.7, 0.72, 0.58, 32));
  const topTier = new THREE.Mesh(topGeo, topSpongeMat);
  topTier.position.y = 0.58;
  topTier.castShadow = true;
  topTier.receiveShadow = true;
  root.add(topTier);

  const topGlazeGeo = track(new THREE.CylinderGeometry(0.725, 0.725, 0.1, 32));
  const topGlaze = new THREE.Mesh(topGlazeGeo, creamMat);
  topGlaze.position.y = 0.85;
  topGlaze.receiveShadow = true;
  root.add(topGlaze);

  const dollopGeo = track(new THREE.SphereGeometry(0.085, 16, 16));
  for (let i = 0; i < 14; i += 1) {
    const angle = (i / 14) * Math.PI * 2;
    const dollop = new THREE.Mesh(dollopGeo, creamMat);
    dollop.scale.set(1, 0.82, 1);
    dollop.position.set(Math.cos(angle) * 0.64, 0.91, Math.sin(angle) * 0.64);
    dollop.castShadow = true;
    root.add(dollop);
  }

  // 3D Strawberries built with LatheGeometry
  const berryPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.08, 0.03),
    new THREE.Vector2(0.125, 0.11),
    new THREE.Vector2(0.105, 0.2),
    new THREE.Vector2(0.0, 0.24),
  ];
  const berryGeo = track(new THREE.LatheGeometry(berryPoints, 20));
  const calyxGeo = track(new THREE.ConeGeometry(0.08, 0.04, 5));
  for (let i = 0; i < 4; i += 1) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const berryGroup = new THREE.Group();
    const berry = new THREE.Mesh(berryGeo, berryMat);
    berry.castShadow = true;
    const calyx = new THREE.Mesh(calyxGeo, leafMat);
    calyx.position.y = 0.23;
    calyx.rotation.x = Math.PI;
    berryGroup.add(berry, calyx);
    berryGroup.position.set(Math.cos(angle) * 0.42, 0.88, Math.sin(angle) * 0.42);
    berryGroup.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.14;
    root.add(berryGroup);
  }

  // Extruded heart topper beside candle
  const topperHeartGeo = track(createHeartGeometry(THREE, 0.44, 0.07));
  const topperHeart = new THREE.Mesh(topperHeartGeo, heartMat);
  topperHeart.position.set(0.24, 1.08, -0.06);
  topperHeart.rotation.y = -0.25;
  topperHeart.castShadow = true;
  root.add(topperHeart);

  // Candle + Flame + Smoke
  const candleGroup = new THREE.Group();
  candleGroup.position.set(-0.04, 0.9, 0.04);

  const stripeTex = track(createCandleStripeTexture(THREE));
  const candleMat = track(
    new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.35, metalness: 0.05 }),
  );
  const candleBodyGeo = track(new THREE.CylinderGeometry(0.062, 0.07, 0.46, 24));
  const candleBody = new THREE.Mesh(candleBodyGeo, candleMat);
  candleBody.position.y = 0.23;
  candleBody.castShadow = true;

  const wickMat = track(new THREE.MeshStandardMaterial({ color: 0x3b222c, roughness: 0.8 }));
  const wickGeo = track(new THREE.CylinderGeometry(0.011, 0.011, 0.07, 8));
  const wick = new THREE.Mesh(wickGeo, wickMat);
  wick.position.y = 0.49;

  const flameGroup = new THREE.Group();
  flameGroup.position.y = 0.56;

  const flamePoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.058, 0.045),
    new THREE.Vector2(0.062, 0.1),
    new THREE.Vector2(0.032, 0.17),
    new THREE.Vector2(0, 0.22),
  ];
  const flameOuterGeo = track(new THREE.LatheGeometry(flamePoints, 20));
  const flameOuterMat = track(
    new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.92 }),
  );
  const flameOuter = new THREE.Mesh(flameOuterGeo, flameOuterMat);

  const flameCoreGeo = track(new THREE.SphereGeometry(0.036, 14, 14));
  const flameCoreMat = track(new THREE.MeshBasicMaterial({ color: 0xfff8cf }));
  const flameCore = new THREE.Mesh(flameCoreGeo, flameCoreMat);
  flameCore.scale.set(0.85, 1.5, 0.85);
  flameCore.position.y = 0.07;

  const flameHaloGeo = track(new THREE.SphereGeometry(0.15, 16, 16));
  const flameHaloMat = track(
    new THREE.MeshBasicMaterial({ color: 0xf4c97a, transparent: true, opacity: 0.24, depthWrite: false }),
  );
  const flameHalo = new THREE.Mesh(flameHaloGeo, flameHaloMat);
  flameHalo.position.y = 0.1;

  const flameLight = new THREE.PointLight(0xffbe66, 2.3, 4.5, 1.6);
  flameLight.position.set(0, 0.15, 0);

  flameGroup.add(flameOuter, flameCore, flameHalo, flameLight);
  candleGroup.add(candleBody, wick, flameGroup);
  root.add(candleGroup);

  // Hit target cylinder for easier candle click/tap
  const hitGeo = track(new THREE.CylinderGeometry(0.24, 0.24, 0.85, 12));
  const hitMat = track(new THREE.MeshBasicMaterial({ visible: false }));
  const candleHitMesh = new THREE.Mesh(hitGeo, hitMat);
  candleHitMesh.position.set(-0.04, 1.28, 0.04);
  root.add(candleHitMesh);

  // Smoke puffs triggered on blowOut
  const smokeGroup = new THREE.Group();
  smokeGroup.position.set(-0.04, 1.44, 0.04);
  const smokeGeo = track(new THREE.SphereGeometry(0.055, 12, 12));
  const smokePuffs = [];
  for (let i = 0; i < 9; i += 1) {
    const mat = track(
      new THREE.MeshBasicMaterial({ color: 0xebd9e1, transparent: true, opacity: 0, depthWrite: false }),
    );
    const mesh = new THREE.Mesh(smokeGeo, mat);
    smokeGroup.add(mesh);
    smokePuffs.push({
      mesh,
      mat,
      offsetX: ((i % 3) - 1) * 0.05,
      offsetZ: (Math.floor(i / 3) - 1) * 0.04,
      delay: i * 0.07,
    });
  }
  root.add(smokeGroup);

  // Cute mini 3D gift box with bow next to the cake
  const giftGroup = new THREE.Group();
  const giftBoxGeo = track(new THREE.BoxGeometry(0.42, 0.34, 0.42));
  const giftBoxMat = track(
    new THREE.MeshStandardMaterial({ color: 0xffd1e1, roughness: 0.42, metalness: 0.04 }),
  );
  const giftBox = new THREE.Mesh(giftBoxGeo, giftBoxMat);
  giftBox.castShadow = true;
  giftBox.receiveShadow = true;

  const giftLidGeo = track(new THREE.BoxGeometry(0.46, 0.09, 0.46));
  const giftLid = new THREE.Mesh(giftLidGeo, giftBoxMat);
  giftLid.position.y = 0.17;
  giftLid.castShadow = true;

  const wrap1Geo = track(new THREE.BoxGeometry(0.47, 0.41, 0.08));
  const wrap2Geo = track(new THREE.BoxGeometry(0.08, 0.41, 0.47));
  const wrap1 = new THREE.Mesh(wrap1Geo, ribbonMat);
  wrap1.position.y = 0.01;
  const wrap2 = new THREE.Mesh(wrap2Geo, ribbonMat);
  wrap2.position.y = 0.01;

  const bowLoopGeo = track(new THREE.TorusGeometry(0.085, 0.028, 10, 22));
  const bowLeft = new THREE.Mesh(bowLoopGeo, ribbonMat);
  bowLeft.position.set(-0.075, 0.25, 0);
  bowLeft.rotation.set(0.45, 0.3, 0.55);
  const bowRight = new THREE.Mesh(bowLoopGeo, ribbonMat);
  bowRight.position.set(0.075, 0.25, 0);
  bowRight.rotation.set(0.45, -0.3, -0.55);

  giftGroup.add(giftBox, giftLid, wrap1, wrap2, bowLeft, bowRight);
  giftGroup.position.set(-1.12, -0.28, 0.72);
  giftGroup.rotation.y = 0.42;
  root.add(giftGroup);

  // Orbiting mini 3D heart charms
  const miniHeartGeo = track(createHeartGeometry(THREE, 0.24, 0.05));
  const charms = [];
  for (let i = 0; i < 5; i += 1) {
    const mesh = new THREE.Mesh(miniHeartGeo, i % 2 === 0 ? heartMat : ribbonMat);
    const angle = (i / 5) * Math.PI * 2;
    const radius = 1.48 + (i % 2) * 0.22;
    const baseY = 0.25 + (i % 3) * 0.34;
    mesh.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
    root.add(mesh);
    charms.push({ mesh, angle, radius, baseY, speed: 0.35 + i * 0.05 });
  }

  return {
    root,
    flameGroup,
    flameLight,
    candleHitMesh,
    smokePuffs,
    charms,
    dispose() {
      for (const item of disposables) {
        if (typeof item.dispose === 'function') item.dispose();
      }
    },
  };
}

export function createCakeStage(container, options = {}) {
  const onBlowOut = typeof options.onBlowOut === 'function' ? options.onBlowOut : () => {};
  const onStatusChange = typeof options.onStatusChange === 'function' ? options.onStatusChange : () => {};
  let reducedMotion = Boolean(options.reducedMotion);

  let mode = 'loading';
  let lit = true;
  let paused = false;
  let disposed = false;
  let blowing = false;
  let blowStartTime = 0;
  let yaw = 0.28;
  let pitch = 0.14;
  let targetYaw = 0.28;
  let targetPitch = 0.14;

  // Fallback state
  let fallbackRoot = null;

  // WebGL state
  let THREE = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let cakeWorld = null;
  let rafId = 0;
  let resizeObserver = null;
  let clockStart = performance.now();

  const cleanupListeners = [];

  function setStatus(nextMode, message) {
    mode = nextMode;
    onStatusChange({ mode: nextMode, message });
  }

  function activateFallback(reasonMessage) {
    if (disposed) return 'fallback';
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;

    if (cakeWorld) {
      cakeWorld.dispose();
      cakeWorld = null;
    }
    if (renderer) {
      renderer.dispose();
      renderer = null;
    }

    container.innerHTML = buildFallbackCakeMarkup();
    fallbackRoot = container.querySelector('[data-fallback-cake]');
    const svgEl = container.querySelector('.fallback-cake-svg');
    const candleTrigger = container.querySelector('[data-candle-trigger]');
    if (!lit && fallbackRoot) {
      const flame = fallbackRoot.querySelector('[data-flame]');
      if (flame) flame.classList.add('is-extinguished');
    }

    if (candleTrigger) {
      const handleCandleActivate = (ev) => {
        ev.stopPropagation();
        if (lit && !blowing) onBlowOut();
      };
      const handleKeyDown = (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          handleCandleActivate(ev);
        }
      };
      candleTrigger.addEventListener('click', handleCandleActivate);
      candleTrigger.addEventListener('keydown', handleKeyDown);
      cleanupListeners.push(() => {
        candleTrigger.removeEventListener('click', handleCandleActivate);
        candleTrigger.removeEventListener('keydown', handleKeyDown);
      });
    }

    if (svgEl) {
      let dragging = false;
      let startX = 0;
      const onDown = (ev) => {
        dragging = true;
        startX = ev.clientX;
      };
      const onMove = (ev) => {
        if (!dragging) return;
        const dx = ev.clientX - startX;
        startX = ev.clientX;
        targetYaw += dx * 0.012;
        svgEl.style.transform = `perspective(700px) rotateY(${Math.max(-20, Math.min(20, targetYaw * 18))}deg)`;
      };
      const onUp = () => {
        dragging = false;
      };
      svgEl.addEventListener('pointerdown', onDown);
      svgEl.addEventListener('pointermove', onMove);
      svgEl.addEventListener('pointerup', onUp);
      svgEl.addEventListener('pointercancel', onUp);
      cleanupListeners.push(() => {
        svgEl.removeEventListener('pointerdown', onDown);
        svgEl.removeEventListener('pointermove', onMove);
        svgEl.removeEventListener('pointerup', onUp);
        svgEl.removeEventListener('pointercancel', onUp);
      });
    }

    setStatus('fallback', reasonMessage);
    return 'fallback';
  }

  function renderFrame(now) {
    if (disposed || paused || mode !== 'webgl' || !renderer || !scene || !camera || !cakeWorld) {
      return;
    }
    rafId = requestAnimationFrame(renderFrame);

    const elapsed = (now - clockStart) * 0.001;
    if (!reducedMotion) {
      targetYaw += 0.0025;
    }

    yaw += (targetYaw - yaw) * 0.12;
    pitch += (targetPitch - pitch) * 0.12;
    cakeWorld.root.rotation.y = yaw;
    cakeWorld.root.rotation.x = pitch;

    // Gentle orbit for 3D mini hearts
    for (const charm of cakeWorld.charms) {
      const a = reducedMotion ? charm.angle : charm.angle + elapsed * charm.speed;
      charm.mesh.position.x = Math.cos(a) * charm.radius;
      charm.mesh.position.z = Math.sin(a) * charm.radius;
      charm.mesh.position.y = charm.baseY + (reducedMotion ? 0 : Math.sin(elapsed * 2.1 + charm.angle) * 0.09);
      charm.mesh.rotation.y = -a + Math.PI * 0.5;
    }

    // Candle flame flicker (gentle pulse even under reducedMotion)
    if (lit && !blowing) {
      const flicker = reducedMotion
        ? 0.97 + Math.sin(elapsed * 4.5) * 0.03
        : 0.94 + Math.sin(elapsed * 11.5) * 0.06 + Math.cos(elapsed * 17.3) * 0.04;
      cakeWorld.flameGroup.visible = true;
      cakeWorld.flameGroup.scale.set(flicker, 0.96 + Math.sin(elapsed * (reducedMotion ? 3.5 : 8.4)) * 0.06, flicker);
      cakeWorld.flameGroup.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 6.2) * 0.07;
      cakeWorld.flameLight.intensity = 2.05 + flicker * 0.35;
    }

    // Blowout smoke animation
    if (blowing) {
      const blowSec = (now - blowStartTime) * 0.001;
      const flameFade = Math.max(0, 1 - blowSec / 0.28);
      if (flameFade > 0) {
        cakeWorld.flameGroup.visible = true;
        cakeWorld.flameGroup.scale.setScalar(flameFade);
        cakeWorld.flameLight.intensity = 2.2 * flameFade;
      } else {
        cakeWorld.flameGroup.visible = false;
        cakeWorld.flameLight.intensity = 0;
      }

      for (const puff of cakeWorld.smokePuffs) {
        const localT = blowSec - puff.delay;
        if (localT <= 0 || localT >= 0.95) {
          puff.mat.opacity = 0;
        } else {
          const progress = localT / 0.95;
          puff.mesh.position.set(
            puff.offsetX + Math.sin(progress * 6) * 0.04,
            progress * 0.72,
            puff.offsetZ,
          );
          puff.mesh.scale.setScalar(0.65 + progress * 1.45);
          puff.mat.opacity = Math.sin(progress * Math.PI) * 0.55;
        }
      }
    }

    renderer.render(scene, camera);
  }

  function resizeRenderer() {
    if (!renderer || !camera || mode !== 'webgl') return;
    const width = Math.max(240, container.clientWidth);
    const height = Math.max(240, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  async function init() {
    setStatus('loading', 'Menyiapkan kue ulang tahun untuk Lily...');
    if (!isWebGLAvailable()) {
      return activateFallback('Tampilan kue interaktif siap ditiup.');
    }

    try {
      THREE = await loadThreeWithTimeout(THREE_CDN_URL, IMPORT_TIMEOUT_MS);
      if (disposed) return 'fallback';

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const canvas = renderer.domElement;
      canvas.className = 'cake-canvas';
      canvas.setAttribute('aria-label', 'Model kue ulang tahun pink 3D interaktif');
      canvas.setAttribute('role', 'img');
      canvas.tabIndex = 0;

      const handleContextLost = (ev) => {
        ev.preventDefault();
        activateFallback('Tampilan beralih ke ilustrasi kue interaktif.');
      };
      canvas.addEventListener('webglcontextlost', handleContextLost);
      cleanupListeners.push(() => canvas.removeEventListener('webglcontextlost', handleContextLost));

      container.innerHTML = '';
      container.appendChild(canvas);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(38, Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight), 0.1, 30);
      camera.position.set(0, 1.45, 5.1);
      camera.lookAt(0, 0.25, 0);

      const hemiLight = new THREE.HemisphereLight(0xfff4f8, 0xd48da8, 1.45);
      const keyLight = new THREE.DirectionalLight(0xfff8f1, 1.45);
      keyLight.position.set(3.2, 5.2, 4.1);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(512, 512);
      keyLight.shadow.bias = -0.001;

      const rimLight = new THREE.DirectionalLight(0xffb5cf, 0.78);
      rimLight.position.set(-3.8, 2.2, -3.1);

      scene.add(hemiLight, keyLight, rimLight);

      cakeWorld = buildProceduralCakeScene(THREE);
      cakeWorld.flameGroup.visible = lit && !blowing;
      cakeWorld.flameLight.intensity = lit && !blowing ? 2.3 : 0;
      scene.add(cakeWorld.root);

      // Pointer drag orbit + direct tap on candle
      const raycaster = new THREE.Raycaster();
      const pointerVec = new THREE.Vector2();
      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let lastX = 0;
      let lastY = 0;
      let movedDistance = 0;

      const onPointerDown = (ev) => {
        if (isDragging) return;
        isDragging = true;
        movedDistance = 0;
        dragStartX = ev.clientX;
        dragStartY = ev.clientY;
        lastX = ev.clientX;
        lastY = ev.clientY;
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore environments without pointer capture support
        }
      };

      const onPointerMove = (ev) => {
        if (!isDragging) return;
        const dx = ev.clientX - lastX;
        const dy = ev.clientY - lastY;
        lastX = ev.clientX;
        lastY = ev.clientY;
        movedDistance = Math.hypot(ev.clientX - dragStartX, ev.clientY - dragStartY);
        targetYaw += dx * 0.011;
        targetPitch = clampPitch(targetPitch + dy * 0.007);
      };

      const onPointerUp = (ev) => {
        if (!isDragging) return;
        isDragging = false;
        try {
          if (canvas.hasPointerCapture(ev.pointerId)) {
            canvas.releasePointerCapture(ev.pointerId);
          }
        } catch {
          // Ignore
        }
        if (movedDistance < 6 && lit && !blowing) {
          const rect = canvas.getBoundingClientRect();
          pointerVec.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
          pointerVec.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerVec, camera);
          const hits = raycaster.intersectObject(cakeWorld.candleHitMesh, false);
          if (hits.length > 0) {
            onBlowOut();
          }
        }
      };

      const onCanvasKeyDown = (ev) => {
        if (ev.key === 'ArrowLeft') {
          ev.preventDefault();
          rotateBy(-0.4);
        } else if (ev.key === 'ArrowRight') {
          ev.preventDefault();
          rotateBy(0.4);
        }
      };

      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointercancel', onPointerUp);
      canvas.addEventListener('keydown', onCanvasKeyDown);
      cleanupListeners.push(() => {
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerUp);
        canvas.removeEventListener('keydown', onCanvasKeyDown);
      });

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => resizeRenderer());
        resizeObserver.observe(container);
      }

      resizeRenderer();
      setStatus('webgl', 'Kue 3D siap. Geser untuk memutar atau ketuk lilinnya.');
      clockStart = performance.now();
      renderer.render(scene, camera);
      if (!paused) {
        rafId = requestAnimationFrame(renderFrame);
      }
      return 'webgl';
    } catch {
      return activateFallback('Tampilan kue interaktif siap ditiup.');
    }
  }

  function rotateBy(deltaRad) {
    targetYaw += deltaRad;
    if (mode === 'fallback' && fallbackRoot) {
      const svgEl = fallbackRoot.querySelector('.fallback-cake-svg');
      if (svgEl) {
        svgEl.style.transform = `perspective(700px) rotateY(${Math.max(-20, Math.min(20, targetYaw * 18))}deg)`;
      }
    }
  }

  async function blowOut() {
    if (!lit || blowing) return;
    blowing = true;
    blowStartTime = performance.now();

    if (mode === 'fallback' && fallbackRoot) {
      const flame = fallbackRoot.querySelector('[data-flame]');
      const smoke = fallbackRoot.querySelector('[data-smoke]');
      if (flame) flame.classList.add('is-extinguished');
      if (smoke) smoke.classList.add('is-rising');
    }

    const waitMs = reducedMotion ? 280 : 820;
    await new Promise((resolve) => setTimeout(resolve, waitMs));
    lit = false;
    blowing = false;
  }

  function relight() {
    lit = true;
    blowing = false;
    if (mode === 'webgl' && cakeWorld) {
      cakeWorld.flameGroup.visible = true;
      cakeWorld.flameGroup.scale.setScalar(1);
      cakeWorld.flameLight.intensity = 2.3;
      for (const puff of cakeWorld.smokePuffs) {
        puff.mat.opacity = 0;
      }
    } else if (mode === 'fallback' && fallbackRoot) {
      const flame = fallbackRoot.querySelector('[data-flame]');
      const smoke = fallbackRoot.querySelector('[data-smoke]');
      if (flame) flame.classList.remove('is-extinguished');
      if (smoke) smoke.classList.remove('is-rising');
    }
  }

  function pause() {
    paused = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function resume() {
    if (disposed) return;
    if (!paused) return;
    paused = false;
    if (mode === 'webgl' && !rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function setReducedMotion(value) {
    reducedMotion = Boolean(value);
  }

  function dispose() {
    disposed = true;
    pause();
    for (const off of cleanupListeners) off();
    cleanupListeners.length = 0;
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    if (cakeWorld) {
      cakeWorld.dispose();
      cakeWorld = null;
    }
    if (renderer) {
      renderer.dispose();
      renderer = null;
    }
  }

  return {
    init,
    rotateBy,
    blowOut,
    relight,
    pause,
    resume,
    setReducedMotion,
    dispose,
  };
}
