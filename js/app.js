import { createIconElement } from './icons.js';
import { MusicBoxAudio } from './audio.js';
import { createCakeStage } from './cake3d.js';
import { CelebrationCanvas } from './fireworks.js';

const HUG_STORAGE_KEY = 'happybirthday_lily_hugs_v1';

export function createInitialState(initialHugs = 0) {
  return {
    view: 'cover',
    theme: 'senja',
    hugCount: Number.isFinite(initialHugs) && initialHugs >= 0 ? initialHugs : 0,
  };
}

export function transitionState(state, action) {
  switch (action.type) {
    case 'OPEN_ENVELOPE':
      if (state.view !== 'cover') return state;
      return { ...state, view: 'cake' };
    case 'BLOW_CANDLE':
      if (state.view !== 'cake') return state;
      return { ...state, view: 'transitioning' };
    case 'FINISH_CELEBRATION':
      if (state.view !== 'transitioning') return state;
      return { ...state, view: 'letter', theme: 'malam' };
    case 'RELIGHT_CAKE':
      if (state.view !== 'letter') return state;
      return { ...state, view: 'cake', theme: 'senja' };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'senja' ? 'malam' : 'senja' };
    case 'SEND_HUG':
      return { ...state, hugCount: state.hugCount + 1 };
    default:
      return state;
  }
}

export function getBrowserStorage(win = typeof window !== 'undefined' ? window : null) {
  try {
    return win ? win.localStorage : null;
  } catch {
    return null;
  }
}

export function createSafeStorage(storageRef) {
  let activeStore = storageRef;
  let memoryCount = 0;

  function getHugCount() {
    try {
      if (!activeStore) return memoryCount;
      const raw = activeStore.getItem(HUG_STORAGE_KEY);
      const parsed = Number.parseInt(raw || '0', 10);
      if (Number.isFinite(parsed) && parsed >= 0) {
        memoryCount = Math.max(memoryCount, parsed);
      }
      return memoryCount;
    } catch {
      activeStore = null;
      return memoryCount;
    }
  }

  function incrementHugCount() {
    const next = getHugCount() + 1;
    memoryCount = next;
    try {
      if (activeStore) {
        activeStore.setItem(HUG_STORAGE_KEY, String(next));
      }
    } catch {
      activeStore = null;
    }
    return next;
  }

  return { getHugCount, incrementHugCount };
}

function hydrateIcons(root) {
  const placeholders = root.querySelectorAll('[data-icon]');
  for (const el of placeholders) {
    const name = el.getAttribute('data-icon');
    el.innerHTML = '';
    el.appendChild(createIconElement(name, { size: 20 }));
  }
}

function setIconSlot(buttonEl, iconName) {
  const slot = buttonEl.querySelector('[data-icon]');
  if (!slot) return;
  slot.setAttribute('data-icon', iconName);
  slot.innerHTML = '';
  slot.appendChild(createIconElement(iconName, { size: 20 }));
}

