import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  Clock,
  Download,
  Heart,
  Layers,
  Maximize2,
  MessageCircle,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BILINGUAL_CARE_NOTES,
  BILINGUAL_FINISHES,
  BILINGUAL_LENGTHS,
  BILINGUAL_REMOVALS,
  BILINGUAL_SHAPES,
  BILINGUAL_VIBES,
  NAIL_ART_TIERS,
  POLISH_COLORS,
  SALON_INFO,
  SERVICES,
  SKIN_TONES,
  type NailArtTier,
  type ServiceItem,
} from '../data/salonData';
import { openBookingModal, usePolishesStore } from '../lib/store';

type NailShapeId = (typeof BILINGUAL_SHAPES)[number]['id'];
type NailLengthId = (typeof BILINGUAL_LENGTHS)[number]['id'];
type NailFinishId = (typeof BILINGUAL_FINISHES)[number]['id'];
type RemovalId = (typeof BILINGUAL_REMOVALS)[number]['id'];
type CareNoteId = (typeof BILINGUAL_CARE_NOTES)[number]['id'];
type VibeId = (typeof BILINGUAL_VIBES)[number]['id'];
type SkinToneId = (typeof SKIN_TONES)[number]['id'];
type ServiceCategoryTab = 'manicures' | 'enhancements' | 'pedicures';
type ArtScope = 'accent' | 'full';

const POLISH_VI_MAP: Record<string, string> = {
  oat: 'Trắng sữa yến mạch (Oat Milk)',
  'rose-sheer': 'Hồng thạch nude (Ballet Veil)',
  champagne: 'Kem ánh champagne (Champagne Silk)',
  rosewood: 'Hồng đất gỗ hồng (Rosewood)',
  matcha: 'Xanh matcha kem (Matcha Cream)',
  mocha: 'Nâu mocha ấm (Toasted Mocha)',
  cherry: 'Đỏ rượu cherry trầm (Cherry Espresso)',
  noir: 'Đen tuyền bóng (Ink Noir)',
};

const LOOKBOOK_CUSTOM_POLISH_MAP: Record<string, { name: string; viName: string }> = {
  '#EADAD3': { name: 'Rose Nude Veil', viName: 'Hồng nude nhẹ (Rose Nude)' },
  '#B67B7D': { name: 'Velvet Rosewood', viName: 'Hồng gỗ nhung (Velvet Rosewood)' },
  '#A66D49': { name: 'Amber Mocha', viName: 'Nâu hổ phách (Amber Mocha)' },
  '#EAE2D7': { name: 'Warm Cream Linen', viName: 'Kem ấm tự nhiên (Warm Cream)' },
  '#F3ECE5': { name: 'Bridal Milk Bath', viName: 'Trắng sữa cô dâu (Milk Bath)' },
  '#63222A': { name: 'Deep Cherry Gloss', viName: 'Đỏ cherry đậm (Deep Cherry)' },
  '#8FA38A': { name: 'Botanical Sage', viName: 'Xanh lá matcha dịu (Sage)' },
};

const SERVICE_TABS: Array<{ id: ServiceCategoryTab; label: string; hint: string }> = [
  { id: 'manicures', label: 'Manicures', hint: 'Natural & BIAB' },
  { id: 'enhancements', label: 'Extensions & Dip', hint: 'Gel-X, Acrylic, SNS' },
  { id: 'pedicures', label: 'Spa Pedicures', hint: 'Botanical Rituals' },
];

const BASE_SERVICES_BY_TAB: Record<ServiceCategoryTab, ServiceItem[]> = {
  manicures: SERVICES.filter((s) => s.category === 'manicures'),
  enhancements: SERVICES.filter((s) => s.category === 'enhancements'),
  pedicures: SERVICES.filter((s) => s.category === 'pedicures'),
};

const ALL_BASE_SERVICES: ServiceItem[] = [
  ...BASE_SERVICES_BY_TAB.manicures,
  ...BASE_SERVICES_BY_TAB.enhancements,
  ...BASE_SERVICES_BY_TAB.pedicures,
];

interface FingerSpec {
  id: 'index' | 'middle' | 'ring' | 'pinky';
  cx: number;
  cuticleY: number;
  fingerW: number;
  nailW: number;
  bedH: number;
  rot: number;
  isAccent: boolean;
}

const FINGERS: FingerSpec[] = [
  { id: 'index', cx: 118, cuticleY: 196, fingerW: 54, nailW: 38, bedH: 37, rot: -5.4, isAccent: false },
  { id: 'middle', cx: 194, cuticleY: 170, fingerW: 58, nailW: 41, bedH: 40, rot: -1.1, isAccent: true },
  { id: 'ring', cx: 268, cuticleY: 186, fingerW: 53, nailW: 37, bedH: 37, rot: 2.9, isAccent: true },
  { id: 'pinky', cx: 336, cuticleY: 222, fingerW: 45, nailW: 31, bedH: 32, rot: 7.4, isAccent: false },
];

/* -------------------------------------------------------------------------- */
/* Color & Geometry Utilities                                                 */
/* -------------------------------------------------------------------------- */

