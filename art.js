// Aged-paper texture. It is printed once on a see-through canvas above the note, so the paper picks up
// grain and fibers and the ink picks up small gaps, like an old print. The drawings are in art/*.svg.
const Art = (() => {
  const W = 276, H = 300;
  return function draw(canvas) {
    const scale = Math.min(2, Math.max(1, window.devicePixelRatio || 1)), w = Math.round(W * scale), h = Math.round(H * scale);
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    canvas.width = w; canvas.height = h;
    const g = canvas.getContext('2d'), im = g.createImageData(w, h), px = im.data;
    for (let o = 0; o < px.length; o += 4) {
      const dark = rand() < 0.5, c = dark ? [88, 66, 38] : [255, 250, 238];
      px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2];
      px[o + 3] = rand() ** 2 * (dark ? 26 : 34);
    }
    g.putImageData(im, 0, 0);
    g.scale(scale, scale); g.lineCap = 'round';
    for (let i = 0; i < 120; i++) { // paper fibers
      const x = rand() * W, y = rand() * H, a = rand() * 6.3, l = 3 + rand() * 7, b = a + (rand() - 0.5) * 1.6;
      g.strokeStyle = `rgb(98 76 46 / ${0.06 + rand() * 0.1})`; g.lineWidth = 0.35 + rand() * 0.3;
      g.beginPath(); g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2, x + Math.cos(b) * l, y + Math.sin(b) * l); g.stroke();
    }
    for (let i = 0; i < 420; i++) { // spots where the ink didn't take
      g.fillStyle = `rgb(252 246 234 / ${0.25 + rand() * 0.45})`;
      g.beginPath(); g.arc(rand() * W, rand() * H, 0.2 + rand() * 0.4, 0, 6.3); g.fill();
    }
  };
})();
