import React from 'react';
import type { PetIllustrationId } from '../types/print';

export interface PetIllustrationOption {
  id: PetIllustrationId;
  name: string;
  caption: string;
}

export const PET_ILLUSTRATION_OPTIONS: PetIllustrationOption[] = [
  { id: 'corgi', name: 'Corgi', caption: 'Cozy pet bed' },
  { id: 'cat', name: 'Tabby Cat', caption: 'Cushion & bell' },
  { id: 'puppy', name: 'Golden Puppy', caption: 'Bandana smile' },
  { id: 'bunny', name: 'Fluffy Bunny', caption: 'Clover cushion' },
];

export interface PetArtColors {
  monochrome: boolean;
  backdropFill: string;
  backdropAccent: string;
  bedFill: string;
  bedRimFill: string;
  outline: string;
  accentFill: string;
}

interface PetMedallionArtProps {
  petId: PetIllustrationId;
  cx: number;
  cy: number;
  radius: number;
  colors: PetArtColors;
}

function CorgiArt({ colors }: { colors: PetArtColors }) {
  const mono = colors.monochrome;
  const stroke = colors.outline;
  const furMain = mono ? '#F8FAFC' : '#D98543';
  const furLight = mono ? '#FFFFFF' : '#FFF8F0';
  const furShade = mono ? '#E2E8F0' : '#BE6C31';
  const earInner = mono ? '#E2E8F0' : '#F4B6B0';
  const cheek = mono ? '#E2E8F0' : '#F3A89E';
  const nose = mono ? '#111827' : '#2C2220';
  const tongue = mono ? '#CBD5E1' : '#EF8B95';
  const bedFill = mono ? '#F1F5F9' : colors.bedFill;
  const bedRim = mono ? '#FFFFFF' : colors.bedRimFill;
  const toyFill = mono ? '#FFFFFF' : '#E7D1B5';
  const toyShade = mono ? '#CBD5E1' : '#C9AE8D';
  const sw = mono ? 1.8 : 1.4;

  return (
    <g>
      {/* Subtle indoor studio bokeh circles inside medallion */}
      {!mono ? (
        <g>
          <circle cx={-66} cy={-54} r={22} fill={colors.backdropAccent} />
          <circle cx={72} cy={-38} r={16} fill={colors.backdropAccent} />
          <circle cx={58} cy={10} r={10} fill={colors.backdropAccent} />
        </g>
      ) : null}

      {/* Cozy lower plush pet bed fitted to circular arc r=118.3 */}
      <path
        d="M -113 35 Q 0 18 113 35 A 118.3 118.3 0 0 1 -113 35 Z"
        fill={bedFill}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1.4 : 0}
      />
      {/* Bed upper bolster lip */}
      <path
        d="M -108 38 Q -58 26 0 31 Q 58 26 108 38 Q 98 54 68 58 Q 0 64 -68 58 Q -98 54 -108 38 Z"
        fill={bedRim}
        stroke={stroke}
        strokeWidth={mono ? 1.5 : 0.9}
      />

      {/* Corgi back & side body tucked in bed */}
      <path
        d="M -76 48 C -78 12 -46 2 0 6 C 46 2 76 16 74 48 C 66 68 38 78 0 78 C -38 78 -68 68 -76 48 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Darker saddle patch on left back */}
      {!mono ? (
        <path
          d="M -73 42 C -72 20 -52 10 -32 13 C -42 26 -44 42 -40 56 C -58 56 -69 51 -73 42 Z"
          fill="#4A3832"
        />
      ) : null}

      {/* Fluffy white chest */}
      <path
        d="M -36 32 C -38 56 -22 72 0 72 C 22 72 38 56 36 32 C 24 26 -24 26 -36 32 Z"
        fill={furLight}
        stroke={stroke}
        strokeWidth={mono ? 1.4 : 0.9}
      />

      {/* Tall perked Corgi ears */}
      <path
        d="M -46 -32 C -64 -58 -68 -84 -54 -88 C -38 -92 -20 -68 -14 -46 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M -43 -39 C -54 -56 -56 -74 -48 -77 C -39 -79 -28 -64 -23 -47 Z"
        fill={earInner}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1 : 0}
      />

      <path
        d="M 46 -32 C 64 -58 68 -84 54 -88 C 38 -92 20 -68 14 -46 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M 43 -39 C 54 -56 56 -74 48 -77 C 39 -79 28 -64 23 -47 Z"
        fill={earInner}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1 : 0}
      />

      {/* Corgi head base */}
      <path
        d="M -52 -14 C -54 -44 -30 -56 0 -56 C 30 -56 54 -44 52 -14 C 50 14 34 32 0 32 C -34 32 -50 14 -52 -14 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Classic white forehead blaze & wide fluffy muzzle */}
      <path
        d="M 0 -54 C -7 -42 -9 -22 -12 -10 C -26 -8 -44 -2 -44 12 C -44 26 -24 34 0 34 C 24 34 44 26 44 12 C 44 -2 26 -8 12 -10 C 9 -22 7 -42 0 -54 Z"
        fill={furLight}
      />
      {/* Subtle fur cheek tuft outlines */}
      <path
        d="M -50 -6 Q -56 4 -47 12"
        fill="none"
        stroke={furShade}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <path
        d="M 50 -6 Q 56 4 47 12"
        fill="none"
        stroke={furShade}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Expressive eyebrow dots */}
      <ellipse cx={-21} cy={-32} rx={5.5} ry={3} fill={furLight} />
      <ellipse cx={21} cy={-32} rx={5.5} ry={3} fill={furLight} />

      {/* Rosy cheeks */}
      <ellipse cx={-32} cy={4} rx={8} ry={4.8} fill={cheek} />
      <ellipse cx={32} cy={4} rx={8} ry={4.8} fill={cheek} />

      {/* Bright shiny eyes */}
      <circle cx={-21} cy={-16} r={6.8} fill={nose} />
      <circle cx={-23} cy={-18.5} r={2.3} fill="#FFFFFF" />
      <circle cx={-18.5} cy={-13.5} r={1.1} fill="#FFFFFF" />

      <circle cx={21} cy={-16} r={6.8} fill={nose} />
      <circle cx={19} cy={-18.5} r={2.3} fill="#FFFFFF" />
      <circle cx={23.5} cy={-13.5} r={1.1} fill="#FFFFFF" />

      {/* Glossy dark nose */}
      <path
        d="M -9 -2 C -9 -7 9 -7 9 -2 C 9 4 4 8 0 8 C -4 8 -9 4 -9 -2 Z"
        fill={nose}
      />
      <ellipse cx={-2.5} cy={-2.5} rx={2.4} ry={1.2} fill="#FFFFFF" />

      {/* Happy open smiling mouth + pink tongue */}
      <path
        d="M -14 14 Q -7 21 0 14 Q 7 21 14 14"
        fill="none"
        stroke={nose}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={0} y1={8} x2={0} y2={14} stroke={nose} strokeWidth={2} strokeLinecap="round" />
      <path
        d="M -7 17 C -7 26 -3 30 0 30 C 3 30 7 26 7 17 Z"
        fill={tongue}
        stroke={nose}
        strokeWidth={1.3}
      />
      <line x1={0} y1={17} x2={0} y2={25} stroke={nose} strokeWidth={0.9} strokeLinecap="round" />

      {/* Front bed bolster foreground lip */}
      <path
        d="M -96 64 Q 0 86 96 64 A 118 118 0 0 1 -96 64 Z"
        fill={bedFill}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1.2 : 0}
      />
      <path
        d="M -94 64 Q 0 82 94 64"
        fill="none"
        stroke={stroke}
        strokeWidth={mono ? 1.4 : 1.1}
        strokeLinecap="round"
      />

      {/* Little front white paw resting on bed edge */}
      <ellipse
        cx={-42}
        cy={62}
        rx={16}
        ry={10.5}
        fill={furLight}
        stroke={stroke}
        strokeWidth={sw}
      />
      <line x1={-47} y1={62} x2={-47} y2={70} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />
      <line x1={-37} y1={62} x2={-37} y2={70} stroke={stroke} strokeWidth={1.2} strokeLinecap="round" />

      {/* Cute plush bone toy resting beside paw */}
      <g transform="translate(18, 68) rotate(-7)">
        <circle cx={-16} cy={-5} r={6} fill={toyFill} stroke={stroke} strokeWidth={1.3} />
        <circle cx={-16} cy={5} r={6} fill={toyFill} stroke={stroke} strokeWidth={1.3} />
        <circle cx={16} cy={-5} r={6} fill={toyFill} stroke={stroke} strokeWidth={1.3} />
        <circle cx={16} cy={5} r={6} fill={toyFill} stroke={stroke} strokeWidth={1.3} />
        <rect
          x={-16}
          y={-5.5}
          width={32}
          height={11}
          rx={4}
          fill={toyFill}
          stroke={stroke}
          strokeWidth={1.3}
        />
        <line x1={-8} y1={0} x2={8} y2={0} stroke={toyShade} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    </g>
  );
}

