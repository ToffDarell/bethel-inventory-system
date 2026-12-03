/**
 * Bethel Baptist Hospital — Isometric Hospital Property & Asset Tracker Workstation
 * Editable /isometric model + SVG generator.
 *
 * Run to regenerate public/images/bethel-login-illustration.svg:
 *   node resources/js/isometric/bethel-asset-station.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SKILL_KIT = 'C:/Users/ToffD/.agents/skills/isometric/kit/dist/index.js';
const {
  defineDrawing,
  box,
  cbox,
  cyl,
  grid,
  render,
} = await import(pathToFileURL(SKILL_KIT).href);

const FL = 0.24;
const SCENE_W = 7.6;
const SCENE_D = 5.4;

/**
 * Helper: generate vertical barcode bars in a decal rectangle.
 * Under facing:'left', u runs right-to-left on front faces, so bars look symmetric and crisp either way.
 */
function barcodeSegs(x, y, w, h, count = 14) {
  const segs = [];
  const step = w / count;
  for (let i = 0; i < count; i++) {
    // Vary spacing/presence slightly to look like a real Code 128 barcode
    if (i === 4 || i === 10) continue;
    const bx = x + i * step;
    segs.push([bx, y, bx, y + h]);
  }
  return { t: 'segs', stroke: true, width: 1.15, segs };
}

