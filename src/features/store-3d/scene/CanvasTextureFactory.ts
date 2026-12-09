import * as THREE from 'three';
import type { ProjectSpec, SkillGroup } from '@/types';

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to initialize 2D canvas context');
  }
  return [canvas, ctx];
}

function finalizeTexture(
  key: string,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): void {
  const words = text.split(' ');
  let line = '';
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (!word) continue;
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = word;
      lineCount += 1;
      if (lineCount >= maxLines) return;
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, y + lineCount * lineHeight);
  }
}

export function getFloorTileTexture(): THREE.CanvasTexture {
  const key = 'floor-tiles';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(256, 256);
  ctx.fillStyle = '#161a21';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#1b2029';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillRect(128, 128, 128, 128);

  ctx.strokeStyle = '#252c38';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.moveTo(0, 128);
  ctx.lineTo(256, 128);
  ctx.stroke();

  return finalizeTexture(key, canvas, 11, 9);
}

export function getWoodSlatTexture(): THREE.CanvasTexture {
  const key = 'wood-slat';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(256, 256);
  ctx.fillStyle = '#241c16';
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 24) {
    ctx.fillStyle = '#3c2e23';
    ctx.fillRect(x + 2, 0, 16, 256);
    ctx.fillStyle = '#4a392c';
    ctx.fillRect(x + 4, 0, 4, 256);
  }

  return finalizeTexture(key, canvas, 2, 1);
}

export function getFloorMatTexture(): THREE.CanvasTexture {
  const key = 'floor-mat';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512, 256);
  ctx.fillStyle = '#12151c';
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = '#d97706';
  ctx.fillRect(34, 46, 444, 4);
  ctx.fillRect(34, 206, 444, 4);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 42px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FAHIM.DEV', 256, 122);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('CONCEPT MARKET · ENTER', 256, 168);

  return finalizeTexture(key, canvas);
}

export function getSignTexture(
  code: string,
  title: string,
  accentHex = '#94a3b8'
): THREE.CanvasTexture {
  const key = `sign:${code}:${title}:${accentHex}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(768, 220);
  ctx.fillStyle = '#141922';
  ctx.fillRect(0, 0, 768, 220);

  ctx.strokeStyle = '#3b475c';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 758, 210);

  ctx.fillStyle = accentHex;
  ctx.fillRect(28, 32, 10, 156);

  ctx.fillStyle = accentHex;
  ctx.font = '700 32px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(code.toUpperCase(), 60, 78);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 54px system-ui, -apple-system, sans-serif';
  ctx.fillText(title, 60, 156);

  return finalizeTexture(key, canvas);
}

export function getProductBoxTexture(
  project: ProjectSpec,
  isLatest: boolean
): THREE.CanvasTexture {
  const key = `product:${project.id}:${isLatest ? 'new' : 'std'}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(768, 768);
  ctx.fillStyle = '#161b24';
  ctx.fillRect(0, 0, 768, 768);

  ctx.strokeStyle = isLatest ? '#d97706' : '#3b475c';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, 736, 736);

  // Header band
  ctx.fillStyle = '#202735';
  ctx.fillRect(21, 21, 726, 122);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 32px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(project.sku, 48, 94);

  if (isLatest) {
    ctx.fillStyle = '#d97706';
    roundRect(ctx, 512, 46, 200, 68, 12);
    ctx.fill();
    ctx.fillStyle = '#0f1217';
    ctx.font = '800 30px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText('LATEST', 548, 91);
  } else {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 28px system-ui, sans-serif';
    ctx.fillText(project.category, 390, 92);
  }

  // Product title — crisp & legible from lower camera
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 58px system-ui, -apple-system, sans-serif';
  wrapText(ctx, project.title, 48, 240, 672, 72, 3);

  ctx.fillStyle = '#334155';
  ctx.fillRect(48, 462, 672, 4);

  // Tech pills
  let chipX = 48;
  let chipY = 502;
  ctx.font = '700 28px ui-monospace, SFMono-Regular, monospace';
  for (const tag of project.tags.slice(0, 4)) {
    const label = tag.toUpperCase();
    const w = ctx.measureText(label).width + 38;
    if (chipX + w > 720) {
      chipX = 48;
      chipY += 66;
    }
    ctx.fillStyle = '#242c3a';
    roundRect(ctx, chipX, chipY, w, 50, 10);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(label, chipX + 19, chipY + 35);
    chipX += w + 14;
  }

  ctx.fillStyle = isLatest ? '#f59e0b' : '#94a3b8';
  ctx.font = '700 28px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('CLICK OR PRESS E TO INSPECT →', 48, 706);

  return finalizeTexture(key, canvas);
}

