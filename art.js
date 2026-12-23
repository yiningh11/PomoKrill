// Two-ink "riso" print: every pixel either gets ink or doesn't, and where pink and blue overlap they multiply.
const Art = (() => {
  const W = 276, H = 300, N = W * H, noise = new Float32Array(N);
  let seed = 7;
  for (let i = 0; i < N; i++) { seed = (seed * 16807) % 2147483647; noise[i] = seed / 2147483647; }
  const PAPER = [255, 253, 246], PINK = [255, 140, 203], BLUE = [82, 142, 232];
  const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const scenes = {
    // The pink sun sinks behind the blue hill as the session runs down.
    focus(x, y, p) {
      const sy = 112 + p * 136, d = Math.hypot(x - 138, y - sy);
      const hill = 218 - 34 * Math.exp(-((x - 74) ** 2) / 4200) + 14 * Math.sin(x / 48);
      return [smooth(76, 66, d) * (0.92 - 0.3 * smooth(-60, 70, y - sy)), smooth(hill - 12, hill + 34, y) * 0.86];
    },
    list(x, y) {
      const hill = 262 + 16 * Math.sin(x / 60 + 2);
      return [smooth(96, 20, Math.hypot(x - 268, y - 4)) * 0.8, smooth(hill - 14, hill + 40, y) * 0.8];
    },
    break(x, y) {
      const hill = 258 - 14 * Math.sin(x / 55);
      return [smooth(hill - 26, hill + 30, y) * 0.85, smooth(90, 10, Math.hypot(x - 280, (y + 6) * 1.2)) * 0.3];
    }
  };
  return function draw(canvas, scene, p) {
    canvas.width = W; canvas.height = H;
    const g = canvas.getContext('2d'), im = g.createImageData(W, H), px = im.data, f = scenes[scene];
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
      const [pink, blue] = f(x, y, p), a = noise[i] < pink, b = noise[(i + 9173) % N] < blue, o = i * 4;
      const grain = 1 - noise[(i + 4001) % N] * 0.025;
      for (let c = 0; c < 3; c++) {
        let v = PAPER[c] * grain;
        if (a) v *= PINK[c] / 255;
        if (b) v *= BLUE[c] / 255;
        px[o + c] = v;
      }
      px[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  };
})();
