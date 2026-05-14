const gameArea = document.getElementById("gameArea");
const dino = document.getElementById("dino");
const scoreText = document.getElementById("scoreText");
const gaugeFill = document.getElementById("gaugeFill");
const message = document.getElementById("message");

let dinoX = 180;
let muscle = 50;
let gameRunning = false;

let itemTimer;
let gameLoop;
let keys = {};

const foods = [
  { emoji: "🍫", type: "good" },
  { emoji: "🍎", type: "bad" },
  { emoji: "🥚", type: "bad" },
  { emoji: "🍠", type: "bad" },
  { emoji: "🍬", type: "bad" }
];

document.addEventListener("keydown", function(e) {
  keys[e.key] = true;
});

document.addEventListener("keyup", function(e) {
  keys[e.key] = false;
});

function startGame() {
  document.querySelectorAll(".item").forEach(function(item) {
    item.remove();
  });

  dinoX = 180;
  muscle = 50;
  gameRunning = true;

  updateDino();
  updateScore();

  message.style.display = "none";

  clearInterval(itemTimer);
  clearInterval(gameLoop);

  itemTimer = setInterval(createItem, 700);
  gameLoop = setInterval(updateGame, 20);
}

function updateGame() {
  if (!gameRunning) return;

  if (keys["ArrowLeft"]) {
    dinoX -= 6;
  }

  if (keys["ArrowRight"]) {
    dinoX += 6;
  }

  if (dinoX < 0) {
    dinoX = 0;
  }

  if (dinoX > gameArea.clientWidth - dino.clientWidth) {
    dinoX = gameArea.clientWidth - dino.clientWidth;
  }

  updateDino();
  moveItems();
}

function updateDino() {
  dino.style.left = dinoX + "px";

  let scale = 0.5 + muscle / 100;
  dino.style.transform = "scale(" + scale + ")";
}

function updateScore() {
  scoreText.textContent = "근육량: " + muscle + " / 100";
  gaugeFill.style.width = muscle + "%";
}

function createItem() {
  if (!gameRunning) return;

  const food = foods[Math.floor(Math.random() * foods.length)];

  const item = document.createElement("div");
  item.className = "item";
  item.textContent = food.emoji;
  item.dataset.type = food.type;

  item.style.left = Math.random() * (gameArea.clientWidth - 42) + "px";
  item.style.top = "-50px";

  gameArea.appendChild(item);
}

function moveItems() {
  const items = document.querySelectorAll(".item");

  items.forEach(function(item) {
    let top = Number(item.style.top.replace("px", ""));
    top += 4;
    item.style.top = top + "px";

    if (isHit(dino, item)) {
      if (item.dataset.type === "good") {
        muscle += 10;
      } else {
        muscle -= 10;
      }

      if (muscle > 100) muscle = 100;
      if (muscle < 0) muscle = 0;

      item.remove();

      updateScore();
      updateDino();

      if (muscle >= 100) {
        endGame("승리!", "초콜릿만 먹어서 공룡이 근성장에 성공했어요! 💪🦖");
      }

      if (muscle <= 0) {
        endGame("게임오버", "근손실로 공룡이 사라졌어요 😭");
      }
    }

    if (top > gameArea.clientHeight) {
      item.remove();
    }
  });
}

function isHit(a, b) {
  const rectA = a.getBoundingClientRect();
  const rectB = b.getBoundingClientRect();

  return !(
    rectA.right < rectB.left ||
    rectA.left > rectB.right ||
    rectA.bottom < rectB.top ||
    rectA.top > rectB.bottom
  );
}

function endGame(title, text) {
  gameRunning = false;

  clearInterval(itemTimer);
  clearInterval(gameLoop);

  message.innerHTML = `
    <h1>${title}</h1>
    <p>${text}</p>
    <button onclick="startGame()">다시 시작</button>
  `;

  message.style.display = "flex";
}