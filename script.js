const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const CELL = 20;           // Katras rūtiņas izmērs pikseļos
const COLS = canvas.width / CELL;  // 20 kolonnas
const ROWS = canvas.height / CELL; // 20 rindas
 
let snake, dir, food, score, best = 0, running = false, interval;
 
// Sāk vai restartē spēli
function start() {
  snake = [{ x: 10, y: 10 }]; // Čūska sākas vidū
  dir = { x: 1, y: 0 };       // Virziens — pa labi
  score = 0;
  placeFood();
  document.getElementById('score').textContent = 0;
  document.getElementById('msg').textContent = '';
  clearInterval(interval);
  running = true;
  interval = setInterval(tick, 120); // Spēle atjaunojas ik 120ms
}
 
// Novieto ēdienu nejauši
function placeFood() {
  food = {
    x: Math.floor(Math.random() * COLS),
    y: Math.floor(Math.random() * ROWS)
  };
}
 
// Galvenā spēles solis (izsaucas ik 120ms)
function tick() {
  // Aprēķina jauno galvu
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
 
  // Pārbauda sienas
  if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) return gameOver();
 
  // Pārbauda vai čūska sit sev
  if (snake.some(s => s.x === head.x && s.y === head.y)) return gameOver();
 
  snake.unshift(head); // Pievieno jauno galvu
 
  if (head.x === food.x && head.y === food.y) {
    // Ēda ēdienu — aug, punkts
    score++;
    best = Math.max(score, best);
    document.getElementById('score').textContent = score;
    document.getElementById('best').textContent = best;
    placeFood();
  } else {
    snake.pop(); // Noņem asti (čūska neaug)
  }
 
  draw();
}
 
// Zīmē visu
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
 
  // Ēdiens
  ctx.fillStyle = '#f87171';
  ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);
 
  // Čūska — galva ir gaišāka
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? '#4ade80' : '#166534';
    ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
  });
}
 
function gameOver() {
  clearInterval(interval);
  running = false;
  document.getElementById('msg').textContent = `💀 Game Over! Rezultāts: ${score} — nospied bultiņu vēlreiz`;
}
 
// Tastatūras vadība
document.addEventListener('keydown', e => {
  if (!running) { start(); return; }
  // Nevar griezties pretējā virzienā
  if (e.key === 'ArrowUp'    && dir.y === 0) dir = { x: 0, y: -1 };
  if (e.key === 'ArrowDown'  && dir.y === 0) dir = { x: 0, y:  1 };
  if (e.key === 'ArrowLeft'  && dir.x === 0) dir = { x: -1, y: 0 };
  if (e.key === 'ArrowRight' && dir.x === 0) dir = { x:  1, y: 0 };
});