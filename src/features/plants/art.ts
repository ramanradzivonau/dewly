// Pictures on the pot, soil and spot tiles, traced from the add-plant screens on the design
// canvas (see docs/design.md). Each is a few filled paths on an 80×60 box over a tinted tile.

import type { Art } from '@/components/ui/ChoiceGroup'

import type { Drainage, Near, PotType, Soil } from './options'

const c = (token: string) => `var(--color-${token})`

/** "M… a r r 0 1 0 …" circles, one path for a scatter of grains. */
const dots = (points: [number, number][], r: number) =>
  points
    .map(([x, y]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0`)
    .join('')

/** A tapered pot centered on x, `w` wide, from `top` down to the floor at y=54. */
const pot = (x: number, w: number, top: number) =>
  `M${x - w / 2} ${top}h${w}l-${w * 0.1} ${54 - top}h-${w * 0.8}z`

const LEAF =
  'M40 21c-3-8-11-12-17-10 2 7 9 10 17 10zM40 21c3-9 11-13 18-11-2 8-10 11-18 11zM39 21V9h2v12z'
const RIM = 'M18 20h44v7H18z'
const BODY = 'M21 27h38l-4 27H25z'
const QUESTION =
  'M36 34c0-3 2-5 4.5-5s4.5 2 4.5 4.5c0 3-4 3.5-4 6.5h-1.5c0-4 4-4.5 4-6.5 0-1.7-1.3-3-3-3s-3 1.3-3 3.5zM39.5 43h2.5v2.5h-2.5z'
const SOIL = 'M8 32c0-12 14-20 32-20s32 8 32 20-14 20-32 20S8 44 8 32z'
const PLANT_IN_POT =
  'M40 38c-3-9-12-12-18-9 3 7 10 9 18 9zM40 38c3-10 12-13 18-10-3 8-10 10-18 10zM39 38V22h2v16z'

export const potArt: Record<PotType, Art> = {
  plastic: {
    tile: c('water-soft'),
    shapes: [
      { d: LEAF, fill: c('art-leaf') },
      { d: BODY, fill: c('art-plastic') },
      { d: RIM, fill: c('art-plastic-rim') },
      { d: 'M27 31h4l-2 19h-3z', fill: c('art-plastic-shine') },
    ],
  },
  ceramic: {
    tile: c('art-tile-ceramic'),
    shapes: [
      { d: LEAF, fill: c('art-leaf') },
      { d: BODY, fill: c('art-ceramic') },
      { d: RIM, fill: c('art-ceramic-rim') },
      { d: 'M23 37h34l-.6 4H23.6z', fill: c('water') },
    ],
  },
  terracotta: {
    tile: c('art-tile-terracotta'),
    shapes: [
      { d: LEAF, fill: c('art-leaf') },
      { d: BODY, fill: c('terracotta') },
      { d: RIM, fill: c('art-terracotta-rim') },
    ],
  },
  other: {
    tile: c('art-tile-wicker'),
    shapes: [
      { d: LEAF, fill: c('art-leaf') },
      { d: BODY, fill: c('art-wicker') },
      { d: RIM, fill: c('art-wicker-rim') },
      { d: 'M22.5 34h35l-.3 2.5H22.8zM23.5 42h33l-.3 2.5H23.8z', fill: c('art-wicker-rim') },
    ],
  },
}

export const drainageArt: Record<Drainage, Art> = {
  yes: {
    tile: c('water-soft'),
    shapes: [
      { d: BODY, fill: c('terracotta') },
      { d: RIM, fill: c('art-terracotta-rim') },
      { d: 'M31 54h4v2h-4zM45 54h4v2h-4z', fill: c('art-saucer') },
      {
        d: 'M33 57c-1.5 2 0 3.5 0 3.5s1.5-1.5 0-3.5zM47 57c-1.5 2 0 3.5 0 3.5s1.5-1.5 0-3.5z',
        fill: c('art-plastic'),
      },
    ],
  },
  no: {
    tile: c('art-tile-ceramic'),
    shapes: [
      { d: BODY, fill: c('terracotta') },
      { d: RIM, fill: c('art-terracotta-rim') },
      { d: 'M24.3 47h31.4l-1 7H25.3z', fill: c('art-puddle') },
    ],
  },
  unknown: {
    tile: c('bg'),
    shapes: [
      { d: BODY, fill: c('border-strong') },
      { d: RIM, fill: c('art-unsure-rim') },
      { d: QUESTION, fill: c('ink-subtle') },
    ],
  },
}

export const soilArt: Record<Soil | 'custom', Art> = {
  universal: {
    tile: c('art-tile-soil'),
    shapes: [
      { d: SOIL, fill: c('art-soil') },
      {
        d: dots(
          [
            [22, 28],
            [34, 22],
            [50, 30],
            [60, 26],
            [28, 40],
            [44, 42],
            [56, 38],
          ],
          2,
        ),
        fill: c('art-soil-dark'),
      },
    ],
  },
  aroid_mix: {
    tile: c('art-tile-soil'),
    shapes: [
      { d: SOIL, fill: c('art-aroid') },
      {
        d: 'M18 26l7-3 2 5-7 2zM44 20l8 1-1 5-8-1zM30 38l6-4 3 4-6 4zM54 36l7 1-1 5-7-1z',
        fill: c('art-bark'),
      },
      {
        d: dots(
          [
            [26, 34],
            [38, 26],
            [48, 38],
            [62, 30],
            [22, 42],
            [40, 44],
          ],
          2.2,
        ),
        fill: c('art-ceramic'),
      },
    ],
  },
  cactus_mix: {
    tile: c('art-tile-sand'),
    shapes: [
      { d: SOIL, fill: c('art-cactus') },
      {
        d: dots(
          [
            [20, 30],
            [28, 24],
            [36, 34],
            [44, 26],
            [52, 36],
            [60, 28],
            [30, 42],
            [48, 44],
            [64, 38],
          ],
          1.4,
        ),
        fill: c('art-sand'),
      },
      {
        d: dots(
          [
            [34, 30],
            [56, 32],
            [42, 40],
          ],
          3,
        ),
        fill: c('art-pebble'),
      },
    ],
  },
  peat: {
    tile: c('art-tile-peat'),
    shapes: [
      { d: SOIL, fill: c('art-peat') },
      {
        d: 'M18 30l14-3 .4 1.5-14 3zM36 22l16 2-.2 1.6-16-2zM44 38l16-3 .3 1.5-16 3zM24 40l12 1-.1 1.5-12-1z',
        fill: c('art-peat-fiber'),
      },
    ],
  },
  unknown: {
    tile: c('bg'),
    shapes: [
      { d: SOIL, fill: c('border') },
      {
        d: 'M36 28c0-3 2-5 4.5-5s4.5 2 4.5 4.5c0 3-4 3.5-4 6.5h-1.5c0-4 4-4.5 4-6.5 0-1.7-1.3-3-3-3s-3 1.3-3 3.5zM39.5 37h2.5v2.5h-2.5z',
        fill: c('ink-subtle'),
      },
    ],
  },
  // Not on the canvas: the user's own mix, drawn as soil with an ellipsis.
  custom: {
    tile: c('art-tile-soil'),
    shapes: [
      { d: SOIL, fill: c('art-bark') },
      {
        d: dots(
          [
            [30, 32],
            [40, 32],
            [50, 32],
          ],
          3,
        ),
        fill: c('art-ceramic'),
      },
    ],
  },
}

/** Keyed by the age span values in options.ts. */
export const ageArt: Record<string, Art> = {
  lt6m: {
    tile: c('art-tile-sprout'),
    shapes: [
      {
        d: 'M40 46c-1-5-6-7-9-6 1 4 5 6 9 6zM40 46c1-5 6-7 9-6-1 4-5 6-9 6zM39.3 46v-6h1.4v6z',
        fill: c('art-leaf'),
      },
      { d: pot(40, 20, 46), fill: c('terracotta') },
    ],
  },
  '6_12m': {
    tile: c('art-tile-sprout'),
    shapes: [
      {
        d: 'M40 42c-3-9-12-12-18-9 3 7 10 9 18 9zM40 42c3-10 12-13 18-10-3 8-10 10-18 10zM40 34c-1-8 3-14 8-16 1 7-3 13-8 16zM39 42V24h2v18z',
        fill: c('art-leaf'),
      },
      { d: pot(40, 26, 42), fill: c('terracotta') },
    ],
  },
  '1_3y': {
    tile: c('art-tile-sprout'),
    shapes: [
      {
        d: 'M40 40c-5-10-16-12-22-8 4 8 13 9 22 8zM40 40c5-11 16-13 22-9-4 8-13 10-22 9zM40 30c-4-10-1-19 4-22 3 8 1 17-4 22zM40 30c3-9 11-13 17-12-2 7-10 11-17 12zM39 40V10h2v30z',
        fill: c('art-leaf'),
      },
      { d: pot(40, 30, 40), fill: c('terracotta') },
    ],
  },
  gt3y: {
    tile: c('art-tile-sprout'),
    shapes: [
      {
        d: 'M40 40c-7-11-20-12-27-6 5 8 16 9 27 6zM40 40c7-12 20-13 27-7-5 9-16 10-27 7zM40 28c-6-10-6-20-1-25 4 9 5 18 1 25zM40 30c-5-6-14-8-19-5 4 6 11 7 19 5zM40 30c5-7 14-9 19-6-4 6-11 8-19 6zM39 40V4h2v36z',
        fill: c('art-leaf-deep'),
      },
      { d: pot(40, 34, 40), fill: c('terracotta') },
    ],
  },
}

const smallPlant = (x: number) =>
  `${pot(x, 22, 40)}M${x} 40c-2-7-8-9-12-7 2 5 7 7 12 7zM${x} 40c2-7 8-9 12-7-2 5-7 7-12 7zM${x - 0.7} 40V28h1.4v12z`

export const nearArt: Record<Near, Art> = {
  none: {
    tile: c('bg'),
    shapes: [
      { d: PLANT_IN_POT, fill: c('art-leaf') },
      { d: pot(40, 26, 38), fill: c('terracotta') },
    ],
  },
  radiator: {
    tile: c('art-tile-heat'),
    shapes: [
      {
        d: 'M10 26h4v28h-4zM16 26h4v28h-4zM22 26h4v28h-4zM28 26h4v28h-4zM8 50h26v3H8z',
        fill: c('art-radiator'),
      },
      {
        d: 'M13 11h2l1 3-2 2 1 3h-2l-1-3 2-2zM20 11h2l1 3-2 2 1 3h-2l-1-3 2-2zM27 11h2l1 3-2 2 1 3h-2l-1-3 2-2z',
        fill: c('art-heat'),
      },
      { d: smallPlant(56), fill: c('art-wood') },
    ],
  },
  ac: {
    tile: c('water-soft'),
    shapes: [
      { d: 'M8 8h36v14H8z', fill: c('art-ac') },
      { d: 'M12 18h28v2H12z', fill: c('art-ac-vent') },
      {
        d: `M13 25h2l-2 7h-2zM21 25h2l-1 8h-2zM29 25h2v8h-2zM37 25h2l2 7h-2z${smallPlant(60)}`,
        fill: c('art-air'),
      },
    ],
  },
}
