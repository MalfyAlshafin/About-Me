// 1. Custom Difference Cursor (Aktif hanya di perangkat dengan mouse)
const cursor = document.getElementById('cursor');
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (isFinePointer && cursor) {
  const interactiveEls = document.querySelectorAll('a, button, .avatar-box');

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  interactiveEls.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

// 2. Theme Toggle (Void Black <-> Paper White)
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

themeToggle.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  root.setAttribute('data-theme', nextTheme);
  themeToggle.textContent = nextTheme === 'dark' ? 'PAPER WHITE' : 'VOID BLACK';
});

// 3. Architectural Grid Canvas (Parallax Mouse + Auto-Drift untuk HP)
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');
let mouseX = 0;
let mouseY = 0;
let drift = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
});

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const isLight = root.getAttribute('data-theme') === 'light';
  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;

  const step = window.innerWidth < 600 ? 52 : 72;
  drift += 0.15;

  const offsetX = (-mouseX + drift) % step;
  const offsetY = (-mouseY + drift * 0.6) % step;

  for (let x = offsetX; x < canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  for (let y = offsetY; y < canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  requestAnimationFrame(drawGrid);
}
drawGrid();

// 4. Tap / Click Ripple Effect (Enak banget di HP)
document.querySelectorAll('.link-item').forEach((item) => {
  item.addEventListener('pointerdown', (e) => {
    const rect = item.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

    item.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);
  });
});

// 5. Copy Discord Username
const discordBtn = document.getElementById('discordBtn');
const discordLabel = document.getElementById('discordLabel');

discordBtn.addEventListener('click', () => {
  const username = discordBtn.dataset.username;
  navigator.clipboard.writeText(username).then(() => {
    const original = discordLabel.textContent;
    discordLabel.textContent = 'COPIED ✓';
    setTimeout(() => {
      discordLabel.textContent = original;
    }, 1800);
  });
});

// 6. Live Clock (WIB)
const clockEl = document.getElementById('liveClock');
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('id-ID', {
    hour12: false,
    timeZone: 'Asia/Jakarta',
  });
  clockEl.textContent = `${timeStr} WIB`;
}
updateClock();
setInterval(updateClock, 1000);