function TabbyCatArt({ colors }: { colors: PetArtColors }) {
  const mono = colors.monochrome;
  const stroke = colors.outline;
  const furMain = mono ? '#F8FAFC' : '#E8A563';
  const furLight = mono ? '#FFFFFF' : '#FFF7EC';
  const stripe = mono ? '#94A3B8' : '#B86B2B';
  const earInner = mono ? '#E2E8F0' : '#F4B4B8';
  const nose = mono ? '#94A3B8' : '#EA8C94';
  const ink = mono ? '#111827' : '#2C2320';
  const cushionFill = mono ? '#F1F5F9' : colors.bedFill;
  const collarFill = mono ? '#111827' : colors.accentFill;
  const bellFill = mono ? '#FFFFFF' : '#F2C14E';
  const sw = mono ? 1.8 : 1.4;

  return (
    <g>
      {!mono ? (
        <g>
          <circle cx={-68} cy={-46} r={20} fill={colors.backdropAccent} />
          <circle cx={68} cy={-52} r={14} fill={colors.backdropAccent} />
        </g>
      ) : null}

      {/* Lower soft cushion hugging circular arc */}
      <path
        d="M -110 42 Q 0 26 110 42 A 118.3 118.3 0 0 1 -110 42 Z"
        fill={cushionFill}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1.4 : 0}
      />
      <path
        d="M -105 44 Q 0 30 105 44"
        fill="none"
        stroke={stroke}
        strokeWidth={mono ? 1.3 : 0.9}
      />

      {/* Curled tail peeking on right */}
      <path
        d="M 46 66 C 72 64 82 44 74 28 C 68 18 58 24 62 34 C 66 44 58 52 44 54 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Sitting plump cat body */}
      <path
        d="M -48 68 C -52 34 -34 18 0 18 C 34 18 52 34 48 68 C 38 78 -38 78 -48 68 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />
      <ellipse cx={0} cy={52} rx={26} ry={22} fill={furLight} />

      {/* Pointed ears */}
      <path
        d="M -46 -26 L -54 -76 L -14 -48 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path d="M -42 -34 L -47 -64 L -22 -46 Z" fill={earInner} />

      <path
        d="M 46 -26 L 54 -76 L 14 -48 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path d="M 42 -34 L 47 -64 L 22 -46 Z" fill={earInner} />

      {/* Round fluffy cat head */}
      <ellipse
        cx={0}
        cy={-14}
        rx={52}
        ry={43}
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Forehead tabby stripes */}
      <path d="M 0 -55 L 0 -38" stroke={stripe} strokeWidth={4.2} strokeLinecap="round" />
      <path d="M -13 -52 L -10 -39" stroke={stripe} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 13 -52 L 10 -39" stroke={stripe} strokeWidth={3.4} strokeLinecap="round" />
      {/* Side cheek tabby stripes */}
      <path d="M -48 -14 L -36 -11" stroke={stripe} strokeWidth={3} strokeLinecap="round" />
      <path d="M -49 -4 L -37 -4" stroke={stripe} strokeWidth={3} strokeLinecap="round" />
      <path d="M 48 -14 L 36 -11" stroke={stripe} strokeWidth={3} strokeLinecap="round" />
      <path d="M 49 -4 L 37 -4" stroke={stripe} strokeWidth={3} strokeLinecap="round" />

      {/* Soft cream muzzle & chin */}
      <ellipse cx={-11} cy={6} rx={14} ry={11} fill={furLight} />
      <ellipse cx={11} cy={6} rx={14} ry={11} fill={furLight} />
      <ellipse cx={0} cy={14} rx={15} ry={9} fill={furLight} />

      {/* Rosy cheeks */}
      <ellipse cx={-30} cy={4} rx={7} ry={4} fill={earInner} />
      <ellipse cx={30} cy={4} rx={7} ry={4} fill={earInner} />

      {/* Bright cat eyes */}
      <ellipse cx={-20} cy={-16} rx={7} ry={8} fill={ink} />
      <circle cx={-22} cy={-19} r={2.5} fill="#FFFFFF" />
      <circle cx={-18} cy={-13} r={1.2} fill="#FFFFFF" />

      <ellipse cx={20} cy={-16} rx={7} ry={8} fill={ink} />
      <circle cx={18} cy={-19} r={2.5} fill="#FFFFFF" />
      <circle cx={22} cy={-13} r={1.2} fill="#FFFFFF" />

      {/* Tiny pink triangle nose & sweet w smile */}
      <polygon points="-6,-2 6,-2 0,5" fill={nose} stroke={ink} strokeWidth={1.1} strokeLinejoin="round" />
      <path
        d="M -12 10 Q -6 16 0 10 Q 6 16 12 10"
        fill="none"
        stroke={ink}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={0} y1={5} x2={0} y2={10} stroke={ink} strokeWidth={1.6} strokeLinecap="round" />

      {/* Whiskers */}
      <line x1={-34} y1={2} x2={-66} y2={-3} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={-35} y1={8} x2={-68} y2={9} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={-33} y1={14} x2={-62} y2={20} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />

      <line x1={34} y1={2} x2={66} y2={-3} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={35} y1={8} x2={68} y2={9} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={33} y1={14} x2={62} y2={20} stroke={ink} strokeWidth={1.3} strokeLinecap="round" />

      {/* Collar & gold bell */}
      <path
        d="M -32 23 Q 0 34 32 23 L 34 31 Q 0 42 -34 31 Z"
        fill={collarFill}
        stroke={stroke}
        strokeWidth={1.2}
      />
      <circle cx={0} cy={38} r={7.5} fill={bellFill} stroke={stroke} strokeWidth={1.4} />
      <circle cx={0} cy={39.5} r={1.8} fill={stroke} />

      {/* Neat front paws */}
      <ellipse cx={-20} cy={66} rx={13} ry={9} fill={furLight} stroke={stroke} strokeWidth={sw} />
      <ellipse cx={20} cy={66} rx={13} ry={9} fill={furLight} stroke={stroke} strokeWidth={sw} />
      <line x1={-20} y1={66} x2={-20} y2={74} stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={20} y1={66} x2={20} y2={74} stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

