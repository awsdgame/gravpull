const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

class Orb {
  constructor() {
    this.x = canvas.width / 2;
    this.y = canvas.height - 100;
    this.vx = 0;
    this.vy = -2;
    this.radius = 10;
  }

  update() {
    // smoother player thrust
    const thrust = 0.2;
    if (keys["ArrowUp"] || keys["w"]) this.vy -= thrust;
    if (keys["ArrowDown"] || keys["s"]) this.vy += thrust;
    if (keys["ArrowLeft"] || keys["a"]) this.vx -= thrust;
    if (keys["ArrowRight"] || keys["d"]) this.vx += thrust;

    // Gravity pull from wells (weaker)
    for (let well of wells) {
      const dx = well.x - this.x;
      const dy = well.y - this.y;
      const distSq = dx * dx + dy * dy;
      const dist = Math.sqrt(distSq);

      // smaller force constant for gentler pull
      const force = well.strength / (distSq * 5);

      this.vx += force * dx;
      this.vy += force * dy;

      if (dist < well.radius) {
        resetGame();
      }
    }

    this.x += this.vx;
    this.y += this.vy;

    // Collision with portal
    const dx = portal.x - this.x;
    const dy = portal.y - this.y;
    if (Math.sqrt(dx * dx + dy * dy) < portal.radius + this.radius) {
      alert("You reached the portal! 🚀");
      resetGame();
    }
  }

  draw() {
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Well {
  constructor(x, y, strength, radius) {
    this.x = x;
    this.y = y;
    this.strength = strength;
    this.radius = radius;
  }

  draw() {
    ctx.strokeStyle = "purple";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

class Portal {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 20;
  }

  draw() {
    ctx.strokeStyle = "cyan";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

let orb, wells, portal;

function resetGame() {
  orb = new Orb();
  wells = [
    new Well(canvas.width / 2 - 200, canvas.height / 2, 500, 40),
    new Well(canvas.width / 2 + 200, canvas.height / 2, 700, 50),
  ];
  portal = new Portal(canvas.width / 2, 100);
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  wells.forEach(well => well.draw());
  portal.draw();

  orb.update();
  orb.draw();

  requestAnimationFrame(gameLoop);
}

resetGame();
gameLoop();
