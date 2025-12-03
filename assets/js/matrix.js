
// MATRIX RAIN ENGINE — BALANCED MODE
const matrixCanvas = document.getElementById('matrix-canvas');
const mtx = matrixCanvas.getContext('2d');

function sizeMatrixCanvas() {
  matrixCanvas.width = window.innerWidth;
  matrixCanvas.height = window.innerHeight;
}
window.addEventListener('resize', sizeMatrixCanvas);
sizeMatrixCanvas();

// Glyph sets
const egyptian = '𓀀𓁐𓂀𓃾𓅓𓆑𓇋𓈖𓋴𓍿𓊹𓏏';
const triangles = '△▽▲▼◢◣◤◥';
const alien = 'ᚠᚢᚦᚨᚱᚲᚷᚹᛃᛇᛈᛉᛒᛖᛗ';
const zim = '!?#※✶✺✦✧¤✱✴';

const glyphPool = (egyptian + triangles + alien + zim).split('');
const eyeGlyph = '𓂀';

const columnWidth = 18;
let columns = [];

function initColumns() {
  const cols = Math.ceil(matrixCanvas.width / columnWidth);
  columns = [];
  for (let i = 0; i < cols; i++) {
    columns.push({
      x: i * columnWidth,
      y: Math.random() * matrixCanvas.height,
      speed: 2 + Math.random() * 3.5
    });
  }
}
initColumns();
window.addEventListener('resize', initColumns);

function pickGlyph() {
  if (Math.random() < 0.03) return eyeGlyph;
  return glyphPool[Math.floor(Math.random() * glyphPool.length)];
}

function pickColor() {
  const r = Math.random();
  if (r < 0.34) return 'rgba(0,255,140,0.9)';      // green
  if (r < 0.67) return 'rgba(255,110,255,0.9)';    // magenta/pink
  return 'rgba(170,130,255,0.9)';                  // purple
}

function drawMatrixFrame() {
  // subtle fade
  mtx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  mtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

  mtx.font = '18px monospace';

  for (const col of columns) {
    let glyph = pickGlyph();

    if (glyph === eyeGlyph) {
      // Metallic gold Eye of Horus = strongest glow
      mtx.fillStyle = 'rgba(255,215,0,0.97)';
      mtx.shadowColor = 'rgba(255,215,0,0.95)';
      mtx.shadowBlur = 26;
    } else {
      mtx.fillStyle = pickColor();
      mtx.shadowColor = mtx.fillStyle;
      mtx.shadowBlur = 14;
    }

    mtx.fillText(glyph, col.x, col.y);

    col.y += col.speed;
    if (col.y > matrixCanvas.height + 40) {
      col.y = -40 * Math.random();
      col.speed = 2 + Math.random() * 3.5;
    }
  }

  mtx.shadowBlur = 0;
  requestAnimationFrame(drawMatrixFrame);
}

export function startMatrix() {
  matrixCanvas.style.display = 'block';
  requestAnimationFrame(drawMatrixFrame);
}