function GoldenPuppyArt({ colors }: { colors: PetArtColors }) {
  const mono = colors.monochrome;
  const stroke = colors.outline;
  const furMain = mono ? '#F8FAFC' : '#E7BA73';
  const furEar = mono ? '#E2E8F0' : '#CE994E';
  const furLight = mono ? '#FFFFFF' : '#FFF6E6';
  const ink = mono ? '#111827' : '#2C221E';
  const tongue = mono ? '#CBD5E1' : '#EF8B95';
  const bandana = mono ? '#111827' : colors.accentFill;
  const cushionFill = mono ? '#F1F5F9' : colors.bedFill;
  const sw = mono ? 1.8 : 1.4;

  return (
    <g>
      {!mono ? (
        <g>
          <circle cx={-66} cy={-50} r={19} fill={colors.backdropAccent} />
          <circle cx={68} cy={-36} r={15} fill={colors.backdropAccent} />
        </g>
      ) : null}

      {/* Lower blanket hugging circular arc */}
      <path
        d="M -110 42 Q 0 26 110 42 A 118.3 118.3 0 0 1 -110 42 Z"
        fill={cushionFill}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1.4 : 0}
      />

      {/* Puppy shoulders & chest */}
      <path
        d="M -54 68 C -56 30 -36 16 0 16 C 36 16 56 30 54 68 C 40 78 -40 78 -54 68 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Folded neckerchief bandana */}
      <path
        d="M -38 22 Q 0 34 38 22 L 0 60 Z"
        fill={bandana}
        stroke={stroke}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <circle cx={0} cy={38} r={3.5} fill="#FFFFFF" />

      {/* Soft floppy ears */}
      <path
        d="M -44 -34 C -68 -30 -76 2 -66 24 C -58 36 -40 30 -38 12 C -36 -4 -38 -20 -44 -34 Z"
        fill={furEar}
        stroke={stroke}
        strokeWidth={sw}
      />
      <path
        d="M 44 -34 C 68 -30 76 2 66 24 C 58 36 40 30 38 12 C 36 -4 38 -20 44 -34 Z"
        fill={furEar}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Round puppy head */}
      <path
        d="M -48 -18 C -50 -48 -28 -62 0 -62 C 28 -62 50 -48 48 -18 C 48 12 32 28 0 28 C -32 28 -48 12 -48 -18 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />

      {/* Fluffy top head tuft */}
      <path
        d="M -12 -60 Q -2 -74 6 -60 Q 14 -70 16 -58"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Soft cream muzzle */}
      <ellipse cx={0} cy={4} rx={28} ry={20} fill={furLight} />
      <ellipse cx={-19} cy={-32} rx={6} ry={3.2} fill={furLight} />
      <ellipse cx={19} cy={-32} rx={6} ry={3.2} fill={furLight} />

      {/* Friendly dark eyes */}
      <circle cx={-19} cy={-18} r={6.8} fill={ink} />
      <circle cx={-21} cy={-20.5} r={2.3} fill="#FFFFFF" />
      <circle cx={-16.5} cy={-15.5} r={1.1} fill="#FFFFFF" />

      <circle cx={19} cy={-18} r={6.8} fill={ink} />
      <circle cx={17} cy={-20.5} r={2.3} fill="#FFFFFF" />
      <circle cx={21.5} cy={-15.5} r={1.1} fill="#FFFFFF" />

      {/* Rounded glossy nose */}
      <path
        d="M -10 -4 C -10 -10 10 -10 10 -4 C 10 3 5 7 0 7 C -5 7 -10 3 -10 -4 Z"
        fill={ink}
      />
      <ellipse cx={-3} cy={-4.5} rx={2.8} ry={1.3} fill="#FFFFFF" />

      {/* Big joyful puppy smile + tongue */}
      <line x1={0} y1={7} x2={0} y2={13} stroke={ink} strokeWidth={2} strokeLinecap="round" />
      <path
        d="M -15 12 Q -8 20 0 13 Q 8 20 15 12"
        fill="none"
        stroke={ink}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        d="M -7 16 C -7 26 -3 30 0 30 C 3 30 7 26 7 16 Z"
        fill={tongue}
        stroke={ink}
        strokeWidth={1.3}
      />

      {/* Front paws resting on blanket */}
      <ellipse cx={-28} cy={66} rx={15} ry={9.5} fill={furLight} stroke={stroke} strokeWidth={sw} />
      <ellipse cx={28} cy={66} rx={15} ry={9.5} fill={furLight} stroke={stroke} strokeWidth={sw} />
      <line x1={-31} y1={66} x2={-31} y2={74} stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={-24} y1={66} x2={-24} y2={74} stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={24} y1={66} x2={24} y2={74} stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={31} y1={66} x2={31} y2={74} stroke={stroke} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

