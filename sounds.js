// Placeholder paper sounds made in code. To use recordings, replace the body of
// each function with: new Audio('sounds/flip-1.mp3').play()
const Sounds = (() => {
  let ac;
  const ctx = () => { ac = ac || new AudioContext(); ac.resume(); return ac; };
  const vary = (n, by = 0.12) => n * (1 - by + Math.random() * by * 2);
  function rustle(len, from, to, vol, wait = 0) {
    const c = ctx(), n = Math.floor(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0);
    let crackle = 1;
    for (let i = 0; i < n; i++) {
      if (i % 180 === 0) crackle = 0.35 + Math.random() * 0.65;
      x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n) * crackle;
    }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + wait;
    s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.7; g.gain.value = vol;
    f.frequency.setValueAtTime(vary(from), t); f.frequency.linearRampToValueAtTime(vary(to), t + len);
    s.connect(f).connect(g).connect(c.destination); s.start(t);
  }
  return {
    flip() { rustle(vary(0.26), 900, 3600, 0.32); rustle(0.07, 500, 250, 0.35, 0.24); },
    pencil() { [0, 0.09, 0.18].forEach(w => rustle(0.08, 2600, 3800, 0.22, w)); },
    strike() { rustle(vary(0.2), 2400, 4200, 0.28); },
    erase() { [0, 0.11, 0.22].forEach(w => rustle(0.1, 700, 1100, 0.3, w)); },
    bell() {
      const c = ctx(), t = c.currentTime;
      [[1318, 0.16], [2637, 0.05], [3951, 0.02]].forEach(([hz, v]) => {
        const o = c.createOscillator(), g = c.createGain(); o.frequency.value = hz;
        g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 1.6);
        o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1.6);
      });
    }
  };
})();
