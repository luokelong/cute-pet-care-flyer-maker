import React from 'react';
import type {
  HostTier,
  PaperConfig,
  PetIllustrationId,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  PetMedallionArt,
  VectorCrossMark,
  VectorGlobeIcon,
  VectorPawPrint,
  VectorPhoneIcon,
  VectorSocialChatIcon,
  type PetArtColors,
} from './PetVectorArt';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Clean black & white line art built for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111827]', 'bg-[#94A3B8]'],
  },
  {
    id: 'classic-teal',
    name: 'Classic Teal',
    description: 'Deep ocean teal, icy mist lower half & crisp white badges',
    isPro: true,
    swatchClasses: ['bg-[#145374]', 'bg-[#C8E2EC]', 'bg-[#DDE6EB]'],
  },
  {
    id: 'warm-apricot',
    name: 'Warm Apricot',
    description: 'Terracotta coral header, soft peach ring & cream canvas',
    isPro: true,
    swatchClasses: ['bg-[#C8644B]', 'bg-[#F6D6C5]', 'bg-[#FBF2EA]'],
  },
  {
    id: 'sage-botanical',
    name: 'Sage Botanical',
    description: 'Deep eucalyptus green, pale mint ring & soft sage backdrop',
    isPro: true,
    swatchClasses: ['bg-[#2E5E4E]', 'bg-[#CFE2D7]', 'bg-[#E8EFEA]'],
  },
];

interface FlyerThemePalette {
  monochrome: boolean;
  topBg: string;
  tornShadowFill: string;
  bottomBg: string;
  eyebrowFill: string;
  archedTitleFill: string;
  upperAccentFill: string;
  upperAccentStroke: string;
  lowerAccentFill: string;
  lowerAccentStroke: string;
  medallionOuterRing: string;
  medallionInnerRing: string;
  headlineFill: string;
  bodyFill: string;
  pillFill: string;
  pillStroke: string;
  pillText: string;
  contactText: string;
  contactIcon: string;
  watermarkFill: string;
  petArt: PetArtColors;
}

const THEME_PALETTES: Record<ThemeId, FlyerThemePalette> = {
  'ink-saver': {
    monochrome: true,
    topBg: '#FFFFFF',
    tornShadowFill: '#FFFFFF',
    bottomBg: '#FFFFFF',
    eyebrowFill: '#475569',
    archedTitleFill: '#111827',
    upperAccentFill: '#FFFFFF',
    upperAccentStroke: '#334155',
    lowerAccentFill: '#FFFFFF',
    lowerAccentStroke: '#334155',
    medallionOuterRing: '#111827',
    medallionInnerRing: '#64748B',
    headlineFill: '#111827',
    bodyFill: '#334155',
    pillFill: '#FFFFFF',
    pillStroke: '#111827',
    pillText: '#111827',
    contactText: '#111827',
    contactIcon: '#111827',
    watermarkFill: '#94A3B8',
    petArt: {
      monochrome: true,
      backdropFill: '#FFFFFF',
      backdropAccent: '#F8FAFC',
      bedFill: '#F1F5F9',
      bedRimFill: '#FFFFFF',
      outline: '#111827',
      accentFill: '#111827',
    },
  },
  'classic-teal': {
    monochrome: false,
    topBg: '#145374',
    tornShadowFill: '#B6C9D4',
    bottomBg: '#DDE6EB',
    eyebrowFill: '#CFE4EE',
    archedTitleFill: '#EAF4F8',
    upperAccentFill: '#D4E8F0',
    upperAccentStroke: 'none',
    lowerAccentFill: '#145374',
    lowerAccentStroke: 'none',
    medallionOuterRing: '#C8E2EC',
    medallionInnerRing: '#145374',
    headlineFill: '#124B69',
    bodyFill: '#24526B',
    pillFill: '#145374',
    pillStroke: 'none',
    pillText: '#FFFFFF',
    contactText: '#145374',
    contactIcon: '#145374',
    watermarkFill: '#64748B',
    petArt: {
      monochrome: false,
      backdropFill: '#F3ECE4',
      backdropAccent: '#E7DDD2',
      bedFill: '#545861',
      bedRimFill: '#6B707B',
      outline: '#352A26',
      accentFill: '#145374',
    },
  },
  'warm-apricot': {
    monochrome: false,
    topBg: '#C8644B',
    tornShadowFill: '#E8C5B3',
    bottomBg: '#FBF2EA',
    eyebrowFill: '#FBE5DA',
    archedTitleFill: '#FFF6F0',
    upperAccentFill: '#F8DDD0',
    upperAccentStroke: 'none',
    lowerAccentFill: '#B8543B',
    lowerAccentStroke: 'none',
    medallionOuterRing: '#F6D6C5',
    medallionInnerRing: '#B8543B',
    headlineFill: '#3E2723',
    bodyFill: '#6D4C41',
    pillFill: '#C8644B',
    pillStroke: 'none',
    pillText: '#FFFBF7',
    contactText: '#4E2F28',
    contactIcon: '#C8644B',
    watermarkFill: '#8D6E63',
    petArt: {
      monochrome: false,
      backdropFill: '#F8F0E6',
      backdropAccent: '#EFE1D2',
      bedFill: '#6D5B55',
      bedRimFill: '#85716A',
      outline: '#3B2822',
      accentFill: '#C8644B',
    },
  },
  'sage-botanical': {
    monochrome: false,
    topBg: '#2E5E4E',
    tornShadowFill: '#BDD2C6',
    bottomBg: '#E8EFEA',
    eyebrowFill: '#D4E6DC',
    archedTitleFill: '#F0F7F3',
    upperAccentFill: '#D3E5DB',
    upperAccentStroke: 'none',
    lowerAccentFill: '#2E5E4E',
    lowerAccentStroke: 'none',
    medallionOuterRing: '#CFE2D7',
    medallionInnerRing: '#2E5E4E',
    headlineFill: '#1F4236',
    bodyFill: '#355A4D',
    pillFill: '#2E5E4E',
    pillStroke: 'none',
    pillText: '#FFFFFF',
    contactText: '#1F4236',
    contactIcon: '#2E5E4E',
    watermarkFill: '#64748B',
    petArt: {
      monochrome: false,
      backdropFill: '#F5F2EA',
      backdropAccent: '#E7E3D7',
      bedFill: '#4C5C56',
      bedRimFill: '#63756E',
      outline: '#24302B',
      accentFill: '#2E5E4E',
    },
  },
};

