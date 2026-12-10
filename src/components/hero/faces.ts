import {withBase} from '@/lib/base';

/* Karthik's portrait: 14 expressions cut out from one registered set (1024×1024, transparent WebP).
   The originals are kept in d:/claude code/my-faces. If you regenerate any image, keep the exact
   framing, or re-measure `rig` below. */

/**
 * Every expression is registered to the same 2:3 bust framing, padded to a
 * square, so they swap in place. A file that fails to load falls back to the base face
 * (a missing grab face falls back to g_grimace).
 */
export const faces = {
  base: {src: withBase('/faces/base.webp'), mood: 'chill'},
  l_left: {src: withBase('/faces/l_left.webp'), mood: 'watching you'},
  l_right: {src: withBase('/faces/l_right.webp'), mood: 'watching you'},
  x_cross: {src: withBase('/faces/x_cross.webp'), mood: 'suspicious'},
  x_tongue: {src: withBase('/faces/x_tongue.webp'), mood: 'goofy'},
  x_shock: {src: withBase('/faces/x_shock.webp'), mood: 'startled'},
  x_laugh: {src: withBase('/faces/x_laugh.webp'), mood: 'cackling'},
  x_skeptic: {src: withBase('/faces/x_skeptic.webp'), mood: 'unconvinced'},
  x_whistle: {src: withBase('/faces/x_whistle.webp'), mood: 'innocent'},
  x_smug: {src: withBase('/faces/x_smug.webp'), mood: 'smug'},
  x_dizzy: {src: withBase('/faces/x_dizzy.webp'), mood: 'seeing stars'},
  g_grimace: {src: withBase('/faces/g_grimace.webp'), mood: 'being squeezed'},
  g_ouch: {src: withBase('/faces/g_ouch.webp'), mood: 'OW'},
  g_squish: {src: withBase('/faces/g_squish.webp'), mood: 'pinched'},
} as const;

export type FaceKey = keyof typeof faces;

/** Faces dealt at random when a stretch is let go. */
export const releaseFaces: FaceKey[] = ['x_tongue', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_cross'];

/**
 * Landmarks in image UV (0–1, v from the top) measured on Karthik's base face
 * (square, nose at the centre, shoulders running off the bottom edge). The disc
 * is drawn in the same space; below its centre the bust is clipped by its arc.
 */
export const rig = {
  disc: {x: 0.5, y: 0.58, r: 0.41},
  nose: {x: 0.5, y: 0.495, r: 0.04},
  cheeks: [
    {x: 0.4, y: 0.53},
    {x: 0.6, y: 0.53},
  ],
  face: {x: 0.5, y: 0.52, rx: 0.165, ry: 0.21},
  hairLine: 0.3,
  /** |u − 0.5| beyond which a grab above the jaw is the ears / side hair. */
  sides: 0.165,
};