function bootstrap() {
  const storage = createSafeStorage(getBrowserStorage());
  let state = createInitialState(storage.getHugCount());

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedQuery.matches;

  const fireworksCanvasEl = document.getElementById('fireworks-canvas');
  const fireworks = new CelebrationCanvas(fireworksCanvasEl, { reducedMotion });
  const audio = new MusicBoxAudio();

  const viewCover = document.getElementById('view-cover');
  const viewCake = document.getElementById('view-cake');
  const viewLetter = document.getElementById('view-letter');
  const envelopeCard = document.getElementById('envelope-card');

  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const blowCandleBtn = document.getElementById('blow-candle-btn');
  const rotateLeftBtn = document.getElementById('rotate-left-btn');
  const rotateRightBtn = document.getElementById('rotate-right-btn');
  const sendHugBtn = document.getElementById('send-hug-btn');
  const relightCakeBtn = document.getElementById('relight-cake-btn');

  const cakeStageEl = document.getElementById('cake-stage');
  const cakeStatusEl = document.getElementById('cake-status');
  const cakeHeadingEl = document.getElementById('cake-heading');
  const letterHeadingEl = document.getElementById('letter-heading');
  const hugCounterEl = document.getElementById('hug-counter-text');

  const wishCards = Array.from(document.querySelectorAll('[data-wish-card]'));

  hydrateIcons(document);

  let cakeStage = null;
  let cakeInitialized = false;

  function renderTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    fireworks.setTheme(state.theme);
    const isNight = state.theme === 'malam';
    themeToggleBtn.setAttribute('aria-pressed', String(isNight));
    themeToggleBtn.setAttribute(
      'aria-label',
      isNight ? 'Ganti ke mode senja merah muda' : 'Ganti ke mode malam kembang api',
    );
    const label = themeToggleBtn.querySelector('.utility-btn__label');
    if (label) label.textContent = isNight ? 'Mode Senja' : 'Mode Malam';
    setIconSlot(themeToggleBtn, isNight ? 'sunTwilight' : 'moonNight');
  }

  function renderAudioButton() {
    const playing = audio.isPlaying();
    audioToggleBtn.setAttribute('aria-pressed', String(playing));
    audioToggleBtn.setAttribute(
      'aria-label',
      playing ? 'Matikan musik kotak musik' : 'Putar musik kotak musik',
    );
    const label = audioToggleBtn.querySelector('.utility-btn__label');
    if (label) label.textContent = playing ? 'Musik Nyala' : 'Putar Musik';
    setIconSlot(audioToggleBtn, playing ? 'musicNote' : 'musicOff');
  }

  function renderHugCounter() {
    hugCounterEl.textContent = `Pelukan tersimpan untuk Bub: ${state.hugCount}`;
  }

  function showOnlyView(targetViewName) {
    const map = {
      cover: viewCover,
      cake: viewCake,
      transitioning: viewCake,
      letter: viewLetter,
    };
    const activeSection = map[targetViewName];
    for (const section of [viewCover, viewCake, viewLetter]) {
      const isMatch = section === activeSection;
      section.hidden = !isMatch;
      section.classList.toggle('is-active', isMatch);
    }
  }

  async function ensureCakeStageReady() {
    if (cakeInitialized) {
      cakeStage?.resume();
      return;
    }
    cakeInitialized = true;
    cakeStage = createCakeStage(cakeStageEl, {
      reducedMotion,
      onBlowOut: () => handleBlowCandle(),
      onStatusChange: ({ message }) => {
        if (cakeStatusEl) cakeStatusEl.textContent = message;
      },
    });
    await cakeStage.init();
  }

  async function handleOpenEnvelope() {
    if (state.view !== 'cover') return;
    openEnvelopeBtn.disabled = true;
    envelopeCard.classList.add('is-opening');

    audio
      .unlockAndPlay()
      .then(() => {
        audio.playSfx('open');
        renderAudioButton();
      })
      .catch(() => {});

    const delayMs = reducedMotion ? 140 : 400;
    await new Promise((resolve) => setTimeout(resolve, delayMs));

    state = transitionState(state, { type: 'OPEN_ENVELOPE' });
    showOnlyView(state.view);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    cakeHeadingEl.focus({ preventScroll: true });
    await ensureCakeStageReady();
  }

  async function handleBlowCandle() {
    if (state.view !== 'cake') return;
    state = transitionState(state, { type: 'BLOW_CANDLE' });
    blowCandleBtn.setAttribute('aria-busy', 'true');
    blowCandleBtn.disabled = true;

    audio.playSfx('blow');
    if (cakeStage) {
      await cakeStage.blowOut();
    }

    state = transitionState(state, { type: 'FINISH_CELEBRATION' });
    renderTheme();
    fireworks.startCelebration();
    cakeStage?.pause();

    showOnlyView(state.view);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    blowCandleBtn.removeAttribute('aria-busy');
    blowCandleBtn.disabled = false;
    letterHeadingEl.focus({ preventScroll: true });
  }

  function handleRelightCake() {
    if (state.view !== 'letter') return;
    state = transitionState(state, { type: 'RELIGHT_CAKE' });
    fireworks.stopCelebration();
    renderTheme();
    showOnlyView(state.view);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    cakeStage?.relight();
    cakeStage?.resume();
    cakeHeadingEl.focus({ preventScroll: true });
  }

  function handleToggleWish(cardBtn) {
    const expanded = cardBtn.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !expanded;
    cardBtn.setAttribute('aria-expanded', String(nextExpanded));
    const body = cardBtn.querySelector('.wish-card__body');
    const stateLabel = cardBtn.querySelector('[data-wish-state]');
    if (body) body.hidden = !nextExpanded;
    if (stateLabel) stateLabel.textContent = nextExpanded ? 'Tutup' : 'Buka';
    if (nextExpanded) audio.playSfx('wish');
  }

  openEnvelopeBtn.addEventListener('click', handleOpenEnvelope);
  blowCandleBtn.addEventListener('click', handleBlowCandle);
  relightCakeBtn.addEventListener('click', handleRelightCake);

  rotateLeftBtn.addEventListener('click', () => {
    cakeStage?.rotateBy(-0.55);
  });

  rotateRightBtn.addEventListener('click', () => {
    cakeStage?.rotateBy(0.55);
  });

  audioToggleBtn.addEventListener('click', async () => {
    await audio.toggle();
    renderAudioButton();
  });

  themeToggleBtn.addEventListener('click', () => {
    state = transitionState(state, { type: 'TOGGLE_THEME' });
    if (state.theme === 'senja') {
      fireworks.stopCelebration();
    }
    renderTheme();
    if (state.theme === 'malam') {
      fireworks.startCelebration();
    }
  });

  sendHugBtn.addEventListener('click', () => {
    const nextCount = storage.incrementHugCount();
    state = { ...transitionState(state, { type: 'SEND_HUG' }), hugCount: nextCount };
    renderHugCounter();
    audio.playSfx('hug');
    const rect = sendHugBtn.getBoundingClientRect();
    fireworks.emitHugHearts(rect.left + rect.width * 0.5, rect.top + 8);
  });

  for (const cardBtn of wishCards) {
    cardBtn.addEventListener('click', () => handleToggleWish(cardBtn));
  }

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && state.view === 'letter') {
      for (const cardBtn of wishCards) {
        if (cardBtn.getAttribute('aria-expanded') === 'true') {
          cardBtn.setAttribute('aria-expanded', 'false');
          const body = cardBtn.querySelector('.wish-card__body');
          const stateLabel = cardBtn.querySelector('[data-wish-state]');
          if (body) body.hidden = true;
          if (stateLabel) stateLabel.textContent = 'Buka';
        }
      }
    }
  });

  reducedQuery.addEventListener('change', (ev) => {
    reducedMotion = ev.matches;
    fireworks.setReducedMotion(reducedMotion);
    cakeStage?.setReducedMotion(reducedMotion);
  });

  renderTheme();
  renderAudioButton();
  renderHugCounter();
  showOnlyView(state.view);
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
}
