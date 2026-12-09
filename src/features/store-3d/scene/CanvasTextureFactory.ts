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
  ctx.fillStyle = '#16191f';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle architectural tile checker
  ctx.fillStyle = '#1a1e26';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillRect(128, 128, 128, 128);

  // Crisp matte grout lines
  ctx.strokeStyle = '#232833';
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

export function getSignTexture(
  code: string,
  title: string,
  accentHex = '#94a3b8'
): THREE.CanvasTexture {
  const key = `sign:${code}:${title}:${accentHex}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512, 160);
  ctx.fillStyle = '#181c24';
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 152);

  // Accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(22, 26, 6, 108);

  ctx.fillStyle = accentHex;
  ctx.font = '600 24px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(code.toUpperCase(), 46, 56);

  ctx.fillStyle = '#f1f5f9';
  ctx.font = '700 36px system-ui, -apple-system, sans-serif';
  ctx.fillText(title, 46, 112);

  return finalizeTexture(key, canvas);
}

export function getProductBoxTexture(
  project: ProjectSpec,
  isLatest: boolean
): THREE.CanvasTexture {
  const key = `product:${project.id}:${isLatest ? 'new' : 'std'}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#181d25';
  ctx.fillRect(0, 0, 512, 512);

  // Inner editorial frame
  ctx.strokeStyle = isLatest ? '#d97706' : '#334155';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 488, 488);

  // Header band
  ctx.fillStyle = '#222834';
  ctx.fillRect(15, 15, 482, 86);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 22px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(project.sku, 36, 66);

  if (isLatest) {
    ctx.fillStyle = '#d97706';
    roundRect(ctx, 344, 34, 130, 44, 8);
    ctx.fill();
    ctx.fillStyle = '#0f1217';
    ctx.font = '700 20px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText('LATEST', 368, 63);
  } else {
    ctx.fillStyle = '#64748b';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillText(project.category, 260, 65);
  }

  // Product title
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 40px system-ui, -apple-system, sans-serif';
  wrapText(ctx, project.title, 36, 168, 440, 50, 3);

  // Subtle divider
  ctx.fillStyle = '#2d3544';
  ctx.fillRect(36, 316, 440, 2);

  // Tech pills
  let chipX = 36;
  let chipY = 344;
  ctx.font = '600 20px ui-monospace, SFMono-Regular, monospace';
  for (const tag of project.tags.slice(0, 4)) {
    const label = tag.toUpperCase();
    const w = ctx.measureText(label).width + 26;
    if (chipX + w > 476) {
      chipX = 36;
      chipY += 46;
    }
    ctx.fillStyle = '#252c38';
    roundRect(ctx, chipX, chipY, w, 34, 6);
    ctx.fill();
    ctx.strokeStyle = '#3b4659';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(label, chipX + 13, chipY + 24);
    chipX += w + 10;
  }

  // Bottom prompt stripe
  ctx.fillStyle = isLatest ? '#d97706' : '#64748b';
  ctx.font = '600 20px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('INSPECT PRODUCT →', 36, 472);

  return finalizeTexture(key, canvas);
}

export function getTechPanelTexture(
  group: SkillGroup,
  index: number
): THREE.CanvasTexture {
  const key = `tech:${group.label}:${index}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512, 384);
  ctx.fillStyle = '#151921';
  ctx.fillRect(0, 0, 512, 384);

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 368);

  // Top header bar
  ctx.fillStyle = '#1f2530';
  ctx.fillRect(10, 10, 492, 82);

  ctx.fillStyle = '#d97706';
  ctx.font = '600 20px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(`BAY 0${index + 1} // STACK`, 30, 40);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 30px system-ui, sans-serif';
  ctx.fillText(group.label, 30, 76);

  // Skill chips grid
  let chipX = 30;
  let chipY = 122;
  ctx.font = '600 22px system-ui, sans-serif';
  for (const item of group.items) {
    const w = ctx.measureText(item).width + 32;
    if (chipX + w > 482) {
      chipX = 30;
      chipY += 54;
    }
    ctx.fillStyle = '#202633';
    roundRect(ctx, chipX, chipY, w, 40, 8);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(item, chipX + 16, chipY + 27);
    chipX += w + 12;
  }

  return finalizeTexture(key, canvas);
}

export function getKioskScreenTexture(): THREE.CanvasTexture {
  const key = 'kiosk-screen';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512, 384);
  ctx.fillStyle = '#131720';
  ctx.fillRect(0, 0, 512, 384);

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 364);

  ctx.fillStyle = '#d97706';
  ctx.font = '700 22px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('STORE DIRECTORY // FAST TRAVEL', 32, 54);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 34px system-ui, sans-serif';
  ctx.fillText('FAHIM.DEV MARKET', 32, 100);

  const lines = [
    '01 · Aisle 01 — SaaS & Platforms',
    '02 · Aisle 02 — Web & LMS',
    '03 · North Wall — Tech Stack',
    '04 · West — About & Experience',
    '05 · East — Checkout & Receipt',
  ];

  ctx.font = '500 22px system-ui, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(line, 32, 158 + i * 38);
  });

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 18px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('[CLICK KIOSK OR PRESS E TO JUMP]', 32, 352);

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

  const [canvas, ctx] = createCanvas(512, 192);
  ctx.fillStyle = '#161a22';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 180);

  ctx.fillStyle = '#d97706';
  ctx.font = '700 22px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText(code, 30, 52);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 38px system-ui, sans-serif';
  ctx.fillText(title, 30, 108);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 22px system-ui, sans-serif';
  ctx.fillText(subtitle, 30, 150);

  return finalizeTexture(key, canvas);
}

export function getContactShadowTexture(): THREE.CanvasTexture {
  const key = 'contact-shadow';
  const existing = textureCache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(128, 128);
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.22)');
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