function FluffyBunnyArt({ colors }: { colors: PetArtColors }) {
  const mono = colors.monochrome;
  const stroke = colors.outline;
  const furMain = mono ? '#FFFFFF' : '#F8EFE6';
  const furShade = mono ? '#F1F5F9' : '#EADACC';
  const earInner = mono ? '#E2E8F0' : '#F4B8BE';
  const blush = mono ? '#E2E8F0' : '#F5B5BC';
  const ink = mono ? '#111827' : '#312624';
  const leafFill = mono ? '#CBD5E1' : '#5E9C76';
  const cushionFill = mono ? '#F1F5F9' : colors.bedFill;
  const sw = mono ? 1.8 : 1.4;

  return (
    <g>
      {!mono ? (
        <g>
          <circle cx={-66} cy={-44} r={18} fill={colors.backdropAccent} />
          <circle cx={68} cy={-48} r={14} fill={colors.backdropAccent} />
        </g>
      ) : null}

      {/* Lower soft cushion */}
      <path
        d="M -109 44 Q 0 28 109 44 A 118.3 118.3 0 0 1 -109 44 Z"
        fill={cushionFill}
        stroke={mono ? stroke : 'none'}
        strokeWidth={mono ? 1.4 : 0}
      />

      {/* Tall bunny ears */}
      <g transform="translate(-24, -64) rotate(-14)">
        <ellipse cx={0} cy={0} rx={15} ry={38} fill={furMain} stroke={stroke} strokeWidth={sw} />
        <ellipse cx={0} cy={4} rx={8} ry={25} fill={earInner} />
      </g>
      <g transform="translate(24, -64) rotate(12)">
        <ellipse cx={0} cy={0} rx={15} ry={38} fill={furMain} stroke={stroke} strokeWidth={sw} />
        <ellipse cx={0} cy={4} rx={8} ry={25} fill={earInner} />
      </g>

      {/* Cozy bunny body */}
      <path
        d="M -46 68 C -48 36 -30 22 0 22 C 30 22 48 36 46 68 C 36 78 -36 78 -46 68 Z"
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />
      <ellipse cx={0} cy={52} rx={24} ry={18} fill={furShade} />

      {/* Fluffy bunny head */}
      <ellipse
        cx={0}
        cy={-4}
        rx={48}
        ry={39}
        fill={furMain}
        stroke={stroke}
        strokeWidth={sw}
      />
      {/* Fluffy cheek puffs */}
      <circle cx={-34} cy={8} r={16} fill={furMain} />
      <circle cx={34} cy={8} r={16} fill={furMain} />
      <path
        d="M -47 2 C -54 12 -44 26 -26 27"
        fill="none"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
      />
      <path
        d="M 47 2 C 54 12 44 26 26 27"
        fill="none"
        stroke={stroke}
        strokeWidth={sw}
        strokeLinecap="round"
      />

      {/* Rosy blush cheeks */}
      <ellipse cx={-31} cy={8} rx={8.5} ry={5} fill={blush} />
      <ellipse cx={31} cy={8} rx={8.5} ry={5} fill={blush} />

      {/* Bright round bunny eyes */}
      <circle cx={-19} cy={-10} r={6.6} fill={ink} />
      <circle cx={-21} cy={-12.5} r={2.3} fill="#FFFFFF" />
      <circle cx={-16.8} cy={-7.8} r={1.1} fill="#FFFFFF" />

      <circle cx={19} cy={-10} r={6.6} fill={ink} />
      <circle cx={17} cy={-12.5} r={2.3} fill="#FFFFFF" />
      <circle cx={21.2} cy={-7.8} r={1.1} fill="#FFFFFF" />

      {/* Tiny pink Y-nose & sweet smile */}
      <polygon points="-5,1 5,1 0,7" fill={earInner} stroke={ink} strokeWidth={1.1} strokeLinejoin="round" />
      <path
        d="M -9 13 Q -4.5 18 0 12 Q 4.5 18 9 13"
        fill="none"
        stroke={ink}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <line x1={0} y1={7} x2={0} y2={12} stroke={ink} strokeWidth={1.5} strokeLinecap="round" />

      {/* Delicate whiskers */}
      <line x1={-34} y1={4} x2={-58} y2={0} stroke={ink} strokeWidth={1.2} strokeLinecap="round" />
      <line x1={-35} y1={11} x2={-60} y2={13} stroke={ink} strokeWidth={1.2} strokeLinecap="round" />
      <line x1={34} y1={4} x2={58} y2={0} stroke={ink} strokeWidth={1.2} strokeLinecap="round" />
      <line x1={35} y1={11} x2={60} y2={13} stroke={ink} strokeWidth={1.2} strokeLinecap="round" />

      {/* Little clover sprig tucked near paws */}
      <g transform="translate(36, 56) rotate(14)">
        <path d="M 0 14 Q 2 2 0 -6" fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
        <ellipse cx={-6} cy={-4} rx={7} ry={4.5} transform="rotate(-24, -6, -4)" fill={leafFill} stroke={stroke} strokeWidth={1.2} />
        <ellipse cx={6} cy={-4} rx={7} ry={4.5} transform="rotate(24, 6, -4)" fill={leafFill} stroke={stroke} strokeWidth={1.2} />
      </g>

      {/* Fluffy tucked paws */}
      <ellipse cx={-18} cy={64} rx={13} ry={9} fill={furMain} stroke={stroke} strokeWidth={sw} />
      <ellipse cx={16} cy={64} rx={13} ry={9} fill={furMain} stroke={stroke} strokeWidth={sw} />
    </g>
  );
}