function charWidthWeight(ch: string): number {
  if (ch === ' ') return 0.52;
  if ('IJ1!|\'.,;:'.includes(ch)) return 0.54;
  if ('MW'.includes(ch)) return 1.28;
  if ('&@#%'.includes(ch)) return 1.15;
  if ('FLTP'.includes(ch)) return 0.88;
  return 1.0;
}

interface ArchedGlyph {
  char: string;
  x: number;
  y: number;
  angleDeg: number;
}

/**
 * Compute per-character polar coordinates along an upper circular arc.
 * Uses standard rotated <text> primitives rather than <textPath> so svg2pdf.js
 * renders the arched serif title with 100% fidelity in exported PDFs.
 */
function layoutArchedTitle(
  rawText: string,
  cx: number,
  cy: number,
  arcRadius: number
): { glyphs: ArchedGlyph[]; fontSize: number } {
  const text = (rawText.trim() || 'HAPPY PAWS & CARE').toUpperCase();
  const chars = Array.from(text);
  const weights = chars.map((ch) => charWidthWeight(ch));
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let fontSize = 34;
  if (totalWeight > 22) {
    fontSize = 23.5;
  } else if (totalWeight > 18.5) {
    fontSize = 27;
  } else if (totalWeight > 15.5) {
    fontSize = 30.5;
  }

  const baseUnitArc = fontSize * 0.69;
  const maxSpanRad = 2.52; // ~144 deg total span (-72° to +72°)
  const rawTotalRad = (totalWeight * baseUnitArc) / arcRadius;
  const scaleFactor = rawTotalRad > maxSpanRad ? maxSpanRad / rawTotalRad : 1;
  const unitRad = (baseUnitArc / arcRadius) * scaleFactor;
  const totalRad = totalWeight * unitRad;

  let cursorRad = -totalRad / 2;
  const glyphs: ArchedGlyph[] = [];

  for (let i = 0; i < chars.length; i += 1) {
    const w = weights[i];
    const centerRad = cursorRad + (w * unitRad) / 2;
    cursorRad += w * unitRad;

    if (chars[i] !== ' ') {
      const x = cx + arcRadius * Math.sin(centerRad);
      const y = cy - arcRadius * Math.cos(centerRad);
      const angleDeg = (centerRad * 180) / Math.PI;
      glyphs.push({ char: chars[i], x, y, angleDeg });
    }
  }

  return { glyphs, fontSize };
}

