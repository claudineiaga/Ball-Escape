// screen and sound
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const audio = new AudioContext();
onclick = () => audio.resume();

const W = canvas.width = 1080;
const H = canvas.height = 900;
const cx = W / 2, cy = H / 2, R = 340;
const TAU = Math.PI * 2, GAP = 1;
let angle = -2, frame = 0, lastNote = 0, note = 0;
let inside = 1, flash = 0, boom = false;
let balls = [newBall()], shards = [];

// play a note
function tone(freq, time = .3, type = 'sine') {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const end = audio.currentTime + time;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(.15, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, end);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(end);
}

// a new ball in the center
function newBall() {
  const a = Math.random() * TAU;
  const b = { x: cx, y: cy, hue: Math.random() * 360 };
  b.vx = 9 * Math.cos(a);
  b.vy = 9 * Math.sin(a);
  return b;
}

// the physics
function update() {
  frame++;
  angle += 0.035;
  for (const b of balls) {
    b.vy += 0.3;
    b.x += b.vx;
    b.y += b.vy;
    const dx = b.x - cx, dy = b.y - cy;
    const d = Math.hypot(dx, dy);
    if (b.out || d < R - 10) continue;
    // hit the ring: is it at the gap?
    const a = ((Math.atan2(dy, dx) - angle) % TAU + TAU) % TAU;
    if (a < GAP) {
      b.out = true;
      balls.push(newBall(), newBall());
      tone(880, .15, 'triangle');
    } else {
      const nx = dx / d, ny = dy / d;
      const dot = b.vx * nx + b.vy * ny;
      b.vx -= 2 * dot * nx;
      b.vy -= 2 * dot * ny;
      b.x = cx + nx * (R - 10);
      b.y = cy + ny * (R - 10);
      if (frame - lastNote > 3) {
        lastNote = frame;
        tone([262, 294, 330, 392, 440, 523][note++ % 6]);
      }
    }
  }
  balls = balls.filter(b => Math.hypot(b.x - cx, b.y - cy) < 1400);
  if (!boom) inside = balls.filter(b => !b.out).length;
  if (inside >= 100 && !boom) explode();
}

// 100 balls: the ring explodes!
function explode() {
  boom = true;
  flash = 1;
  tone(55, 1.5, 'sawtooth');
  for (const b of balls) {
    b.out = true;
    b.vx *= 2.5;
    b.vy *= 2.5;
  }
  for (let i = 0; i < 40; i++) {
    const v = 8 + Math.random() * 8;
    shards.push({ a: i / 40 * TAU, r: R, v });
  }
}

// the drawing
function draw() {
  ctx.fillStyle = 'rgba(5, 5, 15, .3)';
  ctx.fillRect(0, 0, W, H);
  const color = `hsl(${angle * 40 % 360}, 100%, 60%)`;
  ctx.lineWidth = 10;
  ctx.shadowBlur = 30;
  ctx.shadowColor = ctx.strokeStyle = color;
  if (!boom) {
    ctx.beginPath();
    ctx.arc(cx, cy, R, angle + GAP, angle + TAU);
    ctx.stroke();
  }
  for (const s of shards) {
    s.r += s.v;
    ctx.beginPath();
    ctx.arc(cx, cy, s.r, s.a, s.a + TAU / 50);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  for (const b of balls) {
    ctx.fillStyle = `hsl(${b.hue}, 100%, 65%)`;
    ctx.beginPath();
    ctx.arc(b.x, b.y, 10, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 110px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(inside, cx, cy + 40);
  if (flash > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${flash})`;
    ctx.fillRect(0, 0, W, H);
    flash -= .04;
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();
