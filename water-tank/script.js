function computeWater(heights) {
  const n = heights.length;
  if (n === 0) return { water: [], total: 0 };

  const left = new Array(n);
  const right = new Array(n);
  left[0] = heights[0];
  for (let i = 1; i < n; i++) left[i] = Math.max(left[i - 1], heights[i]);
  right[n - 1] = heights[n - 1];
  for (let i = n - 2; i >= 0; i--) right[i] = Math.max(right[i + 1], heights[i]);

  let total = 0;
  const water = heights.map((h, i) => {
    const w = Math.max(0, Math.min(left[i], right[i]) - h);
    total += w;
    return w;
  });

  return { water, total };
}

function draw(heights) {
  const { water, total } = computeWater(heights);
  const n = heights.length;
  const maxH = Math.max(...heights, 1);
  const CELL = 40;
  const NS = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', n * CELL);
  svg.setAttribute('height', maxH * CELL);

  for (let col = 0; col < n; col++) {
    for (let row = 0; row < maxH; row++) {
      const fromBottom = maxH - 1 - row;
      let fill = '#fff';
      if (fromBottom < heights[col]) fill = '#FFD700';
      else if (fromBottom < heights[col] + water[col]) fill = '#4FC3F7';

      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', col * CELL);
      rect.setAttribute('y', row * CELL);
      rect.setAttribute('width', CELL);
      rect.setAttribute('height', CELL);
      rect.setAttribute('fill', fill);
      rect.setAttribute('stroke', '#ccc');
      rect.setAttribute('stroke-width', '0.5');
      svg.appendChild(rect);
    }
  }

  document.getElementById('result').textContent = `Output: ${total} Units`;
  const viz = document.getElementById('viz');
  viz.textContent = '';
  viz.appendChild(svg);
}

function run() {
  const raw = document.getElementById('input').value.trim();
  const heights = raw.split(',').map(s => parseInt(s.trim(), 10));
  if (heights.some(isNaN) || heights.some(h => h < 0)) {
    document.getElementById('result').textContent = 'Invalid input';
    document.getElementById('viz').textContent = '';
    return;
  }
  draw(heights);
}

document.getElementById('btn').addEventListener('click', run);
document.getElementById('input').addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
run();
