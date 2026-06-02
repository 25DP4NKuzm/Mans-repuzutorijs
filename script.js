const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const CELL = 20;           
const COLS = canvas.width / CELL;  
const ROWS = canvas.height / CELL; 
 
let snake, dir, food, score, best = 0, running = false, interval;
 

function start() {
  snake = [{ x: 10, y: 10 }]; 
  dir = { x: 1, y: 0 };       
  score = 0;
  placeFood();
  document.getElementById('score').textContent = 0;
  document.getElementById('msg').textContent = '';
  clearInterval(interval);
  running = true;
  interval = setInterval(tick, 120); 
}
 

function placeFood() {
  food = {
    x: Math.floor(Math.random() * COLS),
    y: Math.floor(Math.random() * ROWS)
  };
}
 

function tick() {
  
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
 
  
  if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS) return gameOver();
 
  
  if (snake.some(s => s.x === head.x && s.y === head.y)) return gameOver();
 
  snake.unshift(head); 
 
  if (head.x === food.x && head.y === food.y) {
    
    score++;
    best = Math.max(score, best);
    document.getElementById('score').textContent = score;
    document.getElementById('best').textContent = best;
    placeFood();
  } else {
    snake.pop(); 
  }
 
  draw();
}
 

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
 
  
  ctx.fillStyle = '#f87171';
  ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);
 
  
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
 

document.addEventListener('keydown', e => {
  if (!running) { start(); return; }
  
  if (e.key === 'ArrowUp'    && dir.y === 0) dir = { x: 0, y: -1 };
  if (e.key === 'ArrowDown'  && dir.y === 0) dir = { x: 0, y:  1 };
  if (e.key === 'ArrowLeft'  && dir.x === 0) dir = { x: -1, y: 0 };
  if (e.key === 'ArrowRight' && dir.x === 0) dir = { x:  1, y: 0 };
});