export function PetMedallionArt({
  petId,
  cx,
  cy,
  radius,
  colors,
}: PetMedallionArtProps) {
  const scale = radius / 120;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale.toFixed(4)})`}>
      {/* Circular medallion backdrop */}
      <circle cx={0} cy={0} r={119} fill={colors.backdropFill} />

      {petId === 'corgi' ? (
        <CorgiArt colors={colors} />
      ) : petId === 'cat' ? (
        <TabbyCatArt colors={colors} />
      ) : petId === 'puppy' ? (
        <GoldenPuppyArt colors={colors} />
      ) : (
        <FluffyBunnyArt colors={colors} />
      )}
    </g>
  );
}

/** Compact vector preview icon for the left sidebar pet picker */
export function PetPickerThumbnail({ petId }: { petId: PetIllustrationId }) {
  const colors: PetArtColors = {
    monochrome: false,
    backdropFill: '#F1F5F9',
    backdropAccent: '#E2E8F0',
    bedFill: '#475569',
    bedRimFill: '#64748B',
    outline: '#1E293B',
    accentFill: '#145374',
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className="w-9 h-9 shrink-0 block"
      aria-hidden="true"
    >
      <PetMedallionArt petId={petId} cx={32} cy={32} radius={29} colors={colors} />
      <circle cx={32} cy={32} r={29.5} fill="none" stroke="#CBD5E1" strokeWidth={1.6} />
    </svg>
  );
}

/** Pure-vector paw print motif */
export function VectorPawPrint({
  x,
  y,
  scale = 1,
  rotate = 0,
  fill,
  stroke = 'none',
  strokeWidth = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Main palm pad */}
      <path
        d="M -11 6 C -11 -2 -5 -7 0 -7 C 5 -7 11 -2 11 6 C 11 12 6 14 2.5 12.2 C 0.9 11.4 -0.9 11.4 -2.5 12.2 C -6 14 -11 12 -11 6 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      {/* Four toe pads */}
      <ellipse
        cx={-12.5}
        cy={-4.5}
        rx={3.5}
        ry={5}
        transform="rotate(-24, -12.5, -4.5)"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <ellipse
        cx={-4.5}
        cy={-12.5}
        rx={3.7}
        ry={5.3}
        transform="rotate(-8, -4.5, -12.5)"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <ellipse
        cx={4.5}
        cy={-12.5}
        rx={3.7}
        ry={5.3}
        transform="rotate(8, 4.5, -12.5)"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <ellipse
        cx={12.5}
        cy={-4.5}
        rx={3.5}
        ry={5}
        transform="rotate(24, 12.5, -4.5)"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </g>
  );
}

/** Crisp pure-vector diagonal cross accent */
export function VectorCrossMark({
  x,
  y,
  size = 6,
  stroke,
  strokeWidth = 2,
}: {
  x: number;
  y: number;
  size?: number;
  stroke: string;
  strokeWidth?: number;
}) {
  return (
    <g>
      <line
        x1={x - size}
        y1={y - size}
        x2={x + size}
        y2={y + size}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <line
        x1={x + size}
        y1={y - size}
        x2={x - size}
        y2={y + size}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </g>
  );
}

/** Pure-vector phone handset icon for flyer contact strip */
export function VectorPhoneIcon({
  x,
  y,
  size = 15,
  color,
}: {
  x: number;
  y: number;
  size?: number;
  color: string;
}) {
  const s = size / 24;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s.toFixed(4)})`}>
      <path
        d="M 6.6 2.8 C 7.2 2.2 8.2 2.3 8.7 3.0 L 10.9 6.2 C 11.3 6.8 11.2 7.7 10.6 8.2 L 9.1 9.4 C 10.1 11.5 12.5 13.9 14.6 14.9 L 15.8 13.4 C 16.3 12.8 17.2 12.7 17.8 13.1 L 21.0 15.3 C 21.7 15.8 21.8 16.8 21.2 17.4 L 19.6 19.2 C 18.6 20.3 17.0 20.7 15.5 20.2 C 10.4 18.6 5.4 13.6 3.8 8.5 C 3.3 7.0 3.7 5.4 4.8 4.4 Z"
        fill={color}
      />
    </g>
  );
}