/** Deterministic word-wrapper for crisp SVG typography without <foreignObject> */
function wrapTextLines(
  rawText: string,
  maxCharsPerLine: number,
  maxLines: number
): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }

  const consumedWords = lines.join(' ').split(' ').filter(Boolean).length;
  const remainingWords = words.slice(consumedWords);
  if (remainingWords.length > 0) {
    let tail = remainingWords.join(' ');
    if (tail.length > maxCharsPerLine + 4) {
      tail = `${tail.slice(0, maxCharsPerLine + 1).trimEnd()}…`;
    }
    lines.push(tail);
  }

  return lines.slice(0, maxLines);
}

/** Balance a 2-line display headline so the bottom line avoids single-word orphans */
function wrapHeadlineBalanced(rawText: string, maxCharsPerLine: number): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxCharsPerLine) return [cleaned];

  const words = cleaned.split(' ');
  if (words.length <= 1) return [cleaned.slice(0, maxCharsPerLine)];

  let bestSplit = 1;
  let bestScore = Number.POSITIVE_INFINITY;

  for (let i = 1; i < words.length; i += 1) {
    const first = words.slice(0, i).join(' ');
    const second = words.slice(i).join(' ');
    const overflow =
      Math.max(0, first.length - maxCharsPerLine) * 8 +
      Math.max(0, second.length - maxCharsPerLine) * 8;
    const balance = Math.abs(first.length - second.length);
    const orphanPenalty = second.split(' ').length === 1 ? 12 : 0;
    const score = overflow + balance + orphanPenalty;
    if (score < bestScore) {
      bestScore = score;
      bestSplit = i;
    }
  }

  const line1 = words.slice(0, bestSplit).join(' ');
  let line2 = words.slice(bestSplit).join(' ');
  if (line2.length > maxCharsPerLine + 6) {
    line2 = `${line2.slice(0, maxCharsPerLine + 3).trimEnd()}…`;
  }
  return [line1, line2];
}

/** Generate an organic deckled torn-paper edge polyline path across the page width */
function buildTornEdgePoints(
  widthPt: number,
  baseY: number,
  seedOffset: number,
  amplitude: number
): string {
  const step = 12;
  const pts: string[] = [];
  for (let x = 0; x <= widthPt + step; x += step) {
    const clampedX = Math.min(widthPt, x);
    const wave =
      Math.sin(clampedX * 0.047 + seedOffset) * (amplitude * 0.55) +
      Math.cos(clampedX * 0.13 + seedOffset * 1.7) * (amplitude * 0.35) +
      Math.sin(clampedX * 0.29 + seedOffset * 0.6) * (amplitude * 0.28);
    pts.push(`${clampedX.toFixed(1)} ${(baseY + wave).toFixed(1)}`);
  }
  return pts.join(' L ');
}

function clampSingleLine(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) return cleaned;
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