function parseHex(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 239, g: 230, b: 220 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  const r = clampByte(a.r * (1 - w) + b.r * w);
  const g = clampByte(a.g * (1 - w) + b.g * w);
  const bl = clampByte(a.b * (1 - w) + b.b * w);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${bl.toString(16).padStart(2, '0')}`;
}

function getRelativeLuminance(hex: string): number {
  const { r, g, b } = parseHex(hex);
  const norm = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (norm[0] ?? 0) + 0.7152 * (norm[1] ?? 0) + 0.0722 * (norm[2] ?? 0);
}

/**
 * Generates an anatomically balanced closed SVG path for a sculpted nail
 * in finger-local coordinates:
 * - x = 0 is the longitudinal nail axis
 * - y = 0 is the cuticle baseline (dipping gently to +5 at center)
 * - negative y extends toward the free-edge tip
 */
function buildNailPath(nailW: number, bedH: number, lengthScale: number, shape: NailShapeId): string {
  const hw = nailW / 2;
  // Scale free-edge extension gracefully for Short (0.72) -> XL (1.35)
  const freeH = Math.max(7, (lengthScale - 0.56) * nailW * 1.62);
  const tipY = -(bedH + freeH);
  const sideEndY = -bedH * 0.88;

  // Shared anatomical cuticle U-curve from bottom center -> right sidewall -> (tip) -> left sidewall -> bottom center
  const startRight = `M 0 4.5 C ${hw * 0.58} 4.5, ${hw} 1.2, ${hw} -6.5`;
  const finishLeft = `L ${-hw} -6.5 C ${-hw} 1.2, ${-hw * 0.58} 4.5, 0 4.5 Z`;

  switch (shape) {
    case 'Round': {
      const roundStart = Math.min(sideEndY, tipY + hw * 0.98);
      return [
        startRight,
        `L ${hw} ${roundStart.toFixed(2)}`,
        `C ${hw} ${(tipY + hw * 0.22).toFixed(2)}, ${(hw * 0.58).toFixed(2)} ${tipY.toFixed(2)}, 0 ${tipY.toFixed(2)}`,
        `C ${(-hw * 0.58).toFixed(2)} ${tipY.toFixed(2)}, ${-hw} ${(tipY + hw * 0.22).toFixed(2)}, ${-hw} ${roundStart.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
    case 'Squoval': {
      const cr = Math.min(hw * 0.42, freeH * 0.65 + 4);
      const topSideY = tipY + cr;
      const flatHalf = hw * 0.56;
      return [
        startRight,
        `L ${hw} ${topSideY.toFixed(2)}`,
        `C ${hw} ${(tipY + cr * 0.28).toFixed(2)}, ${(flatHalf + cr * 0.48).toFixed(2)} ${(tipY + 0.9).toFixed(2)}, ${flatHalf.toFixed(2)} ${(tipY + 0.6).toFixed(2)}`,
        `Q 0 ${(tipY - 0.8).toFixed(2)}, ${(-flatHalf).toFixed(2)} ${(tipY + 0.6).toFixed(2)}`,
        `C ${(-flatHalf - cr * 0.48).toFixed(2)} ${(tipY + 0.9).toFixed(2)}, ${-hw} ${(tipY + cr * 0.28).toFixed(2)}, ${-hw} ${topSideY.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
    case 'Square': {
      const cr = 2.4;
      const topSideY = tipY + cr;
      const topHalf = hw - cr * 0.85;
      return [
        startRight,
        `L ${hw} ${topSideY.toFixed(2)}`,
        `Q ${hw} ${tipY.toFixed(2)}, ${topHalf.toFixed(2)} ${tipY.toFixed(2)}`,
        `L ${(-topHalf).toFixed(2)} ${tipY.toFixed(2)}`,
        `Q ${-hw} ${tipY.toFixed(2)}, ${-hw} ${topSideY.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
    case 'Oval': {
      const taperStart = -bedH * 0.68;
      return [
        startRight,
        `L ${hw} ${taperStart.toFixed(2)}`,
        `C ${hw} ${(tipY + (taperStart - tipY) * 0.42).toFixed(2)}, ${(hw * 0.52).toFixed(2)} ${tipY.toFixed(2)}, 0 ${tipY.toFixed(2)}`,
        `C ${(-hw * 0.52).toFixed(2)} ${tipY.toFixed(2)}, ${-hw} ${(tipY + (taperStart - tipY) * 0.42).toFixed(2)}, ${-hw} ${taperStart.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
    case 'Almond': {
      const taperStart = -bedH * 0.65;
      const span = taperStart - tipY;
      const tipSoft = hw * 0.14;
      return [
        startRight,
        `L ${hw} ${taperStart.toFixed(2)}`,
        `C ${(hw * 0.96).toFixed(2)} ${(taperStart - span * 0.48).toFixed(2)}, ${(hw * 0.44).toFixed(2)} ${(tipY + span * 0.14).toFixed(2)}, ${tipSoft.toFixed(2)} ${(tipY + 1.4).toFixed(2)}`,
        `Q 0 ${(tipY - 1.2).toFixed(2)}, ${(-tipSoft).toFixed(2)} ${(tipY + 1.4).toFixed(2)}`,
        `C ${(-hw * 0.44).toFixed(2)} ${(tipY + span * 0.14).toFixed(2)}, ${(-hw * 0.96).toFixed(2)} ${(taperStart - span * 0.48).toFixed(2)}, ${-hw} ${taperStart.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
    case 'Coffin': {
      const taperStart = -bedH * 0.72;
      const tipHalf = hw * (lengthScale >= 1.1 ? 0.41 : 0.49);
      const bevel = 1.6;
      return [
        startRight,
        `L ${hw} ${taperStart.toFixed(2)}`,
        `L ${(tipHalf + bevel * 0.6).toFixed(2)} ${(tipY + bevel).toFixed(2)}`,
        `Q ${tipHalf.toFixed(2)} ${tipY.toFixed(2)}, ${(tipHalf - bevel).toFixed(2)} ${tipY.toFixed(2)}`,
        `L ${(-tipHalf + bevel).toFixed(2)} ${tipY.toFixed(2)}`,
        `Q ${(-tipHalf).toFixed(2)} ${tipY.toFixed(2)}, ${(-tipHalf - bevel * 0.6).toFixed(2)} ${(tipY + bevel).toFixed(2)}`,
        `L ${-hw} ${taperStart.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
    case 'Stiletto': {
      const taperStart = -bedH * 0.66;
      const span = taperStart - tipY;
      return [
        startRight,
        `L ${hw} ${taperStart.toFixed(2)}`,
        `C ${(hw * 0.88).toFixed(2)} ${(taperStart - span * 0.42).toFixed(2)}, ${(hw * 0.28).toFixed(2)} ${(tipY + span * 0.22).toFixed(2)}, 1.1 ${(tipY + 1.4).toFixed(2)}`,
        `Q 0 ${(tipY - 1.5).toFixed(2)}, -1.1 ${(tipY + 1.4).toFixed(2)}`,
        `C ${(-hw * 0.28).toFixed(2)} ${(tipY + span * 0.22).toFixed(2)}, ${(-hw * 0.88).toFixed(2)} ${(taperStart - span * 0.42).toFixed(2)}, ${-hw} ${taperStart.toFixed(2)}`,
        finishLeft,
      ].join(' ');
    }
  }
}

function getTipY(nailW: number, bedH: number, lengthScale: number): number {
  const freeH = Math.max(7, (lengthScale - 0.56) * nailW * 1.62);
  return -(bedH + freeH);
}

/**
 * Generates an anatomically contoured sculpted finger silhouette in finger-local coords.
 */
function buildFingerPath(fingerW: number, bedH: number): string {
  const fw = fingerW / 2;
  const tipCapY = -(bedH + 8.5);
  return [
    `M ${-fw * 1.04} 210`,
    `L ${-fw * 1.01} 68`,
    `C ${-fw * 1.04} 50, ${-fw * 0.99} 26, ${-fw} -8`,
    `C ${-fw} ${tipCapY + 12}, ${-fw * 0.62} ${tipCapY}, 0 ${tipCapY}`,
    `C ${fw * 0.62} ${tipCapY}, ${fw} ${tipCapY + 12}, ${fw} -8`,
    `C ${fw * 0.99} 26, ${fw * 1.04} 50, ${fw * 1.01} 68`,
    `L ${fw * 1.04} 210 Z`,
  ].join(' ');
}

/* -------------------------------------------------------------------------- */
/* HTML5 Canvas Editorial PNG Brief Generator (1080 x 1350)                   */
/* -------------------------------------------------------------------------- */

interface BriefRow {
  labelEn: string;
  labelVi: string;
  valueEn: string;
  valueVi: string;
  highlight?: boolean;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : ['—'];
}

function downloadBriefAsPng(params: {
  polishHex: string;
  polishNameEn: string;
  shapeEn: string;
  lengthEn: string;
  finishEn: string;
  estRange: string;
  estMinutes: number;
  rows: BriefRow[];
}): boolean {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // 1. Warm Oat Paper Canvas Background
  ctx.fillStyle = '#F8F4EE';
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle architectural cream card border
  drawRoundedRect(ctx, 38, 38, 1004, 1274, 28);
  ctx.fillStyle = '#FDFBF7';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(35, 27, 23, 0.14)';
  ctx.stroke();

  // Top editorial accent ribbon
  drawRoundedRect(ctx, 38, 38, 1004, 12, 6);
  ctx.fillStyle = '#735329';
  ctx.fill();

  // 2. Salon Brand Header
  ctx.fillStyle = '#6F6057';
  ctx.font = '600 18px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GREENLEIGH AT CROSSROADS  ·  MIDDLE RIVER, MD', 540, 104);

  ctx.fillStyle = '#231B17';
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(SALON_INFO.name, 540, 168);

  // Bilingual ticket badge
  drawRoundedRect(ctx, 250, 192, 580, 44, 22);
  ctx.fillStyle = '#F1EAE0';
  ctx.fill();
  ctx.fillStyle = '#231B17';
  ctx.font = '700 17px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('BILINGUAL NAIL BRIEF  ·  PHIẾU TƯ VẤN CHO THỢ NAIL', 540, 220);

  // 3. Polish Swatch + Live Estimate Summary Card
  drawRoundedRect(ctx, 76, 260, 928, 134, 22);
  ctx.fillStyle = '#F8F4EE';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(35, 27, 23, 0.12)';
  ctx.stroke();

  // Swatch Dot with Soft Specular Gloss
  const swatchX = 148;
  const swatchY = 327;
  ctx.save();
  ctx.beginPath();
  ctx.arc(swatchX, swatchY, 40, 0, Math.PI * 2);
  ctx.fillStyle = params.polishHex;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(35, 27, 23, 0.22)';
  ctx.stroke();

  // Subtle curved gloss highlight inside swatch dot
  ctx.beginPath();
  ctx.ellipse(swatchX - 13, swatchY - 12, 8, 18, -0.45, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
  ctx.fill();
  ctx.restore();

  // Center spec text
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6F6057';
  ctx.font = '700 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('SELECTED LOOK & FINISH', 214, 304);

  ctx.fillStyle = '#231B17';
  ctx.font = '700 28px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(`${params.shapeEn} · ${params.lengthEn} · ${params.finishEn}`, 214, 338);

  ctx.fillStyle = '#564840';
  ctx.font = '500 19px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(`Shade: ${params.polishNameEn}`, 214, 368);

  // Right Estimate Badge
  drawRoundedRect(ctx, 738, 282, 240, 90, 16);
  ctx.fillStyle = '#231B17';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#EFE4D2';
  ctx.font = '600 14px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('ESTIMATED TOTAL', 858, 308);
  ctx.fillStyle = '#FDFBF7';
  ctx.font = '700 30px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(params.estRange, 858, 342);
  ctx.fillStyle = '#DFD3C3';
  ctx.font = '500 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(`~${params.estMinutes} mins chair time`, 858, 364);

  // 4. Dual-Language Table Column Headers
  const tableX = 76;
  const tableW = 928;
  const splitX = tableX + tableW * 0.48;
  let cursorY = 420;

  drawRoundedRect(ctx, tableX, cursorY, tableW, 48, 12);
  ctx.fillStyle = '#231B17';
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FDFBF7';
  ctx.font = '700 16px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('CLIENT SUMMARY (ENGLISH)', tableX + 24, cursorY + 30);
  ctx.fillStyle = '#EFE4D2';
  ctx.fillText('TIẾNG VIỆT (CHO THỢ NAIL)', splitX + 24, cursorY + 30);

  cursorY += 58;

  // 5. Render All Dynamic Rows with Safe Text Wrapping
  const leftMaxW = splitX - tableX - 42;
  const rightMaxW = tableX + tableW - splitX - 42;

  params.rows.forEach((row, idx) => {
    ctx.font = '600 20px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
    const enLines = wrapCanvasText(ctx, row.valueEn, leftMaxW);
    ctx.font = '700 22px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
    const viLines = wrapCanvasText(ctx, row.valueVi, rightMaxW);

    const lineCount = Math.max(enLines.length, viLines.length);
    const rowH = Math.max(76, 42 + lineCount * 28);

    // Prevent overflow above footer
    if (cursorY + rowH > 1170) return;

    drawRoundedRect(ctx, tableX, cursorY, tableW, rowH, 12);
    ctx.fillStyle = row.highlight ? '#EFE4D2' : idx % 2 === 0 ? '#F8F4EE' : '#FDFBF7';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(35, 27, 23, 0.08)';
    ctx.stroke();

    // Vertical column divider
    ctx.beginPath();
    ctx.moveTo(splitX, cursorY + 12);
    ctx.lineTo(splitX, cursorY + rowH - 12);
    ctx.strokeStyle = 'rgba(35, 27, 23, 0.14)';
    ctx.stroke();

    // Labels
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6F6057';
    ctx.font = '700 13px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(row.labelEn.toUpperCase(), tableX + 22, cursorY + 24);
    ctx.fillStyle = '#735329';
    ctx.fillText(row.labelVi.toUpperCase(), splitX + 22, cursorY + 24);

    // English value lines
    ctx.fillStyle = '#231B17';
    ctx.font = '600 19px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
    enLines.forEach((line, lIdx) => {
      ctx.fillText(line, tableX + 22, cursorY + 50 + lIdx * 26);
    });

    // Vietnamese value lines (extra crisp for nail technicians)
    ctx.fillStyle = '#18110E';
    ctx.font = '700 21px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
    viLines.forEach((line, lIdx) => {
      ctx.fillText(line, splitX + 22, cursorY + 51 + lIdx * 28);
    });

    cursorY += rowH + 8;
  });

  // 6. Editorial Footer & Address
  ctx.beginPath();
  ctx.moveTo(76, 1188);
  ctx.lineTo(1004, 1188);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(35, 27, 23, 0.14)';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#564840';
  ctx.font = 'italic 18px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(
    'Transparent estimate — exact quote confirmed by your artist before we begin.  ·  Ước tính tham khảo, xác nhận giá trước khi làm.',
    540,
    1222
  );

  ctx.fillStyle = '#231B17';
  ctx.font = '700 19px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(
    `${SALON_INFO.addressLine1}, ${SALON_INFO.addressLine2}  ·  ${SALON_INFO.phoneDisplay}`,
    540,
    1260
  );

  ctx.fillStyle = '#73635A';
  ctx.font = '500 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Polishes Studio Concierge  ·  Show this brief to your technician at check-in', 540, 1290);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = 'polishes-nail-brief.png';
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}

/* -------------------------------------------------------------------------- */
/* Mini Shape Silhouette Icon (Shares Exact Parametric Geometry)              */
/* -------------------------------------------------------------------------- */

function MiniShapeIcon({ shape, active }: { shape: NailShapeId; active: boolean }) {
  const path = useMemo(() => buildNailPath(20, 16, 1.05, shape), [shape]);
  return (
    <svg
      viewBox="-15 -34 30 42"
      className="h-7 w-5 shrink-0"
      aria-hidden="true"
    >
      <path
        d={path}
        fill={active ? 'currentColor' : 'rgba(35, 27, 23, 0.08)'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Interactive 2D SVG 4-Fingertip Studio Visualizer                           */
/* -------------------------------------------------------------------------- */

interface NailVisualizerProps {
  shape: NailShapeId;
  lengthScale: number;
  skinTone: (typeof SKIN_TONES)[number];
  polishHex: string;
  finish: NailFinishId;
  artTier: NailArtTier['tier'];
  artScope: ArtScope;
  shapeLabelEn: string;
  shapeLabelVi: string;
  shapeTip: string;
  lengthLabelEn: string;
  lengthLabelVi: string;
}

function InteractiveNailVisualizer({
  shape,
  lengthScale,
  skinTone,
  polishHex,
  finish,
  artTier,
  artScope,
  shapeLabelEn,
  shapeLabelVi,
  shapeTip,
  lengthLabelEn,
  lengthLabelVi,
}: NailVisualizerProps) {
  const uid = useId().replace(/:/g, '');

  const palette = useMemo(() => {
    const lum = getRelativeLuminance(polishHex);
    const isDark = lum < 0.24;
    const isLight = lum > 0.62;
    return {
      isDark,
      isLight,
      baseEdge: mixHex(polishHex, '#18100C', isDark ? 0.36 : 0.22),
      baseHighlight: mixHex(polishHex, '#FFFFFF', isDark ? 0.22 : 0.34),
      cateyeCore: mixHex(polishHex, '#FFF7ED', isDark ? 0.56 : 0.72),
      cateyeDeep: mixHex(polishHex, '#120C0A', 0.45),
      auraColor: isDark ? '#F3B89E' : isLight ? '#D48A7E' : '#F8E3D0',
      frenchTip: isDark ? '#F5EDE3' : isLight ? '#FCF8F3' : '#FAF3EA',
      frenchOutline: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(35,27,23,0.14)',
      botanicalStroke: isDark ? '#F3E7D8' : '#5E6E58',
      goldAccent: '#D9B675',
      skinHighlight: mixHex(skinTone.hex, '#FFF5EC', 0.26),
      skinDeep: mixHex(skinTone.shadow, '#24140D', 0.22),
      naturalNailBed: mixHex(skinTone.hex, '#EBBFB6', 0.42),
    };
  }, [polishHex, skinTone.hex, skinTone.shadow]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#231B17]/12 bg-[#EFE7DB]">
      {/* Studio Top Bar Overlay */}
      <div className="pointer-events-none absolute inset-x-4 top-3.5 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#231B17]/10 bg-[#FDFBF7]/90 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#564840] uppercase backdrop-blur-sm">
          <Sparkles className="h-3 w-3 accent-text" aria-hidden="true" />
          Live Studio Preview
        </span>
        <span className="rounded-full border border-[#231B17]/12 bg-[#231B17]/90 px-3 py-1 text-[11px] font-semibold text-[#FDFBF7] shadow-xs backdrop-blur-sm">
          {shapeLabelEn} · {lengthLabelEn}
        </span>
      </div>

      {/* Featherweight Artist-Grade SVG Canvas */}
      <svg
        viewBox="0 0 460 338"
        className="block h-auto w-full select-none"
        role="img"
        aria-label={`Interactive manicure preview showing ${lengthLabelEn} ${shapeLabelEn} nails in ${finish} finish on ${skinTone.name} skin tone`}
      >
        <defs>
          {/* Warm Travertine Studio Plinth Backdrop */}
          <radialGradient id={`${uid}-bg`} cx="24%" cy="18%" r="86%">
            <stop offset="0%" stopColor="#FAF5EE" />
            <stop offset="52%" stopColor="#EFE6DA" />
            <stop offset="100%" stopColor="#E1D5C5" />
          </radialGradient>

          <linearGradient id={`${uid}-stone-slab`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F7F0E6" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#E2D5C3" stopOpacity="0.88" />
          </linearGradient>

          {/* Soft Studio Sunlight Cast */}
          <radialGradient id={`${uid}-sunbeam`} cx="18%" cy="14%" r="58%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Cylindrical 3D Skin Gradient */}
          <linearGradient id={`${uid}-skin`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={skinTone.shadow} />
            <stop offset="28%" stopColor={palette.skinHighlight} />
            <stop offset="64%" stopColor={skinTone.hex} />
            <stop offset="90%" stopColor={skinTone.shadow} />
            <stop offset="100%" stopColor={palette.skinDeep} />
          </linearGradient>

          {/* Warm Fingertip Pad Soft Light */}
          <radialGradient id={`${uid}-pad-light`} cx="38%" cy="22%" r="65%">
            <stop offset="0%" stopColor="#FFF7EE" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFF7EE" stopOpacity="0" />
          </radialGradient>

          {/* Base Nail Polish Cylindrical Shading */}
          <linearGradient id={`${uid}-polish`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.baseEdge} />
            <stop offset="26%" stopColor={palette.baseHighlight} />
            <stop offset="58%" stopColor={polishHex} />
            <stop offset="100%" stopColor={palette.baseEdge} />
          </linearGradient>

          {/* Natural Nail Bed Base (for Translucent Jelly Finish) */}
          <linearGradient id={`${uid}-natural-bed`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5ECE1" />
            <stop offset="40%" stopColor="#F2E4DA" />
            <stop offset="56%" stopColor={palette.naturalNailBed} />
            <stop offset="100%" stopColor={mixHex(palette.naturalNailBed, '#C98A84', 0.2)} />
          </linearGradient>

          {/* Velvet Matte Soft Diffused Sheen */}
          <linearGradient id={`${uid}-matte`} x1="0%" y1="0%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="35%" stopColor="#FFF9F2" stopOpacity="0.2" />
            <stop offset="72%" stopColor="#000000" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
          </linearGradient>

          {/* Velvet Cat-Eye Diagonal Luminous Shimmer Band */}
          <linearGradient id={`${uid}-cateye-base`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.cateyeDeep} />
            <stop offset="50%" stopColor={polishHex} />
            <stop offset="100%" stopColor={palette.cateyeDeep} />
          </linearGradient>
          <linearGradient id={`${uid}-cateye-band`} x1="12%" y1="4%" x2="92%" y2="88%">
            <stop offset="0%" stopColor={palette.cateyeCore} stopOpacity="0" />
            <stop offset="28%" stopColor={palette.cateyeCore} stopOpacity="0.18" />
            <stop offset="47%" stopColor="#FFFDF9" stopOpacity="0.76" />
            <stop offset="55%" stopColor={palette.cateyeCore} stopOpacity="0.88" />
            <stop offset="72%" stopColor={palette.cateyeCore} stopOpacity="0.16" />
            <stop offset="100%" stopColor={palette.cateyeCore} stopOpacity="0" />
          </linearGradient>

          {/* Glazed Donut Pearlescent Iridescent Chrome Gradient */}
          <linearGradient id={`${uid}-chrome`} x1="8%" y1="6%" x2="96%" y2="94%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="24%" stopColor="#FBECE5" stopOpacity="0.46" />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="70%" stopColor="#E9DCF0" stopOpacity="0.44" />
            <stop offset="88%" stopColor="#F4E2C8" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.34" />
          </linearGradient>

          {/* Tier 2 Soft Airbrushed Aura Glow */}
          <radialGradient id={`${uid}-aura`} cx="50%" cy="54%" r="44%">
            <stop offset="0%" stopColor={palette.auraColor} stopOpacity="0.82" />
            <stop offset="52%" stopColor={palette.auraColor} stopOpacity="0.42" />
            <stop offset="100%" stopColor={palette.auraColor} stopOpacity="0" />
          </radialGradient>

          {/* Soft Ground Drop Shadow Filter */}
          <filter id={`${uid}-finger-shadow`} x="-25%" y="-15%" width="160%" height="145%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
            <feOffset dx="9" dy="7" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.14" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Nail Plate Soft Contact Shadow */}
          <filter id={`${uid}-nail-shadow`} x="-20%" y="-20%" width="145%" height="145%">
            <feDropShadow dx="0.8" dy="1.8" stdDeviation="1.4" floodColor="#1D120D" floodOpacity="0.22" />
          </filter>

          {/* Clip Paths Per Finger Nail */}
          {FINGERS.map((f) => (
            <clipPath key={f.id} id={`${uid}-clip-${f.id}`}>
              <path d={buildNailPath(f.nailW, f.bedH, lengthScale, shape)} />
            </clipPath>
          ))}
        </defs>

        {/* Travertine Studio Backdrop & Architectural Curves */}
        <rect x="0" y="0" width="460" height="338" fill={`url(#${uid}-bg)`} />
        <ellipse cx="236" cy="318" rx="230" ry="122" fill={`url(#${uid}-stone-slab)`} />
        <path
          d="M -20 264 Q 140 218, 290 252 T 490 230 L 490 350 L -20 350 Z"
          fill="#E5D9C8"
          opacity="0.45"
        />
        <circle cx="94" cy="64" r="145" fill={`url(#${uid}-sunbeam)`} />
        {/* Delicate sculptural travertine vein lines */}
        <path
          d="M 28 112 Q 130 96, 218 118 T 432 94"
          fill="none"
          stroke="#C7B69F"
          strokeWidth="1"
          opacity="0.34"
        />
        <path
          d="M 14 218 Q 160 198, 305 224 T 450 202"
          fill="none"
          stroke="#C7B69F"
          strokeWidth="0.9"
          opacity="0.26"
        />

        {/* Render 4 Anatomically Sculpted Fingertips */}
        {FINGERS.map((finger) => {
          const fingerPath = buildFingerPath(finger.fingerW, finger.bedH);
          const nailPath = buildNailPath(finger.nailW, finger.bedH, lengthScale, shape);
          const tipY = getTipY(finger.nailW, finger.bedH, lengthScale);
          const totalH = Math.abs(tipY) + 4.5;
          const hw = finger.nailW / 2;
          const showArtOnNail = artTier > 0 && (artScope === 'full' || finger.isAccent);

          return (
            <g
              key={finger.id}
              transform={`translate(${finger.cx}, ${finger.cuticleY}) rotate(${finger.rot})`}
            >
              {/* Sculpted Finger Body */}
              <g filter={`url(#${uid}-finger-shadow)`}>
                <path d={fingerPath} fill={`url(#${uid}-skin)`} />
                <path d={fingerPath} fill={`url(#${uid}-pad-light)`} />
              </g>

              {/* Soft Lateral Highlight + Anatomical Knuckle Creases */}
              <path
                d={`M ${-finger.fingerW * 0.28} 12 C ${-finger.fingerW * 0.27} 48, ${-finger.fingerW * 0.25} 92, ${-finger.fingerW * 0.24} 140`}
                fill="none"
                stroke="#FFF7EE"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.12"
              />
              <path
                d={`M ${-finger.fingerW * 0.29} 54 Q 0 58, ${finger.fingerW * 0.29} 54`}
                fill="none"
                stroke={palette.skinDeep}
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.2"
              />
              <path
                d={`M ${-finger.fingerW * 0.23} 61 Q 0 64.5, ${finger.fingerW * 0.23} 61`}
                fill="none"
                stroke={palette.skinDeep}
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.14"
              />

              {/* Recessed Cuticle Fold Shadow */}
              <path
                d={`M ${-hw - 1.4} -6 C ${-hw - 0.8} 2.6, ${-hw * 0.56} 6.6, 0 6.6 C ${hw * 0.56} 6.6, ${hw + 0.8} 2.6, ${hw + 1.4} -6`}
                fill="none"
                stroke={palette.skinDeep}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.34"
              />

              {/* Sculpted Nail Plate */}
              <g filter={`url(#${uid}-nail-shadow)`}>
                {/* Natural Nail Underlay (Visible beneath Jelly finish) */}
                {finish === 'jelly' && (
                  <g clipPath={`url(#${uid}-clip-${finger.id})`}>
                    <path d={nailPath} fill={`url(#${uid}-natural-bed)`} />
                    {/* Subtle natural free-edge smile line */}
                    <path
                      d={`M ${-hw - 2} ${-finger.bedH + 2} Q 0 ${-finger.bedH + 8}, ${hw + 2} ${-finger.bedH + 2} L ${hw + 2} ${tipY - 4} L ${-hw - 2} ${tipY - 4} Z`}
                      fill="#FAF3EB"
                      opacity="0.52"
                    />
                  </g>
                )}

                {/* Main Polish Layer */}
                <path
                  d={nailPath}
                  fill={finish === 'cateye' ? `url(#${uid}-cateye-base)` : `url(#${uid}-polish)`}
                  fillOpacity={finish === 'jelly' ? 0.64 : 1}
                />

                {/* Clipped Finish & Art Overlays */}
                <g clipPath={`url(#${uid}-clip-${finger.id})`}>
                  {/* Subtle Lunula Soft Depth near Cuticle */}
                  <ellipse
                    cx="0"
                    cy="3.5"
                    rx={hw * 0.54}
                    ry="6.5"
                    fill="#FFFFFF"
                    opacity={finish === 'jelly' ? 0.28 : 0.08}
                  />

                  {/* Finish-Specific Optical Effects */}
                  {finish === 'matte' && (
                    <rect x={-hw - 4} y={tipY - 4} width={finger.nailW + 8} height={totalH + 10} fill={`url(#${uid}-matte)`} />
                  )}

                  {finish === 'cateye' && (
                    <>
                      <rect
                        x={-hw - 4}
                        y={tipY - 4}
                        width={finger.nailW + 8}
                        height={totalH + 10}
                        fill={`url(#${uid}-cateye-band)`}
                      />
                      {/* Subtle magnetic velvet light scatter */}
                      <ellipse
                        cx={-hw * 0.08}
                        cy={tipY * 0.48}
                        rx={hw * 0.68}
                        ry={totalH * 0.22}
                        transform={`rotate(-26 ${-hw * 0.08} ${tipY * 0.48})`}
                        fill="#FFFDF9"
                        opacity="0.22"
                      />
                    </>
                  )}

                  {finish === 'chrome' && (
                    <>
                      <rect
                        x={-hw - 4}
                        y={tipY - 4}
                        width={finger.nailW + 8}
                        height={totalH + 10}
                        fill={`url(#${uid}-chrome)`}
                      />
                      <ellipse
                        cx={-hw * 0.28}
                        cy={tipY * 0.52}
                        rx={hw * 0.22}
                        ry={totalH * 0.4}
                        fill="#FFFFFF"
                        opacity="0.52"
                      />
                    </>
                  )}

                  {/* Delicate Nail Art Overlays Reacting to Art Tier & Scope */}
                  {showArtOnNail && artTier === 1 && (
                    <g>
                      {/* Crisp Micro-French Tip Rim */}
                      <path
                        d={`M ${-hw - 2} ${tipY + 7.5} Q 0 ${tipY + 13.5}, ${hw + 2} ${tipY + 7.5} L ${hw + 2} ${tipY - 4} L ${-hw - 2} ${tipY - 4} Z`}
                        fill={palette.frenchTip}
                        opacity="0.92"
                      />
                      <path
                        d={`M ${-hw - 2} ${tipY + 7.5} Q 0 ${tipY + 13.5}, ${hw + 2} ${tipY + 7.5}`}
                        fill="none"
                        stroke={palette.frenchOutline}
                        strokeWidth="0.7"
                      />
                      {/* Minimal pearl cuticle accent dot */}
                      {finger.isAccent && (
                        <circle cx="0" cy="-6" r="1.8" fill={palette.goldAccent} opacity="0.92" />
                      )}
                    </g>
                  )}

                  {showArtOnNail && artTier === 2 && (
                    <g>
                      {/* Airbrushed Soft Center Aura Glow */}
                      <ellipse
                        cx="0"
                        cy={tipY * 0.48}
                        rx={hw * 0.86}
                        ry={totalH * 0.36}
                        fill={`url(#${uid}-aura)`}
                      />
                      {/* Delicate Minimalist Ribbon Swirl */}
                      <path
                        d={`M ${-hw * 0.85} ${tipY * 0.25} C ${-hw * 0.2} ${tipY * 0.42}, ${hw * 0.35} ${tipY * 0.24}, ${hw * 0.9} ${tipY * 0.58}`}
                        fill="none"
                        stroke={palette.frenchTip}
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        opacity="0.72"
                      />
                    </g>
                  )}

                  {showArtOnNail && artTier === 3 && (
                    <g>
                      {/* Fine-Line Editorial Botanical Stem & Petals */}
                      <path
                        d={`M ${-hw * 0.16} -5 C ${-hw * 0.05} ${tipY * 0.32}, ${hw * 0.14} ${tipY * 0.52}, ${-hw * 0.04} ${tipY * 0.78}`}
                        fill="none"
                        stroke={palette.botanicalStroke}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        opacity="0.88"
                      />
                      <ellipse
                        cx={-hw * 0.24}
                        cy={tipY * 0.46}
                        rx="4.2"
                        ry="2"
                        transform={`rotate(-32 ${-hw * 0.24} ${tipY * 0.46})`}
                        fill={palette.frenchTip}
                        opacity="0.9"
                      />
                      <ellipse
                        cx={hw * 0.24}
                        cy={tipY * 0.6}
                        rx="4.4"
                        ry="2"
                        transform={`rotate(28 ${hw * 0.24} ${tipY * 0.6})`}
                        fill={palette.frenchTip}
                        opacity="0.9"
                      />
                      {/* Subtle Gold Leaf Flecks */}
                      <polygon
                        points={`${hw * 0.25},${tipY * 0.24} ${hw * 0.42},${tipY * 0.27} ${hw * 0.34},${tipY * 0.34}`}
                        fill={palette.goldAccent}
                        opacity="0.88"
                      />
                      {/* Sculpted Clear 3D Water Dewdrop */}
                      <circle
                        cx={-hw * 0.24}
                        cy={tipY * 0.72}
                        r="3.2"
                        fill="#FFFFFF"
                        fillOpacity="0.34"
                        stroke="#FFFFFF"
                        strokeWidth="0.7"
                        strokeOpacity="0.85"
                      />
                      <circle cx={-hw * 0.3} cy={tipY * 0.75} r="0.95" fill="#FFFFFF" opacity="0.95" />
                    </g>
                  )}

                  {showArtOnNail && artTier === 4 && (
                    <g>
                      {/* Isolated Champagne Chrome Framing Arc */}
                      <path
                        d={`M ${-hw * 0.64} ${tipY * 0.74} Q 0 ${tipY * 0.9}, ${hw * 0.64} ${tipY * 0.74}`}
                        fill="none"
                        stroke={palette.goldAccent}
                        strokeWidth="1.45"
                        strokeLinecap="round"
                        opacity="0.92"
                      />
                      {/* Couture Bridal Micro-Pearl Cluster Near Cuticle */}
                      <circle cx="0" cy="-7.2" r="2.7" fill="#FFFDF9" stroke="#C8B9A6" strokeWidth="0.6" />
                      <circle cx="-0.7" cy="-8" r="0.8" fill="#FFFFFF" />
                      <circle cx="-5.2" cy="-5.2" r="1.8" fill="#FFFDF9" stroke="#C8B9A6" strokeWidth="0.5" />
                      <circle cx="5.2" cy="-5.2" r="1.8" fill="#FFFDF9" stroke="#C8B9A6" strokeWidth="0.5" />
                      {/* Fine Couture Starlight Glint */}
                      <path
                        d={`M ${hw * 0.24} ${tipY * 0.48} L ${hw * 0.24} ${tipY * 0.48 - 5} M ${hw * 0.24} ${tipY * 0.48} L ${hw * 0.24} ${tipY * 0.48 + 5} M ${hw * 0.24 - 4} ${tipY * 0.48} L ${hw * 0.24 + 4} ${tipY * 0.48}`}
                        stroke={palette.goldAccent}
                        strokeWidth="1"
                        strokeLinecap="round"
                        opacity="0.92"
                      />
                    </g>
                  )}

                  {/* Crisp Glass Specular Highlight (Glossy, Jelly, Cat-Eye & Chrome Top Coat) */}
                  {finish !== 'matte' && (
                    <g>
                      <path
                        d={`M ${-hw * 0.5} -5 C ${-hw * 0.54} ${tipY * 0.34}, ${-hw * 0.44} ${tipY * 0.68}, ${-hw * 0.24} ${tipY * 0.86}`}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={finish === 'jelly' ? 3.2 : finish === 'chrome' ? 3.4 : 2.6}
                        strokeLinecap="round"
                        opacity={finish === 'jelly' ? 0.76 : palette.isDark ? 0.62 : 0.78}
                      />
                      {/* Tight secondary glass pinpoint */}
                      <circle
                        cx={-hw * 0.4}
                        cy={tipY * 0.22}
                        r="1.35"
                        fill="#FFFFFF"
                        opacity="0.85"
                      />
                      {/* Subtle opposite rim reflection */}
                      <path
                        d={`M ${hw * 0.68} -4 C ${hw * 0.7} ${tipY * 0.32}, ${hw * 0.64} ${tipY * 0.56}, ${hw * 0.46} ${tipY * 0.74}`}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.15"
                        strokeLinecap="round"
                        opacity={palette.isDark ? 0.26 : 0.44}
                      />
                    </g>
                  )}
                </g>

                {/* Subtle Nail Perimeter Edge Catchlight */}
                <path
                  d={nailPath}
                  fill="none"
                  stroke={palette.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(35,27,23,0.13)'}
                  strokeWidth="0.9"
                />
              </g>
            </g>
          );
        })}
      </svg>

      {/* Bottom Editorial Lifestyle Fit & Bilingual Shape Strip */}
      <div className="border-t border-[#231B17]/10 bg-[#FDFBF7]/95 px-4 py-3 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#231B17]">
            <span className="inline-block h-2 w-2 rounded-full accent-bg" aria-hidden="true" />
            <span>
              {shapeLabelEn} — <span className="font-normal text-[#564840]">{shapeTip}</span>
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#6F6057]">
            {shapeLabelVi} · {lengthLabelVi}
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Flagship Component: NailStudioConcierge                               */
/* -------------------------------------------------------------------------- */

export function NailStudioConcierge() {
  const { conciergePrefill } = usePolishesStore();

  const [removalId, setRemovalId] = useState<RemovalId>('none');
  const [baseServiceId, setBaseServiceId] = useState<string>(conciergePrefill.baseServiceId);
  const [serviceTab, setServiceTab] = useState<ServiceCategoryTab>(() => {
    const found = ALL_BASE_SERVICES.find((s) => s.id === conciergePrefill.baseServiceId);
    if (found && (found.category === 'manicures' || found.category === 'enhancements' || found.category === 'pedicures')) {
      return found.category;
    }
    return 'enhancements';
  });
  const [shape, setShape] = useState<NailShapeId>(conciergePrefill.shape);
  const [length, setLength] = useState<NailLengthId>(conciergePrefill.length);
  const [finish, setFinish] = useState<NailFinishId>(conciergePrefill.finish);
  const [polishHex, setPolishHex] = useState<string>(conciergePrefill.polishHex);
  const [skinToneId, setSkinToneId] = useState<SkinToneId>('warm-ivory');
  const [artTier, setArtTier] = useState<NailArtTier['tier']>(conciergePrefill.artTier);
  const [artScope, setArtScope] = useState<ArtScope>('full');
  const [careNoteIds, setCareNoteIds] = useState<CareNoteId[]>([]);
  const [vibeId, setVibeId] = useState<VibeId>('quiet');
  const [loadedLookTitle, setLoadedLookTitle] = useState<string | undefined>(conciergePrefill.lookTitle);

  const [chairModeOpen, setChairModeOpen] = useState(false);
  const [pngStatus, setPngStatus] = useState<'idle' | 'saved'>('idle');
  const briefCardRef = useRef<HTMLDivElement>(null);

  // Sync seamlessly whenever Lookbook or Service Menu dispatches a new prefill
  useEffect(() => {
    if (conciergePrefill.version === 0) return;

    let nextShape = conciergePrefill.shape;
    let nextLength = conciergePrefill.length;
    let nextArtTier = conciergePrefill.artTier;

    const matchedService = SERVICES.find((s) => s.id === conciergePrefill.baseServiceId);
    if (matchedService) {
      if (
        matchedService.category === 'manicures' ||
        matchedService.category === 'enhancements' ||
        matchedService.category === 'pedicures'
      ) {
        setBaseServiceId(matchedService.id);
        setServiceTab(matchedService.category);
      } else if (matchedService.id.startsWith('art-tier-')) {
        const parsedTier = Number(matchedService.id.replace('art-tier-', ''));
        if (parsedTier === 1 || parsedTier === 2 || parsedTier === 3 || parsedTier === 4) {
          nextArtTier = parsedTier;
        }
      } else if (matchedService.id === 'addon-foreign-removal') {
        setRemovalId('foreign-gel');
      } else if (matchedService.id === 'addon-inhouse-removal') {
        setRemovalId('inhouse-gel');
      } else if (matchedService.id === 'addon-shape-length') {
        nextShape = 'Almond';
        nextLength = 'Long';
      }
    }

    setShape(nextShape);
    setLength(nextLength);
    setArtTier(nextArtTier);
    setFinish(conciergePrefill.finish);
    setPolishHex(conciergePrefill.polishHex);
    setLoadedLookTitle(conciergePrefill.lookTitle);
  }, [conciergePrefill]);

  // Escape key & scroll lock for Full-Screen Chair Mode
  useEffect(() => {
    if (!chairModeOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChairModeOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [chairModeOpen]);

  // Resolved Active Selections (100% strict non-null fallbacks)
  const selectedRemoval = useMemo(
    () => BILINGUAL_REMOVALS.find((r) => r.id === removalId) ?? BILINGUAL_REMOVALS[0],
    [removalId]
  );
  const selectedService = useMemo(
    () => ALL_BASE_SERVICES.find((s) => s.id === baseServiceId) ?? ALL_BASE_SERVICES[0]!,
    [baseServiceId]
  );
  const selectedShape = useMemo(
    () => BILINGUAL_SHAPES.find((s) => s.id === shape) ?? BILINGUAL_SHAPES[4],
    [shape]
  );
  const selectedLength = useMemo(
    () => BILINGUAL_LENGTHS.find((l) => l.id === length) ?? BILINGUAL_LENGTHS[1],
    [length]
  );
  const selectedFinish = useMemo(
    () => BILINGUAL_FINISHES.find((f) => f.id === finish) ?? BILINGUAL_FINISHES[0],
    [finish]
  );
  const selectedSkinTone = useMemo(
    () => SKIN_TONES.find((t) => t.id === skinToneId) ?? SKIN_TONES[1],
    [skinToneId]
  );
  const selectedArtTier = useMemo(
    () => NAIL_ART_TIERS.find((t) => t.tier === artTier) ?? NAIL_ART_TIERS[0]!,
    [artTier]
  );
  const selectedVibe = useMemo(
    () => BILINGUAL_VIBES.find((v) => v.id === vibeId) ?? BILINGUAL_VIBES[0],
    [vibeId]
  );
  const selectedCareNotes = useMemo(
    () => BILINGUAL_CARE_NOTES.filter((n) => careNoteIds.includes(n.id)),
    [careNoteIds]
  );

  const selectedPolishMeta = useMemo(() => {
    const preset = POLISH_COLORS.find((p) => p.hex.toLowerCase() === polishHex.toLowerCase());
    if (preset) {
      return {
        isCustom: false,
        name: preset.name,
        viName: POLISH_VI_MAP[preset.id] ?? preset.name,
        hex: preset.hex,
      };
    }
    const lookPreset = LOOKBOOK_CUSTOM_POLISH_MAP[polishHex.toUpperCase()];
    if (lookPreset) {
      return {
        isCustom: true,
        name: lookPreset.name,
        viName: lookPreset.viName,
        hex: polishHex,
      };
    }
    return {
      isCustom: true,
      name: 'Custom Studio Shade',
      viName: 'Màu sơn theo mẫu đã chọn',
      hex: polishHex,
    };
  }, [polishHex]);

  // Transparent Real-Time Estimate & Duration Calculation
  const isPedicure = selectedService.category === 'pedicures';

  const estimate = useMemo(() => {
    const basePrice = selectedService.price;
    const removalPrice = selectedRemoval.price;
    const shapeFee = isPedicure ? 0 : selectedShape.fee;
    const lengthFee = isPedicure ? 0 : selectedLength.fee;
    const finishUpgradeFee =
      artTier === 0 && (finish === 'chrome' || finish === 'cateye') ? 10 : 0;
    const artPrice =
      artTier === 0
        ? 0
        : artScope === 'full'
          ? selectedArtTier.priceFull
          : selectedArtTier.priceAccent;

    const minTotal = basePrice + removalPrice + shapeFee + lengthFee + finishUpgradeFee + artPrice;
    const spread = artTier >= 3 ? 10 : artTier >= 1 ? 8 : 5;
    const maxTotal = minTotal + spread;

    const shapeTime = shapeFee > 0 ? 5 : 0;
    const lengthTime = lengthFee > 0 ? 10 : 0;
    const finishTime = finishUpgradeFee > 0 ? 10 : 0;
    const artTime =
      artTier === 0
        ? 0
        : artScope === 'full'
          ? selectedArtTier.durationFull
          : selectedArtTier.durationAccent;

    const totalMinutes =
      selectedService.durationMin +
      selectedRemoval.minutes +
      shapeTime +
      lengthTime +
      finishTime +
      artTime;

    return {
      minTotal,
      maxTotal,
      rangeLabel: `$${minTotal}–$${maxTotal}`,
      totalMinutes,
      shapeFee,
      lengthFee,
      finishUpgradeFee,
      artPrice,
    };
  }, [
    selectedService,
    selectedRemoval,
    selectedShape,
    selectedLength,
    selectedArtTier,
    artTier,
    artScope,
    finish,
    isPedicure,
  ]);

  // Structured Bilingual Rows shared between Card UI, Chair Mode, and PNG Generator
  const briefRows = useMemo<BriefRow[]>(() => {
    const artEn =
      artTier === 0
        ? 'Solid color — No custom nail art'
        : `${selectedArtTier.name} (${artScope === 'full' ? 'Full 10 Nails' : '2 Accent Nails'})`;
    const artVi =
      artTier === 0
        ? 'Sơn trơn một màu (không vẽ thêm)'
        : `${selectedArtTier.viName} — ${artScope === 'full' ? 'Làm cả 10 ngón' : 'Nhấn 2 ngón (Accent)'}`;

    const careEn =
      selectedCareNotes.length > 0
        ? selectedCareNotes.map((c) => c.en).join(' · ')
        : 'Standard gentle cuticle & nail prep';
    const careVi =
      selectedCareNotes.length > 0
        ? selectedCareNotes.map((c) => c.vi).join(' · ')
        : 'Làm nhẹ tay theo quy trình chuẩn của tiệm';

    const shapeLengthEn = isPedicure
      ? `${selectedShape.en} (Pedicure natural trim)`
      : `${selectedShape.en} · ${selectedLength.en}`;
    const shapeLengthVi = isPedicure
      ? `Dáng chân ${selectedShape.vi} (gọn tự nhiên)`
      : `Dáng ${selectedShape.vi} · Độ dài ${selectedLength.vi}`;

    return [
      {
        labelEn: 'Current Nails / Removal',
        labelVi: 'Tháo móng cũ',
        valueEn: selectedRemoval.en,
        valueVi: selectedRemoval.vi,
      },
      {
        labelEn: 'Base Service',
        labelVi: 'Dịch vụ chính',
        valueEn: `${selectedService.name} (${selectedService.priceLabel})`,
        valueVi: selectedService.viName,
      },
      {
        labelEn: 'Shape & Length',
        labelVi: 'Dáng & Độ dài móng',
        valueEn: shapeLengthEn,
        valueVi: shapeLengthVi,
      },
      {
        labelEn: 'Finish & Shade',
        labelVi: 'Hiệu ứng & Màu sơn',
        valueEn: `${selectedFinish.en} · ${selectedPolishMeta.name}`,
        valueVi: `${selectedFinish.vi} · Màu ${selectedPolishMeta.viName}`,
      },
      {
        labelEn: 'Nail Art & Scope',
        labelVi: 'Thiết kế vẽ móng',
        valueEn: artEn,
        valueVi: artVi,
      },
      {
        labelEn: 'Care Notes',
        labelVi: 'Lưu ý chăm sóc',
        valueEn: careEn,
        valueVi: careVi,
        highlight: selectedCareNotes.length > 0,
      },
      {
        labelEn: 'Appointment Vibe',
        labelVi: 'Không gian phục vụ',
        valueEn: selectedVibe.en,
        valueVi: selectedVibe.vi,
      },
    ];
  }, [
    artTier,
    artScope,
    isPedicure,
    selectedArtTier,
    selectedCareNotes,
    selectedFinish,
    selectedLength,
    selectedPolishMeta,
    selectedRemoval,
    selectedService,
    selectedShape,
    selectedVibe,
  ]);

  function toggleCareNote(id: CareNoteId) {
    setCareNoteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleResetStudio() {
    setRemovalId('none');
    setBaseServiceId('gel-x');
    setServiceTab('enhancements');
    setShape('Almond');
    setLength('Medium');
    setFinish('chrome');
    setPolishHex('#EFE6DC');
    setSkinToneId('warm-ivory');
    setArtTier(1);
    setArtScope('full');
    setCareNoteIds([]);
    setVibeId('quiet');
    setLoadedLookTitle(undefined);
  }

  function handleBookThisSet() {
    openBookingModal({
      serviceId: selectedService.id,
      artTier,
      removalId,
      lookTitle:
        loadedLookTitle ??
        `${selectedShape.en} ${selectedLength.en} · ${selectedFinish.en}${artTier > 0 ? ` · ${selectedArtTier.shortName}` : ''}`,
      estPrice: estimate.rangeLabel,
      estDuration: estimate.totalMinutes,
    });
  }

  function handleSavePng() {
    const ok = downloadBriefAsPng({
      polishHex: selectedPolishMeta.hex,
      polishNameEn: selectedPolishMeta.name,
      shapeEn: selectedShape.en,
      lengthEn: selectedLength.en,
      finishEn: selectedFinish.en,
      estRange: estimate.rangeLabel,
      estMinutes: estimate.totalMinutes,
      rows: briefRows,
    });
    if (ok) {
      setPngStatus('saved');
      window.setTimeout(() => setPngStatus('idle'), 3000);
    }
  }

  function scrollToBriefCard() {
    briefCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const formattedDurationHint =
    estimate.totalMinutes >= 60
      ? `${Math.floor(estimate.totalMinutes / 60)}h ${estimate.totalMinutes % 60 > 0 ? `${estimate.totalMinutes % 60}m` : ''}`.trim()
      : `${estimate.totalMinutes} mins`;

  return (
    <section
      id="studio-concierge"
      className="relative scroll-mt-20 border-y border-[#231B17]/10 bg-[#F8F4EE] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#564840] uppercase">
              <Sparkles className="h-3.5 w-3.5 accent-text" aria-hidden="true" />
              Interactive Nail Studio Concierge
            </p>
            <h2 className="font-editorial text-4xl font-medium tracking-tight text-[#231B17] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              Preview Your Shape, Price &amp; Bilingual Tech Brief
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#564840] sm:text-lg">
              Customize shape, length, shade, finish, and nail art tier with upfront transparent
              estimates—then flash your instant English &amp; Vietnamese Nail Brief right at the
              manicure table.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {loadedLookTitle && (
              <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#231B17]/15 bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#231B17] shadow-xs">
                <span
                  className="h-3 w-3 rounded-full border border-[#231B17]/20"
                  style={{ backgroundColor: selectedPolishMeta.hex }}
                  aria-hidden="true"
                />
                Lookbook Loaded: <span className="accent-text">{loadedLookTitle}</span>
              </span>
            )}
            <button
              type="button"
              onClick={handleResetStudio}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#231B17]/15 bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#564840] transition-colors hover:border-[#231B17]/30 hover:text-[#231B17]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Studio
            </button>
          </div>
        </motion.div>

        {/* ================================================================== */}
        {/* MAIN SPLIT: Sticky Visualizer & Live Estimate  +  5-Step Estimator */}
        {/* ================================================================== */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 xl:gap-10">
          {/* LEFT COLUMN: Interactive 2D SVG Visualizer + Quick Palette + Live Estimate */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            {/* 1. SVG Visualizer Stage Card */}
            <div className="rounded-3xl border border-[#231B17]/12 bg-[#FDFBF7] p-4 shadow-[0_12px_40px_rgba(35,27,23,0.06)] sm:p-5">
              <InteractiveNailVisualizer
                shape={shape}
                lengthScale={selectedLength.scale}
                skinTone={selectedSkinTone}
                polishHex={selectedPolishMeta.hex}
                finish={finish}
                artTier={artTier}
                artScope={artScope}
                shapeLabelEn={selectedShape.en}
                shapeLabelVi={selectedShape.vi}
                shapeTip={selectedShape.tip}
                lengthLabelEn={selectedLength.en}
                lengthLabelVi={selectedLength.vi}
              />

              {/* Studio Canvas Direct Controls: Skin Tone, Polish Shade & Finish */}
              <div className="mt-4 space-y-4">
                {/* Skin Tone & Polish Shade Row */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  {/* 5 Skin Tones */}
                  <div className="sm:col-span-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#564840] uppercase">
                        Skin Tone
                      </span>
                      <span className="text-[11px] font-medium text-[#6F6057]">
                        {selectedSkinTone.name}
                      </span>
                    </div>
                    <div
                      role="radiogroup"
                      aria-label="Select skin tone preview"
                      className="flex items-center gap-1.5"
                    >
                      {SKIN_TONES.map((tone) => {
                        const active = tone.id === skinToneId;
                        return (
                          <button
                            key={tone.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            aria-label={`${tone.name} skin tone`}
                            onClick={() => setSkinToneId(tone.id)}
                            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-transform ${
                              active
                                ? 'scale-105 border-[#231B17] bg-[#F1EAE0]'
                                : 'border-transparent hover:border-[#231B17]/25'
                            }`}
                          >
                            <span
                              className="h-7 w-7 rounded-full border border-[#231B17]/20 shadow-inner"
                              style={{ backgroundColor: tone.hex }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 8 Editorial Polish Shades (+ custom lookbook swatch if active) */}
                  <div className="sm:col-span-7">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[11px] font-bold tracking-[0.14em] text-[#564840] uppercase">
                        <Palette className="h-3 w-3" aria-hidden="true" />
                        Shade
                      </span>
                      <span className="truncate text-[11px] font-medium text-[#6F6057]">
                        {selectedPolishMeta.name}
                      </span>
                    </div>
                    <div
                      role="radiogroup"
                      aria-label="Select nail polish shade"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {POLISH_COLORS.map((color) => {
                        const active = color.hex.toLowerCase() === polishHex.toLowerCase();
                        return (
                          <button
                            key={color.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            aria-label={`${color.name} polish`}
                            title={color.name}
                            onClick={() => setPolishHex(color.hex)}
                            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-transform ${
                              active
                                ? 'scale-105 border-[#231B17] bg-[#F1EAE0]'
                                : 'border-transparent hover:border-[#231B17]/25'
                            }`}
                          >
                            <span
                              className="h-7 w-7 rounded-full border border-[#231B17]/25 shadow-xs"
                              style={{ backgroundColor: color.hex }}
                            />
                          </button>
                        );
                      })}
                      {selectedPolishMeta.isCustom && (
                        <button
                          type="button"
                          role="radio"
                          aria-checked={true}
                          aria-label={selectedPolishMeta.name}
                          title={selectedPolishMeta.name}
                          className="flex h-11 w-11 scale-105 items-center justify-center rounded-full border border-[#231B17] bg-[#F1EAE0]"
                        >
                          <span
                            className="h-7 w-7 rounded-full border border-[#231B17]/25"
                            style={{ backgroundColor: selectedPolishMeta.hex }}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* 5 Finishes */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#564840] uppercase">
                      Finish Effect
                    </span>
                    <span className="text-[11px] font-medium text-[#6F6057]">
                      {selectedFinish.vi}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                    {BILINGUAL_FINISHES.map((item) => {
                      const active = finish === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFinish(item.id)}
                          className={`min-h-[44px] rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-xs'
                              : 'border-[#231B17]/12 bg-[#F8F4EE] text-[#231B17] hover:border-[#231B17]/30'
                          }`}
                        >
                          {item.en.replace('Mirror ', '').replace('Velvet ', '').replace('Sheer ', '').replace('Glazed ', '')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Live Sticky Estimate & 1-Tap Action Card */}
            <div className="rounded-3xl border border-[#231B17]/15 bg-[#231B17] p-5 text-[#FDFBF7] shadow-[0_14px_38px_rgba(35,27,23,0.16)] sm:p-6">
              <div
                aria-live="polite"
                className="flex flex-wrap items-start justify-between gap-4 border-b border-[#FDFBF7]/15 pb-4"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#DFD3C3] uppercase">
                    Estimated Total Range
                  </p>
                  <p className="font-editorial mt-1 text-4xl font-semibold tracking-tight text-[#FDFBF7]">
                    {estimate.rangeLabel}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FDFBF7]/15 bg-[#FDFBF7]/8 px-3.5 py-2.5 text-right">
                  <p className="flex items-center justify-end gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#DFD3C3] uppercase">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Chair Time
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-[#FDFBF7]">
                    ~{estimate.totalMinutes} mins
                  </p>
                  <p className="text-[11px] text-[#DFD3C3]/85">({formattedDurationHint})</p>
                </div>
              </div>

              {/* Compact Transparent Price Breakdown Pills */}
              <div className="mt-3.5 flex flex-wrap gap-1.5 text-[11px] font-medium text-[#EFE4D2]">
                <span className="rounded-full bg-[#FDFBF7]/10 px-2.5 py-1">
                  {selectedService.name}: ${selectedService.price}
                </span>
                {selectedRemoval.price > 0 && (
                  <span className="rounded-full bg-[#FDFBF7]/10 px-2.5 py-1">
                    Removal: +${selectedRemoval.price}
                  </span>
                )}
                {estimate.shapeFee > 0 && (
                  <span className="rounded-full bg-[#FDFBF7]/10 px-2.5 py-1">
                    {selectedShape.en}: +${estimate.shapeFee}
                  </span>
                )}
                {estimate.lengthFee > 0 && (
                  <span className="rounded-full bg-[#FDFBF7]/10 px-2.5 py-1">
                    {selectedLength.en}: +${estimate.lengthFee}
                  </span>
                )}
                {estimate.finishUpgradeFee > 0 && (
                  <span className="rounded-full bg-[#FDFBF7]/10 px-2.5 py-1">
                    {selectedFinish.en}: +${estimate.finishUpgradeFee}
                  </span>
                )}
                {estimate.artPrice > 0 && (
                  <span className="rounded-full bg-[#FDFBF7]/10 px-2.5 py-1">
                    {selectedArtTier.shortName} ({artScope === 'full' ? '10 Nails' : '2 Accent'}): +${estimate.artPrice}
                  </span>
                )}
              </div>

              <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-[#DFD3C3]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFE4D2]" aria-hidden="true" />
                Transparent estimate — exact quote confirmed by your artist before we begin.
              </p>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleBookThisSet}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FDFBF7] px-5 py-3 text-sm font-bold text-[#231B17] transition-all hover:bg-[#EFE4D2] active:scale-[0.99]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book This Exact Set
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setChairModeOpen(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#FDFBF7]/25 bg-[#FDFBF7]/8 px-3.5 py-2.5 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#FDFBF7]/16"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Chair Mode
                  </button>
                  <button
                    type="button"
                    onClick={scrollToBriefCard}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#FDFBF7]/25 bg-[#FDFBF7]/8 px-3.5 py-2.5 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#FDFBF7]/16"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Bilingual Brief ↓
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 5-Step "Build Your Set" Interactive Estimator + 4-Tier Visual Art Guide */}
          <div className="space-y-6 lg:col-span-7">
            {/* STEP 1: Current Nails / Removal */}
            <div className="rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] p-5 shadow-[0_6px_24px_rgba(35,27,23,0.03)] sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#6F6057] uppercase">
                    Step 01
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-[#231B17]">
                    Current Nails &amp; Removal
                  </h3>
                </div>
                <span className="rounded-full bg-[#F1EAE0] px-3 py-1 text-xs font-semibold text-[#564840]">
                  Zero surprise fees
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BILINGUAL_REMOVALS.map((item) => {
                  const active = removalId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRemovalId(item.id)}
                      className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                        active
                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-xs'
                          : 'border-[#231B17]/12 bg-[#F8F4EE]/70 text-[#231B17] hover:border-[#231B17]/30'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug">{item.en}</p>
                        <p
                          className={`mt-0.5 text-xs ${
                            active ? 'text-[#DFD3C3]' : 'text-[#6F6057]'
                          }`}
                        >
                          {item.minutes > 0 ? `+${item.minutes} mins soak-off` : 'Ready to prep'}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                          active
                            ? 'bg-[#FDFBF7]/15 text-[#FDFBF7]'
                            : 'bg-[#FDFBF7] text-[#231B17]'
                        }`}
                      >
                        {item.price === 0 ? 'Included' : `+$${item.price}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Base Service Selector */}
            <div className="rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] p-5 shadow-[0_6px_24px_rgba(35,27,23,0.03)] sm:p-6">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#6F6057] uppercase">
                    Step 02
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-[#231B17]">
                    Choose Your Base Service
                  </h3>
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Service categories"
                  className="inline-flex rounded-full border border-[#231B17]/12 bg-[#F1EAE0] p-1"
                >
                  {SERVICE_TABS.map((tab) => {
                    const active = serviceTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setServiceTab(tab.id)}
                        className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#231B17] text-[#FDFBF7] shadow-xs'
                            : 'text-[#564840] hover:text-[#231B17]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BASE_SERVICES_BY_TAB[serviceTab].map((service) => {
                  const active = baseServiceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBaseServiceId(service.id)}
                      className={`flex min-h-[86px] flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-sm'
                          : 'border-[#231B17]/12 bg-[#F8F4EE]/70 text-[#231B17] hover:border-[#231B17]/30'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          {service.badge && (
                            <span
                              className={`mb-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                                active
                                  ? 'bg-[#EFE4D2] text-[#231B17]'
                                  : 'accent-soft-bg text-[#231B17]'
                              }`}
                            >
                              {service.badge}
                            </span>
                          )}
                          <p className="text-sm font-bold leading-snug">{service.name}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold">{service.priceLabel}</p>
                          <p
                            className={`text-[11px] ${
                              active ? 'text-[#DFD3C3]' : 'text-[#6F6057]'
                            }`}
                          >
                            {service.durationMin}m
                          </p>
                        </div>
                      </div>
                      <p
                        className={`mt-2 line-clamp-2 text-xs leading-relaxed ${
                          active ? 'text-[#DFD3C3]' : 'text-[#564840]'
                        }`}
                      >
                        {service.bestFor}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: Shape & Length Selector */}
            <div className="rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] p-5 shadow-[0_6px_24px_rgba(35,27,23,0.03)] sm:p-6">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#6F6057] uppercase">
                    Step 03
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-[#231B17]">
                    Sculpted Shape &amp; Length
                  </h3>
                </div>
                {isPedicure && (
                  <span className="rounded-full bg-[#F1EAE0] px-3 py-1 text-xs font-medium text-[#564840]">
                    Hand upgrade fees waived for pedicure selection
                  </span>
                )}
              </div>

              {/* 7 Nail Shapes */}
              <p className="mb-2.5 text-xs font-bold tracking-[0.14em] text-[#564840] uppercase">
                Silhouette
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-4">
                {BILINGUAL_SHAPES.map((item) => {
                  const active = shape === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setShape(item.id)}
                      className={`flex min-h-[60px] items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-xs'
                          : 'border-[#231B17]/12 bg-[#F8F4EE]/75 text-[#231B17] hover:border-[#231B17]/30'
                      }`}
                    >
                      <MiniShapeIcon shape={item.id} active={active} />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{item.en}</p>
                        <p
                          className={`text-[11px] font-semibold ${
                            active ? 'text-[#EFE4D2]' : 'text-[#6F6057]'
                          }`}
                        >
                          {item.fee === 0 || isPedicure ? 'Included' : `+$${item.fee}`}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 4 Proportional Lengths */}
              <p className="mb-2.5 mt-5 text-xs font-bold tracking-[0.14em] text-[#564840] uppercase">
                Free-Edge Length
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {BILINGUAL_LENGTHS.map((item) => {
                  const active = length === item.id;
                  const barPct = Math.round(((item.scale - 0.5) / 0.9) * 100);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLength(item.id)}
                      className={`flex min-h-[58px] flex-col justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-xs'
                          : 'border-[#231B17]/12 bg-[#F8F4EE]/75 text-[#231B17] hover:border-[#231B17]/30'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="text-xs font-bold">{item.en}</span>
                        <span
                          className={`text-[11px] font-semibold ${
                            active ? 'text-[#EFE4D2]' : 'text-[#6F6057]'
                          }`}
                        >
                          {item.fee === 0 || isPedicure ? 'Included' : `+$${item.fee}`}
                        </span>
                      </div>
                      <div
                        className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${
                          active ? 'bg-[#FDFBF7]/20' : 'bg-[#231B17]/10'
                        }`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            active ? 'bg-[#EFE4D2]' : 'accent-bg'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(24, barPct))}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 4: Visual 4-Tier Nail Art Guide + Accent/Full Scope Toggle */}
            <div className="rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] p-5 shadow-[0_6px_24px_rgba(35,27,23,0.03)] sm:p-6">
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#6F6057] uppercase">
                    Step 04 · Visual Art Menu
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-[#231B17]">
                    Nail Art Tier &amp; Coverage
                  </h3>
                </div>

                {/* Scope Toggle (Active whenever Art Tier >= 1) */}
                <AnimatePresence initial={false}>
                  {artTier > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.22 }}
                      className="inline-flex rounded-full border border-[#231B17]/15 bg-[#F1EAE0] p-1"
                      role="group"
                      aria-label="Nail art coverage scope"
                    >
                      <button
                        type="button"
                        aria-pressed={artScope === 'accent'}
                        onClick={() => setArtScope('accent')}
                        className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          artScope === 'accent'
                            ? 'bg-[#231B17] text-[#FDFBF7] shadow-xs'
                            : 'text-[#564840] hover:text-[#231B17]'
                        }`}
                      >
                        2 Accent Nails
                      </button>
                      <button
                        type="button"
                        aria-pressed={artScope === 'full'}
                        onClick={() => setArtScope('full')}
                        className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          artScope === 'full'
                            ? 'bg-[#231B17] text-[#FDFBF7] shadow-xs'
                            : 'text-[#564840] hover:text-[#231B17]'
                        }`}
                      >
                        Full 10 Nails
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {NAIL_ART_TIERS.map((tierItem) => {
                  const active = artTier === tierItem.tier;
                  const price =
                    tierItem.tier === 0
                      ? 0
                      : artScope === 'full'
                        ? tierItem.priceFull
                        : tierItem.priceAccent;
                  const mins =
                    tierItem.tier === 0
                      ? 0
                      : artScope === 'full'
                        ? tierItem.durationFull
                        : tierItem.durationAccent;

                  return (
                    <button
                      key={tierItem.tier}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setArtTier(tierItem.tier)}
                      className={`group flex items-stretch gap-3.5 overflow-hidden rounded-2xl border p-2.5 text-left transition-all ${
                        tierItem.tier === 0 ? 'sm:col-span-2' : ''
                      } ${
                        active
                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-sm'
                          : 'border-[#231B17]/12 bg-[#F8F4EE]/70 text-[#231B17] hover:border-[#231B17]/30'
                      }`}
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#E5DBC9]">
                        <img
                          src={tierItem.previewImage}
                          alt={tierItem.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {active && (
                          <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#231B17] text-[#FDFBF7] shadow-xs">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5 pr-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold leading-snug">{tierItem.name}</p>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                              active
                                ? 'bg-[#EFE4D2] text-[#231B17]'
                                : 'bg-[#FDFBF7] text-[#231B17]'
                            }`}
                          >
                            {price === 0 ? '$0' : `+$${price}`}
                          </span>
                        </div>
                        <p
                          className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                            active ? 'text-[#DFD3C3]' : 'text-[#564840]'
                          }`}
                        >
                          {tierItem.examples}
                        </p>
                        <p
                          className={`mt-1 text-[11px] font-medium ${
                            active ? 'text-[#EFE4D2]/90' : 'text-[#6F6057]'
                          }`}
                        >
                          {mins === 0 ? 'No extra chair time' : `+${mins} mins`}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 5: Comfort, Care Preferences & Hospitality Vibe */}
            <div className="rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] p-5 shadow-[0_6px_24px_rgba(35,27,23,0.03)] sm:p-6">
              <div className="mb-4">
                <span className="text-[11px] font-bold tracking-[0.18em] text-[#6F6057] uppercase">
                  Step 05 · Personal Comfort
                </span>
                <h3 className="font-editorial text-2xl font-medium text-[#231B17]">
                  Care Notes &amp; Chair Vibe
                </h3>
                <p className="mt-1 text-xs text-[#564840]">
                  Automatically translated into polite, crystal-clear Vietnamese on your tech card.
                </p>
              </div>

              {/* Multi-Select Care Note Chips */}
              <div className="flex flex-wrap gap-2">
                {BILINGUAL_CARE_NOTES.map((note) => {
                  const active = careNoteIds.includes(note.id);
                  return (
                    <button
                      key={note.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleCareNote(note.id)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                        active
                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-xs'
                          : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[#231B17]/35'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${active ? 'fill-[#EFE4D2] text-[#EFE4D2]' : 'text-[#6F6057]'}`}
                        aria-hidden="true"
                      />
                      {note.en}
                    </button>
                  );
                })}
              </div>

              {/* 2-Way Hospitality Vibe Toggle */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold tracking-[0.14em] text-[#564840] uppercase">
                  Appointment Energy
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {BILINGUAL_VIBES.map((vibe) => {
                    const active = vibeId === vibe.id;
                    const Icon = vibe.id === 'quiet' ? VolumeX : MessageCircle;
                    return (
                      <button
                        key={vibe.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setVibeId(vibe.id)}
                        className={`flex min-h-[52px] items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                          active
                            ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-xs'
                            : 'border-[#231B17]/12 bg-[#F8F4EE]/75 text-[#231B17] hover:border-[#231B17]/30'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${active ? 'text-[#EFE4D2]' : 'text-[#6F6057]'}`}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold">{vibe.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* PILLAR 3: FLAGSHIP BILINGUAL "SHOW YOUR TECH / ĐƯA CHO THỢ XEM"    */}
        {/* ================================================================== */}
        <motion.div
          ref={briefCardRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 overflow-hidden rounded-[2rem] border border-[#231B17]/15 bg-[#FDFBF7] shadow-[0_18px_50px_rgba(35,27,23,0.08)]"
        >
          {/* Editorial Ticket Header Bar */}
          <div className="border-b border-[#231B17]/12 bg-[#231B17] px-5 py-6 text-[#FDFBF7] sm:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#EFE4D2] px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#231B17] uppercase">
                    Show Your Tech
                  </span>
                  <span className="rounded-full border border-[#FDFBF7]/25 px-3 py-1 text-[11px] font-bold tracking-[0.08em] text-[#EFE4D2] uppercase">
                    Đưa Cho Thợ Nail Xem
                  </span>
                </div>
                <h3 className="font-editorial mt-3 text-3xl font-medium tracking-tight text-[#FDFBF7] sm:text-4xl">
                  Your Live Bilingual Consultation Brief
                </h3>
                <p className="mt-1 text-sm text-[#DFD3C3]">
                  Zero communication guesswork—every choice updates live in crisp English &amp;
                  salon-fluent Vietnamese.
                </p>
              </div>

              {/* Live Polish Swatch & Estimate Ticket Badge */}
              <div className="flex flex-wrap items-center gap-3.5 rounded-2xl border border-[#FDFBF7]/15 bg-[#FDFBF7]/8 px-4 py-3.5">
                <span
                  className="h-11 w-11 shrink-0 rounded-full border-2 border-[#FDFBF7]/40 shadow-inner"
                  style={{ backgroundColor: selectedPolishMeta.hex }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#EFE4D2]">
                    {selectedPolishMeta.name} · {selectedFinish.en}
                  </p>
                  <p className="text-lg font-bold text-[#FDFBF7]">
                    {estimate.rangeLabel}{' '}
                    <span className="text-sm font-medium text-[#DFD3C3]">
                      · ~{estimate.totalMinutes} mins
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* High-Contrast Dual-Language Consultation Grid */}
          <div className="p-5 sm:p-8">
            {/* Desktop Column Header */}
            <div className="mb-3 hidden grid-cols-12 gap-4 rounded-xl bg-[#F1EAE0] px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase md:grid">
              <div className="col-span-6 text-[#564840]">Client Selection (English)</div>
              <div className="col-span-6 text-[#231B17]">Tiếng Việt (Dành Cho Thợ Nail)</div>
            </div>

            <div className="divide-y divide-[#231B17]/10 rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7]">
              {briefRows.map((row) => (
                <div
                  key={row.labelEn}
                  className={`grid grid-cols-1 gap-3 px-4 py-4 sm:px-5 md:grid-cols-12 md:items-center md:gap-6 ${
                    row.highlight ? 'bg-[#EFE4D2]/45' : ''
                  }`}
                >
                  {/* English Side */}
                  <div className="md:col-span-6">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-[#6F6057] uppercase">
                      {row.labelEn}
                    </p>
                    <p className="mt-1 text-base font-semibold leading-snug text-[#231B17]">
                      {row.valueEn}
                    </p>
                  </div>

                  {/* Vietnamese Side (Larger, Extra High-Contrast for Technicians) */}
                  <div className="rounded-xl bg-[#F8F4EE] px-3.5 py-2.5 md:col-span-6 md:border-l md:border-[#231B17]/10 md:bg-transparent md:px-0 md:py-0 md:pl-5">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-[#735329] uppercase">
                      {row.labelVi}
                    </p>
                    <p className="mt-1 text-[17px] font-bold leading-snug text-[#18110E] sm:text-lg">
                      {row.valueVi}
                    </p>
                  </div>
                </div>
              ))}

              {/* Dedicated Estimate & Time Row */}
              <div className="grid grid-cols-1 gap-3 bg-[#F8F4EE]/80 px-4 py-4 sm:px-5 md:grid-cols-12 md:items-center md:gap-6">
                <div className="md:col-span-6">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#6F6057] uppercase">
                    Live Estimate &amp; Chair Time
                  </p>
                  <p className="mt-1 text-base font-bold text-[#231B17]">
                    {estimate.rangeLabel} · ~{estimate.totalMinutes} mins ({formattedDurationHint})
                  </p>
                </div>
                <div className="md:col-span-6 md:border-l md:border-[#231B17]/10 md:pl-5">
                  <p className="text-[11px] font-bold tracking-[0.12em] text-[#735329] uppercase">
                    Ước tính giá &amp; thời gian
                  </p>
                  <p className="mt-1 text-[17px] font-bold text-[#18110E] sm:text-lg">
                    {estimate.rangeLabel} · khoảng {estimate.totalMinutes} phút (Xác nhận giá trước
                    khi làm)
                  </p>
                </div>
              </div>
            </div>

            {/* Utility Action Footer: Full-Screen Chair Mode + Real PNG Download + Book */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setChairModeOpen(true)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-bold text-[#FDFBF7] shadow-sm transition-all hover:bg-[#3A2E28] active:scale-[0.99]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  Full-Screen Chair Mode / Phóng To Cho Thợ Xem
                </button>

                <button
                  type="button"
                  onClick={handleSavePng}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#231B17] bg-[#FDFBF7] px-6 py-3 text-sm font-bold text-[#231B17] transition-all hover:bg-[#F1EAE0] active:scale-[0.99]"
                >
                  {pngStatus === 'saved' ? (
                    <>
                      <Check className="h-4 w-4 text-[#344836]" aria-hidden="true" />
                      Saved polishes-nail-brief.png!
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Save Card as PNG
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleBookThisSet}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#FDFBF7] shadow-sm transition-all hover:opacity-95 active:scale-[0.99]"
                style={{ backgroundColor: 'var(--accent-deep)' }}
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book This Exact Set
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ================================================================== */}
      {/* FULL-SCREEN CHAIR MODE MODAL (Ultra-High-Contrast Tech Display)    */}
      {/* ================================================================== */}
      <AnimatePresence>
        {chairModeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Full-Screen Chair Mode Bilingual Brief"
            className="fixed inset-0 z-50 flex flex-col bg-[#FDFBF7] text-[#18110E]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b-2 border-[#231B17]/15 bg-[#231B17] px-4 py-4 text-[#FDFBF7] sm:px-8">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#EFE4D2] uppercase">
                  Polishes Nail &amp; Spa · Chair Mode
                </p>
                <h3 className="truncate text-lg font-bold sm:text-2xl">
                  PHIẾU TƯ VẤN CHO THỢ NAIL
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSavePng}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#FDFBF7]/30 bg-[#FDFBF7]/10 px-4 py-2 text-xs font-bold text-[#FDFBF7] transition-colors hover:bg-[#FDFBF7]/20"
                >
                  {pngStatus === 'saved' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Save PNG</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setChairModeOpen(false)}
                  aria-label="Close Full-Screen Chair Mode"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FDFBF7] text-[#231B17] transition-transform hover:scale-105"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable High-Contrast Content Optimized for Manicure Table Readability */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
              <div className="mx-auto max-w-4xl space-y-5">
                {/* Giant Visual Polish & Estimate Banner */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#231B17] bg-[#F8F4EE] p-5 sm:p-6">
                  <div className="flex items-center gap-4">
                    <span
                      className="h-16 w-16 shrink-0 rounded-full border-2 border-[#231B17]/30 shadow-inner"
                      style={{ backgroundColor: selectedPolishMeta.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[#564840] uppercase">
                        Màu sơn &amp; Hiệu ứng · Shade &amp; Finish
                      </p>
                      <p className="text-2xl font-extrabold text-[#18110E] sm:text-3xl">
                        {selectedPolishMeta.viName}
                      </p>
                      <p className="text-base font-semibold text-[#564840]">
                        {selectedFinish.vi} ({selectedFinish.en})
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#231B17] px-5 py-3 text-[#FDFBF7]">
                    <p className="text-xs font-bold tracking-[0.12em] text-[#EFE4D2] uppercase">
                      Ước tính · Estimate
                    </p>
                    <p className="text-2xl font-extrabold">{estimate.rangeLabel}</p>
                    <p className="text-xs font-medium text-[#DFD3C3]">
                      ~{estimate.totalMinutes} phút / mins
                    </p>
                  </div>
                </div>

                {/* Large Readable Vietnamese-First Rows */}
                <div className="divide-y-2 divide-[#231B17]/12 rounded-3xl border-2 border-[#231B17]/20 bg-[#FDFBF7]">
                  {briefRows.map((row) => (
                    <div
                      key={row.labelEn}
                      className={`px-5 py-5 sm:px-7 ${row.highlight ? 'bg-[#EFE4D2]/70' : ''}`}
                    >
                      <p className="text-xs font-extrabold tracking-[0.14em] text-[#735329] uppercase">
                        {row.labelVi} · <span className="text-[#564840]">{row.labelEn}</span>
                      </p>
                      <p className="mt-1.5 text-2xl font-extrabold leading-snug text-[#18110E] sm:text-3xl">
                        {row.valueVi}
                      </p>
                      <p className="mt-1 text-base font-medium text-[#564840]">{row.valueEn}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setChairModeOpen(false)}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#231B17] px-8 py-3.5 text-base font-bold text-[#FDFBF7] transition-colors hover:bg-[#3A2E28]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                    Đóng chế độ phóng to · Close Chair Mode
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default NailStudioConcierge;