export const bethelAssetStation = defineDrawing({
  id: 'bethel-asset-station',
  name: 'Bethel Hospital Property & Asset Tracker Station',
  category: 'health',
  tags: ['hospital', 'asset', 'property', 'inventory', 'barcode', 'medical', 'monitor', 'bethel', 'login'],
  kind: 'scene',
  prompt: '/isometric right-facing hospital property tracker workstation with BBH property tag logo, asset register monitor, patient vital-signs monitor, crimson medical case, tagged equipment boxes, barcode scanner, and verification checkmark',
  description: 'An isometric hospital property tracking workstation featuring a desktop asset register monitor, a patient vital-signs monitor with ECG trace, a crimson medical equipment case, stacked tagged hospital equipment boxes, a handheld barcode scanner, a floating BBH hospital property tag with barcode, and a verification checkmark medallion.',
  createdAt: '2026-12-03',
  parts: [
    // 1. Clinical base platform
    box([0, 0, 0], [SCENE_W, FL, SCENE_D], {
      id: 'floor',
      r: 0.20,
      axis: 'y',
      role: 'face',
      decals: {
        top: [
          { t: 'rect', x: 0.22, y: 0.22, w: SCENE_W - 0.44, h: SCENE_D - 0.44, r: 0.14, stroke: 'soft' },
        ],
      },
    }),

    // 2. Subtle architectural backdrop panel (grounds the floating tag & checkmark)
    box([0.85, FL, 0.30], [5.9, 4.35, 0.14], {
      id: 'backdrop-wall',
      r: 0.14,
      axis: 'z',
      role: 'detail',
      decals: {
        front: [
          { t: 'rect', x: 0.16, y: 0.16, w: 5.58, h: 4.03, r: 0.08, fill: 'bg', stroke: 'soft' },
          // Subtle hospital cross accent (upper-right on screen under facing:'left')
          { t: 'segs', stroke: 'accent', width: 1.4, segs: [[0.48, 0.56, 0.72, 0.56], [0.60, 0.44, 0.60, 0.68]] },
        ],
      },
    }),

    // 3. Central Asset Register Workstation Desk (dark charcoal body + light tabletop)
    box([2.05, FL, 1.05], [3.10, 1.18, 1.55], {
      id: 'desk-body',
      r: 0.08,
      axis: 'y',
      role: 'ink',
      decals: {
        front: [
          { t: 'segs', stroke: 'soft', segs: [[1.05, 0.16, 1.05, 1.02], [2.05, 0.16, 2.05, 1.02]] },
        ],
      },
    }),
    box([1.95, FL + 1.18, 0.95], [3.30, 0.14, 1.75], {
      id: 'desk-top',
      r: 0.08,
      axis: 'y',
      role: 'detail',
    }),

    // 4. Widescreen Desktop Asset Register Monitor (on desk)
    cbox(3.60, FL + 1.32, 1.48, [0.92, 0.08, 0.54], { id: 'mon-base', r: 0.04, axis: 'y', role: 'ink' }),
    cbox(3.60, FL + 1.40, 1.40, [0.22, 0.34, 0.16], { id: 'mon-neck', r: 0.03, axis: 'y', role: 'detail' }),
    box([2.35, FL + 1.74, 1.28], [2.50, 1.52, 0.14], {
      id: 'mon-screen',
      r: 0.09,
      axis: 'z',
      role: 'ink',
      decals: {
        front: [
          // Screen inner display canvas
          { t: 'rect', x: 0.12, y: 0.12, w: 2.26, h: 1.28, r: 0.05, fill: 'face' },
          // Crimson institutional top navbar strip (mirrors Bethel header!)
          { t: 'rect', x: 0.12, y: 0.12, w: 2.26, h: 0.22, r: 0.04, fill: 'accent' },
          { t: 'rect', x: 1.92, y: 0.12, w: 0.46, h: 0.22, r: 0.03, fill: 'body' },
          // 3 KPI summary cards across the top
          { t: 'rect', x: 1.66, y: 0.42, w: 0.62, h: 0.26, r: 0.04, fill: 'bg', stroke: 'soft' },
          { t: 'rect', x: 0.94, y: 0.42, w: 0.62, h: 0.26, r: 0.04, fill: 'bg', stroke: 'soft' },
          { t: 'rect', x: 0.22, y: 0.42, w: 0.62, h: 0.26, r: 0.04, fill: 'bg', stroke: 'soft' },
          // Dark table header bar
          { t: 'rect', x: 0.22, y: 0.76, w: 2.06, h: 0.12, r: 0.03, fill: 'ink' },
          // Asset register table rows (status dots on screen-left = higher u, bars extending screen-right)
          { t: 'circle', cx: 2.16, cy: 0.98, r: 0.035, fill: 'accent' },
          { t: 'bar', x: 1.48, y: 0.95, w: 0.58, h: 0.06, fill: 'ink' },
          { t: 'bar', x: 0.28, y: 0.95, w: 1.06, h: 0.06, fill: 'soft' },

          { t: 'circle', cx: 2.16, cy: 1.13, r: 0.035, fill: 'ink' },
          { t: 'bar', x: 1.48, y: 1.10, w: 0.58, h: 0.06, fill: 'ink' },
          { t: 'bar', x: 0.42, y: 1.10, w: 0.92, h: 0.06, fill: 'soft' },

          { t: 'circle', cx: 2.16, cy: 1.28, r: 0.035, fill: 'accent' },
          { t: 'bar', x: 1.48, y: 1.25, w: 0.58, h: 0.06, fill: 'ink' },
          { t: 'bar', x: 0.34, y: 1.25, w: 1.00, h: 0.06, fill: 'soft' },
        ],
      },
    }),

    // Compact keyboard on desk
    box([2.85, FL + 1.32, 2.02], [1.45, 0.06, 0.46], {
      id: 'keyboard',
      r: 0.03,
      axis: 'y',
      role: 'body',
      decals: {
        top: grid(0.08, 0.07, 9, 3, 0.10, 0.08, 0.04, { fill: 'detail' }),
      },
    }),

    // 5. Hospital Asset #1: Patient Vital-Signs Monitor on Clinical Cart (screen-left foreground)
    // Rolling cart base + upright pole + tray + vital-signs monitor with crimson ECG trace
    box([5.40, FL, 3.05], [1.40, 0.14, 1.15], {
      id: 'vitals-cart-base',
      r: 0.07,
      axis: 'y',
      role: 'ink',
    }),
    box([5.52, FL + 0.14, 3.18], [1.16, 0.88, 0.88], {
      id: 'vitals-cart-body',
      r: 0.08,
      axis: 'y',
      role: 'body',
      decals: {
        front: [
          // Drawer lines
          { t: 'rect', x: 0.12, y: 0.12, w: 0.92, h: 0.28, r: 0.04, fill: 'face', stroke: 'soft' },
          { t: 'bar', x: 0.44, y: 0.24, w: 0.28, h: 0.04, fill: 'ink' },
          { t: 'rect', x: 0.12, y: 0.48, w: 0.92, h: 0.28, r: 0.04, fill: 'face', stroke: 'soft' },
          { t: 'bar', x: 0.44, y: 0.60, w: 0.28, h: 0.04, fill: 'ink' },
        ],
      },
    }),
    // Patient Monitor unit sitting on cart
    box([5.46, FL + 1.02, 3.22], [1.28, 1.06, 0.72], {
      id: 'vitals-monitor',
      r: 0.09,
      axis: 'z',
      role: 'body',
      decals: {
        front: [
          // Dark clinical ECG display screen (screen-left side = higher u)
          { t: 'rect', x: 0.34, y: 0.14, w: 0.82, h: 0.76, r: 0.05, fill: 'ink' },
          // Crimson ECG heartbeat waveform across screen
          {
            t: 'line',
            stroke: 'accent',
            width: 1.5,
            pts: [
              [1.10, 0.48], [0.96, 0.48], [0.90, 0.30], [0.83, 0.66], [0.76, 0.22],
              [0.69, 0.56], [0.63, 0.48], [0.40, 0.48],
            ],
          },
          // Secondary vital wave
          { t: 'bar', x: 0.42, y: 0.72, w: 0.64, h: 0.05, fill: 'face' },
          // Control dial + buttons on screen-right bezel (lower u)
          { t: 'circle', cx: 0.18, cy: 0.26, r: 0.06, fill: 'accent' },
          { t: 'circle', cx: 0.18, cy: 0.46, r: 0.05, fill: 'detail', stroke: true },
          { t: 'circle', cx: 0.18, cy: 0.64, r: 0.05, fill: 'detail', stroke: true },
          { t: 'circle', cx: 0.18, cy: 0.82, r: 0.05, fill: 'ink' },
        ],
      },
    }),
    // Monitor top carrying handle
    box([5.82, FL + 2.08, 3.50], [0.56, 0.12, 0.14], {
      id: 'vitals-handle',
      r: 0.04,
      axis: 'z',
      role: 'detail',
    }),

    // 6. Hospital Asset #2: Crimson Medical / Emergency Equipment Case (center foreground, focal accent)
    box([3.45, FL, 3.35], [1.36, 0.94, 0.68], {
      id: 'kit-body',
      r: 0.10,
      axis: 'z',
      role: 'accent',
      decals: {
        front: [
          // White hospital cross emblem plate
          { t: 'rect', x: 0.36, y: 0.18, w: 0.64, h: 0.56, r: 0.08, fill: 'face', stroke: true },
          { t: 'rect', x: 0.62, y: 0.28, w: 0.12, h: 0.36, r: 0.02, fill: 'accent' },
          { t: 'rect', x: 0.50, y: 0.40, w: 0.36, h: 0.12, r: 0.02, fill: 'accent' },
          // Side metal latches
          { t: 'rect', x: 0.12, y: 0.12, w: 0.10, h: 0.16, r: 0.02, fill: 'detail', stroke: true },
          { t: 'rect', x: 1.14, y: 0.12, w: 0.10, h: 0.16, r: 0.02, fill: 'detail', stroke: true },
        ],
      },
    }),
    box([3.79, FL + 0.94, 3.63], [0.10, 0.14, 0.12], { id: 'kit-hl', role: 'body' }),
    box([4.37, FL + 0.94, 3.63], [0.10, 0.14, 0.12], { id: 'kit-hr', role: 'body' }),
    box([3.79, FL + 1.08, 3.63], [0.68, 0.10, 0.12], { id: 'kit-htop', r: 0.04, axis: 'z', role: 'body' }),

    // 7. Hospital Asset #3: Stacked Tagged Hospital Supply / Equipment Boxes (screen-right foreground)
    box([0.85, FL, 3.15], [1.55, 0.92, 1.15], {
      id: 'crate-bottom',
      r: 0.06,
      axis: 'y',
      role: 'body',
      decals: {
        front: [
          // Property tag sticker with barcode on the carton
          { t: 'rect', x: 0.72, y: 0.20, w: 0.68, h: 0.48, r: 0.04, fill: 'face', stroke: true },
          { t: 'bar', x: 0.80, y: 0.28, w: 0.50, h: 0.06, fill: 'accent' },
          barcodeSegs(0.80, 0.40, 0.52, 0.20, 10),
        ],
      },
    }),
    box([1.02, FL + 0.92, 3.28], [1.20, 0.68, 0.88], {
      id: 'crate-top',
      r: 0.06,
      axis: 'y',
      role: 'face',
      decals: {
        top: [
          // Sealing tape strip
          { t: 'rect', x: 0.06, y: 0.36, w: 1.08, h: 0.16, r: 0.02, fill: 'detail' },
        ],
        front: [
          { t: 'rect', x: 0.50, y: 0.16, w: 0.56, h: 0.36, r: 0.04, fill: 'bg', stroke: true },
          barcodeSegs(0.56, 0.23, 0.44, 0.22, 9),
        ],
      },
    }),

    // 8. Handheld Barcode Scanner (animated group: 'scan' — gently hovers/scans over tagged equipment!)
    box([2.25, FL + 1.62, 3.45], [0.24, 0.58, 0.24], {
      id: 'scanner-grip',
      r: 0.06,
      axis: 'y',
      role: 'ink',
      group: 'scan',
    }),
    box([1.92, FL + 2.18, 3.42], [0.64, 0.28, 0.30], {
      id: 'scanner-head',
      r: 0.07,
      axis: 'z',
      role: 'body',
      group: 'scan',
      decals: {
        front: [
          { t: 'rect', x: 0.08, y: 0.07, w: 0.44, h: 0.12, r: 0.04, fill: 'accent' },
        ],
      },
    }),

    // 9. Floating Authentic BBH Property Tag Card (upper-right on screen, animated group: 'sign')
    // Combines the exact Bethel Baptist Hospital logo + BBH label + barcode strip!
    box([0.22, 3.00, 1.38], [2.10, 1.72, 0.12], {
      id: 'bbh-property-tag',
      r: 0.12,
      axis: 'z',
      role: 'face',
      group: 'sign',
      decals: {
        front: [
          // Tag punch hole at screen top-left
          { t: 'circle', cx: 1.90, cy: 0.20, r: 0.06, fill: 'bg', stroke: true },

          // Authentic BBH Logo: Red head dot
          { t: 'circle', cx: 1.05, cy: 0.27, r: 0.085, fill: 'accent' },

          // Red H with outstretched top arms spanning over both B's
          { t: 'rect', x: 0.62, y: 0.40, w: 0.34, h: 0.10, r: 0.015, fill: 'accent' },
          { t: 'rect', x: 1.14, y: 0.40, w: 0.34, h: 0.10, r: 0.015, fill: 'accent' },
          { t: 'rect', x: 0.85, y: 0.40, w: 0.11, h: 0.50, r: 0.015, fill: 'accent' },
          { t: 'rect', x: 1.14, y: 0.40, w: 0.11, h: 0.50, r: 0.015, fill: 'accent' },
          { t: 'rect', x: 0.94, y: 0.59, w: 0.22, h: 0.11, r: 0.01, fill: 'accent' },

          // Right B (screen-right = lower u)
          { t: 'rect', x: 0.53, y: 0.50, w: 0.31, h: 0.19, r: 0.08, fill: 'ink' },
          { t: 'rect', x: 0.50, y: 0.68, w: 0.34, h: 0.22, r: 0.09, fill: 'ink' },
          { t: 'rect', x: 0.71, y: 0.50, w: 0.13, h: 0.40, r: 0.01, fill: 'ink' },
          { t: 'rect', x: 0.61, y: 0.55, w: 0.12, h: 0.09, r: 0.035, fill: 'face' },
          { t: 'rect', x: 0.59, y: 0.74, w: 0.14, h: 0.10, r: 0.04, fill: 'face' },

          // Left mirrored B (screen-left = higher u)
          { t: 'rect', x: 1.26, y: 0.50, w: 0.31, h: 0.19, r: 0.08, fill: 'ink' },
          { t: 'rect', x: 1.26, y: 0.68, w: 0.34, h: 0.22, r: 0.09, fill: 'ink' },
          { t: 'rect', x: 1.26, y: 0.50, w: 0.13, h: 0.40, r: 0.01, fill: 'ink' },
          { t: 'rect', x: 1.37, y: 0.55, w: 0.12, h: 0.09, r: 0.035, fill: 'face' },
          { t: 'rect', x: 1.37, y: 0.74, w: 0.14, h: 0.10, r: 0.04, fill: 'face' },

          // Single engraved label + divider + Property Barcode Strip!
          { t: 'text', x: 1.05, y: 1.11, size: 0.15, text: 'BBH', anchor: 'middle', fill: 'ink' },
          { t: 'segs', stroke: 'soft', segs: [[0.24, 1.20, 1.86, 1.20]] },
          barcodeSegs(0.32, 1.29, 1.46, 0.28, 18),
        ],
      },
    }),

    // 10. Floating Asset Tag Pill Card (upper-left below checkmark, animated group: 'tag')
    box([5.25, 2.55, 1.42], [1.74, 0.90, 0.12], {
      id: 'asset-tag-pill',
      r: 0.10,
      axis: 'z',
      role: 'face',
      group: 'tag',
      decals: {
        front: [
          { t: 'bar', x: 0.94, y: 0.15, w: 0.64, h: 0.07, fill: 'soft' },
          { t: 'bar', x: 0.26, y: 0.32, w: 1.32, h: 0.10, fill: 'ink' },
          { t: 'rect', x: 0.74, y: 0.56, w: 0.84, h: 0.20, r: 0.10, fill: 'detail', stroke: 'soft' },
          { t: 'circle', cx: 1.46, cy: 0.66, r: 0.045, fill: 'accent' },
          { t: 'bar', x: 0.86, y: 0.63, w: 0.48, h: 0.06, fill: 'ink' },
        ],
      },
    }),

    // 11. Floating Verification Checkmark Medallion (upper-left, checkmark facing right ✓, animated group: 'badge')
    cyl([6.05, 4.35, 1.25], 0.68, 0.16, {
      id: 'verify-badge',
      axis: 'z',
      n: 32,
      role: 'body',
      group: 'badge',
      decals: {
        front: [
          { t: 'circle', cx: 0.68, cy: 0.68, r: 0.54, fill: 'face', stroke: 'soft' },
          {
            t: 'line',
            closed: true,
            fill: 'accent',
            pts: [
              [0.99, 0.70],
              [0.90, 0.61],
              [0.75, 0.76],
              [0.43, 0.43],
              [0.34, 0.52],
              [0.75, 0.94],
            ],
          },
        ],
      },
    }),
  ],
  motion: {
    duration: 3.4,
    label: 'BBH property tag, barcode scanner, asset status card, and verification checkmark gently animate',
    tracks: [
      { group: 'badge', t: [0, 0.24, 0], from: 0.0, to: 0.95, ease: 'inOut' },
      { group: 'sign', t: [0, 0.20, 0], from: 0.10, to: 0.90, ease: 'inOut' },
      { group: 'tag', t: [0, 0.18, 0], from: 0.18, to: 1.0, ease: 'inOut' },
      { group: 'scan', t: [0, 0.16, 0], from: 0.05, to: 0.82, ease: 'inOut' },
    ],
  },
});

