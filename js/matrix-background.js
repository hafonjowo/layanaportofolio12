// ==========================================================================
// Matrix Upward Rain Background Effect ("layana balin santoso")
// Positioned at the very back layer with 30% faded opacity
// ==========================================================================

(function () {
  const canvas = document.getElementById('matrix-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const phrase = 'layana balin santoso   ';
  const fontSize = 15;
  const colSpacing = 28;

  let width = 0;
  let height = 0;
  let columns = 0;
  let drops = [];

  // Theme-matched neon palette (Cyan & Violet)
  const streamColors = [
    '#00f5ff',
    '#38bdf8',
    '#8b5cf6',
    '#a78bfa',
    '#06b6d4'
  ];

  function getCharAt(row, phaseOffset) {
    const idx = (((row + phaseOffset) % phrase.length) + phrase.length) % phrase.length;
    return phrase.charAt(idx);
  }

  function initColumns() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    columns = Math.ceil(width / colSpacing);
    const maxRows = Math.ceil(height / fontSize);

    drops = [];
    for (let i = 0; i < columns; i++) {
      drops.push({
        y: Math.floor(Math.random() * (maxRows + 20)),
        phaseOffset: Math.floor(Math.random() * phrase.length),
        color: streamColors[i % streamColors.length],
        speedStep: Math.random() > 0.35 ? 1 : 2,
        tickOffset: Math.floor(Math.random() * 4)
      });
    }
  }

  initColumns();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(initColumns, 150);
  });

  let lastTime = 0;
  let frameCount = 0;
  const frameInterval = 60; // Smooth upward matrix cadence

  function draw(timestamp) {
    requestAnimationFrame(draw);

    if (timestamp - lastTime < frameInterval) return;
    lastTime = timestamp;
    frameCount++;

    // Fade existing trails cleanly to transparent (no muddy residue)
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    ctx.font = `600 ${fontSize}px "Fira Code", monospace`;
    ctx.textAlign = 'center';

    const maxRows = Math.ceil(height / fontSize);

    for (let i = 0; i < drops.length; i++) {
      const col = drops[i];
      if ((frameCount + col.tickOffset) % col.speedStep !== 0) continue;

      const x = i * colSpacing + colSpacing / 2;
      const yPos = col.y * fontSize;

      // Deterministic character so top-to-bottom always reads "layana balin santoso"
      const headChar = getCharAt(col.y, col.phaseOffset);
      const trailChar = getCharAt(col.y + 1, col.phaseOffset);

      // Tint the character right below the head in the column's neon color
      if (trailChar.trim() !== '') {
        ctx.clearRect(x - colSpacing / 2, (col.y + 1) * fontSize - fontSize + 2, colSpacing, fontSize);
        ctx.fillStyle = col.color;
        ctx.fillText(trailChar, x, (col.y + 1) * fontSize);
      }

      // Draw leading head character brighter at the top of the upward stream
      if (headChar.trim() !== '') {
        ctx.fillStyle = '#f0f9ff';
        ctx.fillText(headChar, x, yPos);
      }

      // Move UPWARDS
      col.y -= 1;

      // Reset to bottom once it passes the top edge
      if (col.y * fontSize < -fontSize) {
        if (Math.random() > 0.25) {
          col.y = maxRows + Math.floor(Math.random() * 12);
          col.phaseOffset = Math.floor(Math.random() * phrase.length);
        }
      }
    }
  }

  requestAnimationFrame(draw);
})();
