const fs = require("fs");
const path = require("path");
const { createCanvas } = require("canvas");

const outDir = path.join(process.cwd(), "public", "assets", "glasses");
fs.mkdirSync(outDir, { recursive: true });

const drawRoundedRect = (ctx, x, y, width, height, radius) => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const exportPng = (name, painter) => {
  const canvas = createCanvas(900, 320);
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  painter(ctx);
  fs.writeFileSync(path.join(outDir, `${name}.png`), canvas.toBuffer("image/png"));
};

exportPng("classic", (ctx) => {
  ctx.strokeStyle = "#18181b";
  ctx.lineWidth = 26;
  ctx.lineJoin = "round";
  drawRoundedRect(ctx, 110, 88, 280, 150, 50);
  drawRoundedRect(ctx, 510, 88, 280, 150, 50);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(390, 156);
  ctx.lineTo(510, 156);
  ctx.stroke();
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(110, 165);
  ctx.lineTo(35, 145);
  ctx.moveTo(790, 165);
  ctx.lineTo(865, 145);
  ctx.stroke();
});

exportPng("aviator", (ctx) => {
  ctx.strokeStyle = "#b38a2f";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.ellipse(250, 170, 150, 105, 0, 0, Math.PI * 2);
  ctx.ellipse(650, 170, 150, 105, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(20, 23, 31, 0.5)";
  ctx.beginPath();
  ctx.ellipse(250, 170, 135, 92, 0, 0, Math.PI * 2);
  ctx.ellipse(650, 170, 135, 92, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(400, 145);
  ctx.quadraticCurveTo(450, 110, 500, 145);
  ctx.stroke();
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(100, 165);
  ctx.lineTo(40, 150);
  ctx.moveTo(800, 165);
  ctx.lineTo(860, 150);
  ctx.stroke();
});

exportPng("rectangular", (ctx) => {
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.rect(120, 95, 270, 130);
  ctx.rect(510, 95, 270, 130);
  ctx.stroke();
  ctx.fillStyle = "rgba(148, 163, 184, 0.32)";
  ctx.fillRect(132, 107, 246, 106);
  ctx.fillRect(522, 107, 246, 106);
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(390, 150);
  ctx.lineTo(510, 150);
  ctx.stroke();
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(120, 155);
  ctx.lineTo(45, 140);
  ctx.moveTo(780, 155);
  ctx.lineTo(855, 140);
  ctx.stroke();
});

console.log("Generated eyewear assets in public/assets/glasses");