export function getTechPanelTexture(
  group: SkillGroup,
  index: number
): THREE.CanvasTexture {
  const key = `tech:${group.label}:${index}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(768, 512);
  ctx.fillStyle = '#141922';
  ctx.fillRect(0, 0, 768, 512);

  ctx.strokeStyle = '#3b475c';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 748, 492);

  ctx.fillStyle = '#1e2532';
  ctx.fillRect(13, 13, 742, 118);

  ctx.fillStyle = '#f59e0b';
  ctx.font = '700 28px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(`BAY 0${index + 1} // TECH STACK`, 40, 56);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 44px system-ui, sans-serif';
  ctx.fillText(group.label, 40, 108);

  let chipX = 40;
  let chipY = 166;
  ctx.font = '700 30px system-ui, sans-serif';
  for (const item of group.items) {
    const w = ctx.measureText(item).width + 44;
    if (chipX + w > 728) {
      chipX = 40;
      chipY += 74;
    }
    ctx.fillStyle = '#202735';
    roundRect(ctx, chipX, chipY, w, 56, 10);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.fillText(item, chipX + 22, chipY + 38);
    chipX += w + 16;
  }

  return finalizeTexture(key, canvas);
}

export function getKioskScreenTexture(): THREE.CanvasTexture {
  const key = 'kiosk-screen';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(768, 512);
  ctx.fillStyle = '#121721';
  ctx.fillRect(0, 0, 768, 512);

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 744, 488);

  ctx.fillStyle = '#f59e0b';
  ctx.font = '700 30px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('STORE DIRECTORY // FAST TRAVEL', 44, 70);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 46px system-ui, sans-serif';
  ctx.fillText('FAHIM.DEV MARKET', 44, 130);

  const lines = [
    '01 · Aisle 01 — SaaS & Platforms',
    '02 · Aisle 02 — Web & LMS',
    '03 · North Wall — Tech Stack',
    '04 · West — About & Experience',
    '05 · East — Cash Counter & Receipt',
  ];

  ctx.font = '600 30px system-ui, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(line, 44, 206 + i * 50);
  });

  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 24px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('[CLICK KIOSK OR PRESS E TO JUMP]', 44, 468);

  return finalizeTexture(key, canvas);
}

export function getCounterSignTexture(
  code: string,
  title: string,
  subtitle: string
): THREE.CanvasTexture {
  const key = `counter:${code}:${title}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(768, 256);
  ctx.fillStyle = '#141922';
  ctx.fillRect(0, 0, 768, 256);

  ctx.strokeStyle = '#3b475c';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 752, 240);

  ctx.fillStyle = '#f59e0b';
  ctx.font = '700 30px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(code, 40, 68);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 54px system-ui, sans-serif';
  ctx.fillText(title, 40, 142);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 30px system-ui, sans-serif';
  ctx.fillText(subtitle, 40, 202);

  return finalizeTexture(key, canvas);
}

export function getPosScreenTexture(): THREE.CanvasTexture {
  const key = 'pos-screen';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512, 320);
  ctx.fillStyle = '#0c1118';
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 304);

  ctx.fillStyle = '#d97706';
  ctx.fillRect(14, 14, 484, 58);
  ctx.fillStyle = '#0c1118';
  ctx.font = '800 26px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('POS LANE 01 // READY', 30, 52);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 36px system-ui, sans-serif';
  ctx.fillText('START A PROJECT', 30, 132);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 24px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('ESTIMATE · MILESTONES', 30, 184);
  ctx.fillText('THERMAL RECEIPT READY', 30, 224);

  ctx.fillStyle = '#10b981';
  ctx.font = '700 24px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('● UPWORK CHECKOUT OPEN', 30, 280);

  return finalizeTexture(key, canvas);
}

export function getContactShadowTexture(): THREE.CanvasTexture {
  const key = 'contact-shadow';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(128, 128);
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.24)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  return finalizeTexture(key, canvas);
}

export function disposeAllTextures(): void {
  for (const tex of textureCache.values()) {
    tex.dispose();
  }
  textureCache.clear();
}
