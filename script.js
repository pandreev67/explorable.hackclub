const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("slider");
const hideWall = document.getElementById("hideWall");
const info = document.getElementById("info");

function drawSail(x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + w * 0.15, y - h, x + w, y - h * 0.75);
  ctx.quadraticCurveTo(x + w * 0.75, y - h * 0.25, x + w * 0.85, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function draw() {
  const walk = Number(slider.value);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const horizonY = 185;

  const operaW = 100;
  const doorW = (3 / (10 - walk)) * 400;
  const doorH = (2 / (10 - walk)) * 400;

  ctx.fillStyle = "#cfe8ff";
  ctx.fillRect(0, 0, canvas.width, horizonY);
  ctx.fillStyle = "#4a90d9";
  ctx.fillRect(0, horizonY, canvas.width, canvas.height - horizonY);

  const baseY = horizonY - 8;
  ctx.fillStyle = "#d9d2c5";
  ctx.fillRect(cx - 55, baseY, 110, 10);

  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#bbbbbb";
  ctx.lineWidth = 1.5;
  drawSail(cx - 46, baseY, 28, 34);
  drawSail(cx - 24, baseY, 40, 52);
  drawSail(cx + 2, baseY, 34, 42);
  drawSail(cx + 24, baseY, 24, 28);

  if (!hideWall.checked) {
    const left = cx - doorW / 2;
    const top = cy - doorH / 2;
    ctx.fillStyle = "#222222";
    ctx.fillRect(0, 0, canvas.width, top);
    ctx.fillRect(0, top + doorH, canvas.width, canvas.height);
    ctx.fillRect(0, top, left, doorH);
    ctx.fillRect(left + doorW, top, canvas.width, doorH);

    ctx.strokeStyle = "#555555";
    ctx.lineWidth = 3;
    ctx.strokeRect(left, top, doorW, doorH);
  }

  if (hideWall.checked) {
    info.textContent = `Walked: ${walk.toFixed(1)}m | Opera House: ${operaW}px`;
  } else {
    const percent = Math.round((operaW / doorW) * 100);
    info.textContent = `Walked: ${walk.toFixed(1)}m | Opera House: ${operaW}px | Fills doorway: ${percent}%`;
  }
}

slider.addEventListener("input", draw);
hideWall.addEventListener("change", draw);
draw();