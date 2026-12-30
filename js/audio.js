const NOTE_FREQS = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
};

// Gentle celesta sequence: Happy Birthday motif in F major + calm New Year chime cadence.
const MELODY_SEQUENCE = [
  ['C4', 0.36], ['C4', 0.24], ['D4', 0.56], ['C4', 0.56], ['F4', 0.56], ['E4', 1.0],
  ['C4', 0.36], ['C4', 0.24], ['D4', 0.56], ['C4', 0.56], ['G4', 0.56], ['F4', 1.0],
  ['C4', 0.36], ['C4', 0.24], ['C5', 0.56], ['A4', 0.56], ['F4', 0.56], ['E4', 0.56], ['D4', 0.92],
  ['Bb4', 0.36], ['Bb4', 0.24], ['A4', 0.56], ['F4', 0.56], ['G4', 0.56], ['F4', 1.15],
  ['C4', 0.45], ['F4', 0.45], ['A4', 0.45], ['C5', 0.72], ['A4', 0.45], ['F4', 1.05],
];

export class MusicBoxAudio {
  #ctx = null;
  #masterGain = null;
  #playing = false;
  #desiredPlaying = false;
  #muted = false;
  #stepIndex = 0;
  #timerId = null;

  isSupported() {
    if (typeof window === 'undefined') return false;
    return Boolean(window.AudioContext || window.webkitAudioContext);
  }

  isPlaying() {
    return this.#playing && !this.#muted && this.#ctx?.state === 'running';
  }

  async #ensureContext() {
    if (!this.isSupported()) return null;
    if (!this.#ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      this.#ctx = new AudioCtor();
      this.#masterGain = this.#ctx.createGain();
      this.#masterGain.gain.value = 0.26;
      this.#masterGain.connect(this.#ctx.destination);
    }
    if (this.#ctx.state === 'suspended') {
      let timerId;
      try {
        await Promise.race([
          this.#ctx.resume(),
          new Promise((resolve) => {
            timerId = setTimeout(resolve, 200);
          }),
        ]);
      } finally {
        clearTimeout(timerId);
      }
    }
    if (this.#ctx.state !== 'running') {
      return null;
    }
    return this.#ctx;
  }

  #playBellTone(freq, startTime, duration, volume = 0.32) {
    if (!this.#ctx || this.#ctx.state !== 'running' || !this.#masterGain) return;
    const osc = this.#ctx.createOscillator();
    const overtone = this.#ctx.createOscillator();
    const noteGain = this.#ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.#ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.15);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.#masterGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration * 1.25);
    overtone.stop(startTime + duration * 1.25);
  }

  #scheduleNextNote() {
    if (!this.#playing || this.#muted || !this.#ctx || this.#ctx.state !== 'running') return;
    const [noteName, beatsSec] = MELODY_SEQUENCE[this.#stepIndex];
    const freq = NOTE_FREQS[noteName];
    if (freq) {
      this.#playBellTone(freq, this.#ctx.currentTime + 0.03, beatsSec * 1.1, 0.28);
    }
    this.#stepIndex = (this.#stepIndex + 1) % MELODY_SEQUENCE.length;
    this.#timerId = setTimeout(() => this.#scheduleNextNote(), Math.round(beatsSec * 1000));
  }

  async unlockAndPlay() {
    this.#desiredPlaying = true;
    this.#muted = false;
    try {
      const ctx = await this.#ensureContext();
      if (!ctx || !this.#desiredPlaying || this.#muted) {
        this.#playing = false;
        this.#desiredPlaying = false;
        return false;
      }
      if (!this.#playing) {
        this.#playing = true;
        this.#scheduleNextNote();
      }
      return true;
    } catch {
      this.#playing = false;
      this.#desiredPlaying = false;
      return false;
    }
  }

  async toggle() {
    if (!this.isSupported()) return false;
    if (this.#desiredPlaying || this.isPlaying()) {
      this.#desiredPlaying = false;
      this.#muted = true;
      this.#playing = false;
      if (this.#timerId) {
        clearTimeout(this.#timerId);
        this.#timerId = null;
      }
      return false;
    }
    return this.unlockAndPlay();
  }

  playSfx(kind) {
    if (!this.isSupported() || this.#muted) return;
    this.#ensureContext()
      .then((ctx) => {
        if (!ctx || this.#muted) return;
        const now = ctx.currentTime + 0.01;
        if (kind === 'open') {
          this.#playBellTone(NOTE_FREQS.F4, now, 0.35, 0.22);
          this.#playBellTone(NOTE_FREQS.A4, now + 0.09, 0.4, 0.24);
          this.#playBellTone(NOTE_FREQS.C5, now + 0.18, 0.55, 0.26);
        } else if (kind === 'blow') {
          this.#playBellTone(NOTE_FREQS.C5, now, 0.3, 0.2);
          this.#playBellTone(NOTE_FREQS.G4, now + 0.08, 0.35, 0.18);
          this.#playBellTone(NOTE_FREQS.F4, now + 0.16, 0.55, 0.24);
        } else if (kind === 'wish') {
          this.#playBellTone(NOTE_FREQS.A4, now, 0.26, 0.2);
          this.#playBellTone(NOTE_FREQS.C5, now + 0.08, 0.35, 0.22);
        } else if (kind === 'hug') {
          this.#playBellTone(NOTE_FREQS.F4, now, 0.32, 0.22);
          this.#playBellTone(NOTE_FREQS.C5, now + 0.04, 0.42, 0.24);
        }
      })
      .catch(() => {});
  }

  dispose() {
    this.#playing = false;
    if (this.#timerId) {
      clearTimeout(this.#timerId);
      this.#timerId = null;
    }
    if (this.#ctx && typeof this.#ctx.close === 'function') {
      this.#ctx.close().catch(() => {});
    }
    this.#ctx = null;
    this.#masterGain = null;
  }
}
