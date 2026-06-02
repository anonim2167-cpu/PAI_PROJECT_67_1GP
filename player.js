const krzaki = document.querySelectorAll(".krzak");
const player = document.getElementById("player");
const clicker = document.getElementById("kliker");
const autka = document.getElementById("auto");
const comfirmB = document.getElementById("CorfimB");
const anulujB = document.getElementById("anulujB");
const comfirmDIV = document.getElementById("corfim");
const japki = document.getElementById("japki");
const drabiny = document.querySelectorAll(".drabinki");
const teleporty = document.querySelectorAll(".teleport");
const drabinkaA = new Audio("soundeffects/Ladder_hit1.mp3");
let stan = localStorage.getItem("MODE"); 
let nadrabinie = false;

let up = false;
let down = false;
let left = false;
let right = false;

let x = 500;
let y = 100;

const speed = 3;

player.style.left = x + "px";
player.style.top = y + "px";

function getRect(el) {
  return el.getBoundingClientRect();
}

function isColliding(a, b) {
  return (
    a.left < b.right &&
    a.right > b.left &&
    a.top < b.bottom &&
    a.bottom > b.top
  );
}

function checkCollision() {
  const playerRect = getRect(player);

  nadrabinie = false;

  for (let krzak of krzaki) {
    if (isColliding(playerRect, getRect(krzak))) {
      return true;
    }
  }

  for (let drabina of drabiny) {
    if (isColliding(playerRect, getRect(drabina))) {
      nadrabinie = true;
    }
  }

for (const tp of teleporty) {

    if (isColliding(playerRect, getRect(tp))) {
        const url = tp.dataset.url;
        localStorage.setItem("nowaStrona", url);
        window.location.href = "ladowankoUwU.html";
    }
}

  if (isColliding(playerRect, getRect(clicker))) {
    comfirmDIV.style.display = "flex";
    comfirmB.onclick = () => {
      window.location.href = "clicker.html";
    };
  }else if (isColliding(playerRect, getRect(japki))) {
    comfirmDIV.style.display = "flex";
    comfirmB.onclick = () => {
      window.location.href = "japki/japki.html";
    };
  }else if (isColliding(playerRect, getRect(autka))) {
    comfirmDIV.style.display = "flex";
    comfirmB.onclick = () => {
      window.location.href = "dino/Dino.html";
    };
  }else {
    comfirmDIV.style.display = "none";
  }

  return false;
}
document.addEventListener("keydown", (e) => {

    let starterP = localStorage.getItem("START");

    if (starterP !== "0"){
      return;
    }

    if (e.key === "ArrowUp" || e.key === "w") {
        up = true;
        // zastosujTryb(stan);
    }

    if (e.key === "ArrowDown" || e.key === "s") {
        down = true;
        // zastosujTryb(stan);
    }

    if (e.key === "ArrowLeft" || e.key === "a") {
        left = true;
        // zastosujTryb(stan);
    }

    if (e.key === "ArrowRight" || e.key === "d") {
        right = true;
        // zastosujTryb(stan);
    }
});
document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp" || e.key === "w"){
    up = false;
  }
  if (e.key === "ArrowDown" || e.key === "s"){
   down = false;
  }
  if (e.key === "ArrowLeft" || e.key === "a"){
    left = false;
  }
  if (e.key === "ArrowRight" || e.key === "d"){
    right = false;
    
  }
});

anulujB.addEventListener("click", () => {
  comfirmDIV.style.display = "none";
});

function RuchWlasciwy() {
  let dx = 0;
  let dy = 0;

  if (nadrabinie) {
    if (up == true){
      dy -= speed;
    }
    if (down){
      dy += speed;
    }

    if (up || down) {
      drabinkaA.play();
    } else {
      drabinkaA.pause();
      drabinkaA.currentTime = 0;
    }
  } else {
    if (up){
      dy -= speed;
    }
    if (down){
      dy += speed;
    }
    if (left){
      dx -= speed;
    }
    if (right){
      dx += speed;
    }
    drabinkaA.pause();
  }

  x += dx;
  player.style.left = x + "px";

  if (checkCollision()) {
    x -= dx;
    player.style.left = x + "px";
  }

  y += dy;
  player.style.top = y + "px";

  if (checkCollision()) {
    y -= dy;
    player.style.top = y + "px";
  }

  let screenX = window.innerWidth / 1.3;
  let screenY = window.innerHeight / 1.3;
    window.scrollTo(
        x - screenX,
        y - screenY
    );
  requestAnimationFrame(RuchWlasciwy);
}
RuchWlasciwy();