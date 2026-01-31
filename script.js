const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const tileSize = 20;
let score = 0;

// 0 = vacío, 1 = pared, 2 = punto
const map = [
  "1111111111111111111111111111",
  "1200000000000110000000000021",
  "1011110111110110111110111101",
  "1000000100000000000100000001",
  "1011110110111111101101111101",
  "1000000000100000100000000001",
  "1111111111111111111111111111"
];

const pacman = {
  x: 1,
  y: 1,
  dx: 0,
  dy: 0
};

const ghost = {
  x: 26,
  y: 5,
  dx: -1,
  dy: 0
};

function drawMap() {
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      const tile = map[y][x];
      if (tile === "1") {
        ctx.fillStyle = "blue";
        ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
      }
      if (tile === "2") {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(
          x * tileSize + tileSize / 2,
          y * tileSize + tileSize / 2,
          3,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }
  }
}

function drawPacman() {
  ctx.fillStyle = "yellow";
  ctx.beginPath();
  ctx.arc(
    pacman.x * tileSize + tileSize / 2,
    pacman.y * tileSize + tileSize / 2,
    tileSize / 2 - 2,
    0.25 * Math.PI,
    1.75 * Math.PI
  );
  ctx.lineTo(
    pacman.x * tileSize + tileSize / 2,
    pacman.y * tileSize + tileSize / 2
  );
  ctx.fill();
}

function drawGhost() {
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(
    ghost.x * tileSize + tileSize / 2,
    ghost.y * tileSize + tileSize / 2,
    tileSize / 2 - 2,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

function movePacman() {
  const nx = pacman.x + pacman.dx;
  const ny = pacman.y + pacman.dy;

  if (map[ny][nx] !== "1") {
    pacman.x = nx;
    pacman.y = ny;

    if (map[ny][nx] === "2") {
      score += 10;
      scoreEl.textContent = score;
      map[ny] =
        map[ny].substring(0, nx) +
        "0" +
        map[ny].substring(nx + 1);
    }
  }
}

function moveGhost() {
  const nx = ghost.x + ghost.dx;
  const ny = ghost.y + ghost.dy;

  if (map[ny][nx] === "1") {
    const dirs = [
      { dx: 1, dy: 0 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: 0, dy: -1 }
    ];
    const dir = dirs[Math.floor(Math.random() * dirs.length)];
    ghost.dx = dir.dx;
    ghost.dy = dir.dy;
  } else {
    ghost.x = nx;
    ghost.y = ny;
  }
}

function checkCollision() {
  if (pacman.x === ghost.x && pacman.y === ghost.y) {
    alert("💀 Game Over");
    location.reload();
  }
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawMap();
  drawPacman();
  drawGhost();
  movePacman();
  moveGhost();
  checkCollision();
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp") pacman.dx = 0, pacman.dy = -1;
  if (e.key === "ArrowDown") pacman.dx = 0, pacman.dy = 1;
  if (e.key === "ArrowLeft") pacman.dx = -1, pacman.dy = 0;
  if (e.key === "ArrowRight") pacman.dx = 1, pacman.dy = 0;
});

setInterval(gameLoop, 200);