export interface PetCareFlyerCanvasProps {
  petId: PetIllustrationId;
  eyebrow: string;
  archedTitle: string;
  headline: string;
  description: string;
  services: string[];
  phone: string;
  website: string;
  social: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function PetCareFlyerCanvas({
  petId,
  eyebrow,
  archedTitle,
  headline,
  description,
  services,
  phone,
  website,
  social,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: PetCareFlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const isA4 = paper.id === 'a4';
  const cx = widthPt / 2;
  const innerW = widthPt - marginPt * 2;

  // Vertical layout rhythm adapted cleanly for US Letter (792pt) & A4 (841.89pt)
  const eyebrowY = isA4 ? 62 : 56;
  const medallionY = isA4 ? 306 : 288;
  const medallionR = isA4 ? 118 : 118;
  const arcRadius = medallionR + 34;
  const tornUpperY = isA4 ? 344 : 326;
  const tornLowerY = tornUpperY + 32;

  const tornUpperLine = buildTornEdgePoints(widthPt, tornUpperY, 0.7, 5.2);
  const tornLowerLine = buildTornEdgePoints(widthPt, tornLowerY, 2.4, 5.6);

  const { glyphs: archedGlyphs, fontSize: archedFontSize } = layoutArchedTitle(
    archedTitle,
    cx,
    medallionY,
    arcRadius
  );

  const displayEyebrow = eyebrow.trim().toUpperCase();
  const headlineLines = wrapHeadlineBalanced(
    headline || 'Premium Pet Care Products For Your Precious Ones!',
    isA4 ? 30 : 32
  );
  const descLines = wrapTextLines(description, isA4 ? 64 : 68, 4);

  const headlineStartY = medallionY + medallionR + (isA4 ? 54 : 46);
  const headlineLineHeight = 27;
  const descStartY =
    headlineStartY + Math.max(1, headlineLines.length) * headlineLineHeight + 12;
  const descLineHeight = 15.5;

  // Active service badges (1-6), grouped cleanly in balanced rows of up to 3
  const activeServices = services
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
    .slice(0, 6);

  const serviceRows: string[][] = [];
  if (activeServices.length <= 3) {
    if (activeServices.length > 0) serviceRows.push(activeServices);
  } else if (activeServices.length === 4) {
    serviceRows.push(activeServices.slice(0, 2), activeServices.slice(2, 4));
  } else {
    serviceRows.push(activeServices.slice(0, 3), activeServices.slice(3, 6));
  }

  const pillW = isA4 ? 156 : 162;
  const pillH = 29;
  const pillGapX = 14;
  const pillGapY = 12;

  const descEndY =
    descLines.length > 0
      ? descStartY + (descLines.length - 1) * descLineHeight
      : headlineStartY + headlineLines.length * headlineLineHeight;

  const contactBarY = heightPt - 58;
  const totalPillsH =
    serviceRows.length > 0
      ? serviceRows.length * pillH + (serviceRows.length - 1) * pillGapY
      : 0;
  const idealPillsStartY = Math.max(descEndY + 28, isA4 ? 632 : 596);
  const maxPillsStartY = contactBarY - 36 - totalPillsH;
  const pillsStartY = Math.min(idealPillsStartY, maxPillsStartY);

  // Active contact footer items
  const contactItems: Array<{
    kind: 'phone' | 'website' | 'social';
    text: string;
  }> = [];
  if (phone.trim()) contactItems.push({ kind: 'phone', text: clampSingleLine(phone, 22) });
  if (website.trim())
    contactItems.push({ kind: 'website', text: clampSingleLine(website, 28) });
  if (social.trim()) contactItems.push({ kind: 'social', text: clampSingleLine(social, 24) });

  const aspectClass = isA4 ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const ariaTitle = archedTitle.trim() || 'Cute Pet Care Flyer';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${ariaTitle} - Printable Vector Flyer`}
      >
        {/* Base sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.bottomBg} />

        {/* Two-tone torn-paper header layers (Pro themes) or minimalist horizon hairline (Ink Saver) */}
        {!palette.monochrome ? (
          <g>
            {/* Upper color field */}
            <rect x={0} y={0} width={widthPt} height={tornLowerY + 12} fill={palette.topBg} />
            {/* Mid-tone torn paper shadow edge */}
            <path
              d={`M 0 ${tornUpperY} L ${tornUpperLine} L ${widthPt} ${tornLowerY + 16} L 0 ${tornLowerY + 16} Z`}
              fill={palette.tornShadowFill}
            />
            {/* Lower soft canvas with organic torn top edge */}
            <path
              d={`M 0 ${tornLowerY} L ${tornLowerLine} L ${widthPt} ${heightPt} L 0 ${heightPt} Z`}
              fill={palette.bottomBg}
            />
          </g>
        ) : (
          <g>
            {/* Ink-saver delicate torn-horizon double hairline behind medallion */}
            <path
              d={`M ${marginPt} ${tornUpperY + 8} L ${buildTornEdgePoints(widthPt - marginPt * 2, tornUpperY + 8, 0.7, 3.2)
                .split(' L ')
                .map((pair) => {
                  const [px, py] = pair.split(' ');
                  return `${(Number(px) + marginPt).toFixed(1)} ${py}`;
                })
                .join(' L ')}`}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={1.1}
            />
          </g>
        )}

        {/* Upper decorative crosses & paw prints (kept within safe visual margins) */}
        <VectorCrossMark
          x={marginPt + 18}
          y={eyebrowY - 4}
          size={5.5}
          stroke={palette.monochrome ? '#475569' : palette.upperAccentFill}
          strokeWidth={1.8}
        />
        <VectorCrossMark
          x={widthPt - marginPt - 18}
          y={eyebrowY - 4}
          size={5.5}
          stroke={palette.monochrome ? '#475569' : palette.upperAccentFill}
          strokeWidth={1.8}
        />

        <VectorPawPrint
          x={marginPt + 44}
          y={eyebrowY + 78}
          scale={0.86}
          rotate={-16}
          fill={palette.upperAccentFill}
          stroke={palette.upperAccentStroke}
          strokeWidth={palette.monochrome ? 1.4 : 0}
        />
        <VectorPawPrint
          x={widthPt - marginPt - 44}
          y={eyebrowY + 90}
          scale={0.86}
          rotate={18}
          fill={palette.upperAccentFill}
          stroke={palette.upperAccentStroke}
          strokeWidth={palette.monochrome ? 1.4 : 0}
        />

        {/* Lower decorative paw prints flanking circular medallion */}
        <VectorPawPrint
          x={marginPt + 36}
          y={tornLowerY + 46}
          scale={0.84}
          rotate={-12}
          fill={palette.lowerAccentFill}
          stroke={palette.lowerAccentStroke}
          strokeWidth={palette.monochrome ? 1.4 : 0}
        />
        <VectorPawPrint
          x={marginPt + 98}
          y={tornLowerY + 78}
          scale={0.78}
          rotate={14}
          fill={palette.lowerAccentFill}
          stroke={palette.lowerAccentStroke}
          strokeWidth={palette.monochrome ? 1.4 : 0}
        />
        <VectorPawPrint
          x={widthPt - marginPt - 36}
          y={tornLowerY + 46}
          scale={0.84}
          rotate={12}
          fill={palette.lowerAccentFill}
          stroke={palette.lowerAccentStroke}
          strokeWidth={palette.monochrome ? 1.4 : 0}
        />
        <VectorPawPrint
          x={widthPt - marginPt - 96}
          y={tornLowerY + 80}
          scale={0.78}
          rotate={-14}
          fill={palette.lowerAccentFill}
          stroke={palette.lowerAccentStroke}
          strokeWidth={palette.monochrome ? 1.4 : 0}
        />

        {/* Subtle lower crosses balancing the headline region */}
        <VectorCrossMark
          x={marginPt + 42}
          y={headlineStartY + 12}
          size={5}
          stroke={palette.monochrome ? '#64748B' : palette.lowerAccentFill}
          strokeWidth={1.7}
        />
        <VectorCrossMark
          x={widthPt - marginPt - 28}
          y={headlineStartY + 48}
          size={5}
          stroke={palette.monochrome ? '#64748B' : palette.lowerAccentFill}
          strokeWidth={1.7}
        />

        {/* Top Shop / Brand Label */}
        {displayEyebrow ? (
          <text
            x={cx}
            y={eyebrowY}
            fill={palette.eyebrowFill}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={10.5}
            fontWeight={600}
            letterSpacing={2.2}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {displayEyebrow}
          </text>
        ) : null}

        {/* Arched Bold Serif Display Title (per-character polar positioning for 100% PDF fidelity) */}
        <g aria-label={archedTitle || 'Happy Paws & Care'}>
          {archedGlyphs.map((glyph, index) => (
            <text
              key={`${index}-${glyph.char}`}
              x={glyph.x}
              y={glyph.y}
              transform={`rotate(${glyph.angleDeg.toFixed(2)}, ${glyph.x.toFixed(2)}, ${glyph.y.toFixed(2)})`}
              fill={palette.archedTitleFill}
              fontFamily='"Times", Georgia, serif'
              fontSize={archedFontSize}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {glyph.char}
            </text>
          ))}
        </g>

        {/* Circular Centerpiece Medallion & Pure-Vector Pet Portrait */}
        <g>
          {/* Outer ring backing */}
          <circle
            cx={cx}
            cy={medallionY}
            r={medallionR + 10}
            fill={palette.monochrome ? '#FFFFFF' : palette.medallionOuterRing}
            stroke={palette.monochrome ? palette.medallionOuterRing : 'none'}
            strokeWidth={palette.monochrome ? 2.2 : 0}
          />
          {/* Inner crisp ring */}
          <circle
            cx={cx}
            cy={medallionY}
            r={medallionR + 2.5}
            fill={palette.monochrome ? '#FFFFFF' : palette.medallionInnerRing}
          />

          {/* Pure-vector pet portrait drawn mathematically inside r = medallionR */}
          <PetMedallionArt
            petId={petId}
            cx={cx}
            cy={medallionY}
            radius={medallionR}
            colors={palette.petArt}
          />

          {/* Crisp top ring overlay to frame the circular boundary cleanly without clipPath */}
          <circle
            cx={cx}
            cy={medallionY}
            r={medallionR + 1.2}
            fill="none"
            stroke={palette.monochrome ? palette.medallionInnerRing : palette.medallionInnerRing}
            strokeWidth={palette.monochrome ? 1.4 : 3.2}
          />
        </g>

        {/* Promotional 2-Line Headline */}
        <g>
          {headlineLines.map((line, index) => (
            <text
              key={`hl-${index}`}
              x={cx}
              y={headlineStartY + index * headlineLineHeight}
              fill={palette.headlineFill}
              fontFamily='"Helvetica", Arial, sans-serif'
              fontSize={22}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* Centered Shop Overview Paragraph */}
        {descLines.length > 0 ? (
          <g>
            {descLines.map((line, index) => (
              <text
                key={`desc-${index}`}
                x={cx}
                y={descStartY + index * descLineHeight}
                fill={palette.bodyFill}
                fontFamily='"Helvetica", Arial, sans-serif'
                fontSize={10.5}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>
        ) : null}

        {/* Service / Offering Highlight Capsules (2x3 Balanced Grid) */}
        {serviceRows.length > 0 ? (
          <g>
            {serviceRows.map((row, rowIndex) => {
              const rowY = pillsStartY + rowIndex * (pillH + pillGapY);
              const rowTotalW = row.length * pillW + (row.length - 1) * pillGapX;
              const rowStartX = cx - rowTotalW / 2;

              return (
                <g key={`row-${rowIndex}`}>
                  {row.map((label, colIndex) => {
                    const rectX = rowStartX + colIndex * (pillW + pillGapX);
                    const displayLabel = clampSingleLine(label, 22);

                    return (
                      <g key={`svc-${rowIndex}-${colIndex}`}>
                        <rect
                          x={rectX}
                          y={rowY}
                          width={pillW}
                          height={pillH}
                          rx={9}
                          fill={palette.pillFill}
                          stroke={palette.pillStroke}
                          strokeWidth={palette.monochrome ? 1.25 : 0}
                        />
                        <text
                          x={rectX + pillW / 2}
                          y={rowY + pillH / 2 + 0.5}
                          fill={palette.pillText}
                          fontFamily='"Helvetica", Arial, sans-serif'
                          fontSize={10.5}
                          fontWeight={600}
                          textAnchor="middle"
                          dominantBaseline="central"
                        >
                          {displayLabel}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </g>
        ) : null}

        {/* Bottom 3-Column Contact Strip (within 36pt safe margin) */}
        {contactItems.length > 0 ? (
          <g>
            {contactItems.map((item, idx) => {
              const colCount = contactItems.length;
              const colW = innerW / colCount;
              const colCenterX = marginPt + colW * idx + colW / 2;
              const approxTextW = item.text.length * 5.6;
              const iconSize = 15;
              const gap = 6;
              const groupW = iconSize + gap + approxTextW;
              const startX = colCenterX - groupW / 2;
              const iconY = contactBarY - iconSize / 2;

              return (
                <g key={item.kind}>
                  {item.kind === 'phone' ? (
                    <VectorPhoneIcon
                      x={startX}
                      y={iconY}
                      size={iconSize}
                      color={palette.contactIcon}
                    />
                  ) : item.kind === 'website' ? (
                    <VectorGlobeIcon
                      x={startX}
                      y={iconY}
                      size={iconSize}
                      color={palette.contactIcon}
                    />
                  ) : (
                    <VectorSocialChatIcon
                      x={startX}
                      y={iconY}
                      size={iconSize}
                      color={palette.contactIcon}
                    />
                  )}
                  <text
                    x={startX + iconSize + gap}
                    y={contactBarY + 0.5}
                    fill={palette.contactText}
                    fontFamily='"Helvetica", Arial, sans-serif'
                    fontSize={9.8}
                    fontWeight={600}
                    textAnchor="start"
                    dominantBaseline="central"
                  >
                    {item.text}
                  </text>
                </g>
              );
            })}
          </g>
        ) : null}

        {/* Conditional Free-Tier Centered Footer Watermark (ONLY Free user + Free theme) */}
        {showFreeWatermark ? (
          <text
            x={cx}
            y={heightPt - 18}
            fill={palette.watermarkFill}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