/**
 * Render a self-contained 60fps smooth animated SVG using the kit's
 * depth-sorted chunks and exact isometric projected vertical displacement
 * (world +Y projects to screen -Y * 24px). Audits depth order at rest and
 * peak motion, and respects prefers-reduced-motion.
 */
export function buildAnimatedSvg(model, opts = {}) {
  const weight = opts.weight ?? 1.15;
  const id = opts.id ?? `iso-${model.id}`;
  const UNIT = 24; // kit/src/render.ts world-to-screen scale

  const renderOpts = {
    style: opts.style ?? 'two-tone',
    theme: opts.theme ?? 'light',
    facing: opts.facing ?? 'left', // projects front (+z) toward lower-right
    tokens: opts.tokens ?? {
      bg: '#f1f5f9',
      ink: '#0f172a',
      face: '#ffffff',
      plinth: '#e2e8f0',
      accent: '#b91c1c',
    },
    weight,
    colors: 'baked',
    id,
  };

  // Audit depth order at rest and at peak extent (phase = 0.5)
  const rest = render(model, { ...renderOpts, phase: undefined });
  const peak = render(model, { ...renderOpts, phase: 0.5 });
  if (rest.audit.cycles > 0 || peak.audit.cycles > 0) {
    throw new Error(`Depth cycle detected (rest=${rest.audit.cycles}, peak=${peak.audit.cycles})`);
  }

  // Union viewBox across rest and peak so floating elements never clip
  const minX = Math.min(rest.viewBox[0], peak.viewBox[0]);
  const minY = Math.min(rest.viewBox[1], peak.viewBox[1]);
  const maxX = Math.max(rest.viewBox[0] + rest.viewBox[2], peak.viewBox[0] + peak.viewBox[2]);
  const maxY = Math.max(rest.viewBox[1] + rest.viewBox[3], peak.viewBox[1] + peak.viewBox[3]);
  const vb = [minX, minY, maxX - minX, maxY - minY].map((v) => Math.round(v * 100) / 100).join(' ');

  // Build smooth 60fps CSS keyframes per motion track (pure vertical float in isometric projection)
  const tracks = model.motion?.tracks ?? [];
  const dur = model.motion?.duration ?? 3.4;
  const movingGroups = new Set(tracks.map((tr) => tr.group));

  const trackCss = tracks.map((tr) => {
    const dyPx = -((tr.t?.[1] ?? 0) * UNIT);
    const delaySec = -((tr.from ?? 0) * dur);
    return [
      `@keyframes ${id}-${tr.group}{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,${dyPx.toFixed(2)}px,0)}}`,
      `#${id} .iso-g-${tr.group}{animation:${id}-${tr.group} ${dur}s ease-in-out ${delaySec.toFixed(2)}s infinite;will-change:transform}`,
    ].join('\n');
  }).join('\n');

  const css = [
    `#${id} path,#${id} circle{vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}`,
    `#${id} .s{stroke-width:0.9px}#${id} .o{stroke-width:${weight}px}#${id} .d{stroke-width:${(weight * 0.75).toFixed(2)}px}`,
    trackCss,
    `@media (prefers-reduced-motion: reduce){#${id} .iso-m{animation:none!important;transform:none!important}}`,
  ].join('\n');

  // Emit single depth-sorted chunk list, wrapping moving groups for GPU-composited 60fps motion
  const body = rest.chunks.map((ch) => {
    if (ch.group && movingGroups.has(ch.group)) {
      return `  <g class="iso-m iso-g-${ch.group}">${ch.markup}</g>`;
    }
    return `  ${ch.markup}`;
  }).join('\n');

  const title = model.name.replace(/[<>&]/g, '');
  const desc = model.description.replace(/[<>&]/g, '');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" id="${id}" role="img" aria-labelledby="${id}-t ${id}-d">`,
    `  <title id="${id}-t">${title}</title>`,
    `  <desc id="${id}-d">${desc}</desc>`,
    `  <style>`,
    css,
    `  </style>`,
    body,
    '</svg>',
    '',
  ].join('\n');
}

const outPath = path.resolve(process.cwd(), 'public/images/bethel-login-illustration.svg');
const svg = buildAnimatedSvg(bethelAssetStation, { weight: 1.15 });
fs.writeFileSync(outPath, svg, 'utf8');
console.log(`Generated ${outPath} (${(svg.length / 1024).toFixed(1)} KB, 60fps CSS motion, 0 cycles)`);