/** Pure-vector globe icon for website contact item */
export function VectorGlobeIcon({
  x,
  y,
  size = 16,
  color,
}: {
  x: number;
  y: number;
  size?: number;
  color: string;
}) {
  const s = size / 24;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s.toFixed(4)})`}>
      <circle cx={12} cy={12} r={9.2} fill="none" stroke={color} strokeWidth={1.7} />
      <ellipse cx={12} cy={12} rx={4.6} ry={9.2} fill="none" stroke={color} strokeWidth={1.4} />
      <line x1={2.9} y1={12} x2={21.1} y2={12} stroke={color} strokeWidth={1.4} />
      <path d="M 4.4 7.5 Q 12 9.4 19.6 7.5" fill="none" stroke={color} strokeWidth={1.3} />
      <path d="M 4.4 16.5 Q 12 14.6 19.6 16.5" fill="none" stroke={color} strokeWidth={1.3} />
    </g>
  );
}

/** Pure-vector overlapping chat bubbles icon for social handle */
export function VectorSocialChatIcon({
  x,
  y,
  size = 16,
  color,
}: {
  x: number;
  y: number;
  size?: number;
  color: string;
}) {
  const s = size / 24;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s.toFixed(4)})`}>
      <path
        d="M 8 4 H 20 A 2 2 0 0 1 22 6 V 13 A 2 2 0 0 1 20 15 H 16 L 13.5 17.5 V 15 H 8 A 2 2 0 0 1 6 13 V 6 A 2 2 0 0 1 8 4 Z"
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <line x1={10} y1={8.5} x2={18} y2={8.5} stroke={color} strokeWidth={1.4} strokeLinecap="round" />
      <line x1={10} y1={11.5} x2={15.5} y2={11.5} stroke={color} strokeWidth={1.4} strokeLinecap="round" />
      <path
        d="M 6 11 H 4 A 1.8 1.8 0 0 0 2.2 12.8 V 18 A 1.8 1.8 0 0 0 4 19.8 H 6.5 V 22 L 9.5 19.8 H 13.5 A 1.8 1.8 0 0 0 15.3 18 V 17"
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
