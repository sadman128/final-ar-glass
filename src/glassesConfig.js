/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║           GLASSES FIT CONFIGURATION                      ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * Each entry controls how a glasses model is placed on the face.
 * MindAR anchor 168 = nose-bridge / between-eyes landmark.
 *
 * ── Position (metres in 3-D space) ───────────────────────────
 *  x   →  left / right  (negative = left,  positive = right)
 *  y   →  up   / down   (positive = up,    negative = down)
 *  z   →  forward/back  (negative = toward viewer / forward)
 *
 * ── Scale ────────────────────────────────────────────────────
 *  scale → multiplier on top of the auto-fitted base scale.
 *          1.0 = default auto fit. 1.2 = 20% bigger, 0.8 = smaller.
 *
 * ── Rotation (radians) ───────────────────────────────────────
 *  rx  →  tilt up/down  (pitch)  — positive tilts nose-end down
 *  ry  →  turn left/right (yaw)  — positive turns to the right
 *  rz  →  roll / tilt sideways   — positive rolls clockwise
 *
 * ── Tips ─────────────────────────────────────────────────────
 *  • Start with x=0, y=0, z=0 and nudge one axis at a time.
 *  • To convert degrees → radians: multiply by Math.PI/180.
 *    e.g. 5° = 5 * Math.PI/180  ≈  0.087
 *  • Typical y range:  -0.05 … +0.10
 *  • Typical z range:  -0.15 … -0.05  (negative = forward)
 *  • rx is often useful to tilt frames to sit flush on the nose.
 */

// ── Shared defaults (applied when a per-model key is missing) ─
export const DEFAULT_FIT = {
  scale:  1.0,
  x:      0,
  y:      0.04,   // slightly above anchor → eye level
  z:     -0.10,   // slightly forward → sits on face
  rx:     0,      // no tilt by default
  ry:     0,
  rz:     0,
};

// ── Per-model overrides ───────────────────────────────────────
// Only specify values that differ from DEFAULT_FIT above.
export const GLASSES_STYLES = [
  {
    id:       "glasses",
    name:     "Classic",
    modelUrl: "/glasses/glasses.glb",
    fit: {
      scale:  0.9,
      y:      -0.05,
      z:     -0.10,
      rx:     0.1,
    },
  },
  {
    id:       "glasses2",
    name:     "3D Glass",
    modelUrl: "/glasses/3d_glasses.glb",
    fit: {
      scale:  1.0,
      x:      -2.96,
      y:      -2.55,
      z:      5.85,
      rx:     0,
    },
  },
  {
    id:       "glasses3",
    name:     "Retro",
    modelUrl: "/glasses/glasses3.glb",
    fit: {
      scale:  0.9,
      y:      -0.4,
      z:     -0.10,
      rx:     0,
      ry:     -1.6,
      rz:     -0.04

    },
  },
  {
    id:       "glasses4",
    name:     "Circle",
    modelUrl: "/glasses/glasses4.glb",
    fit: {
      scale:  0.9,
      y:      -0.2,
      z:     -0.10,
      rx:     0.1,
    },
  },
  {
    id:       "oakley",
    name:     "Oakley",
    modelUrl: "/glasses/oakley_glasses.glb",
    fit: {
      scale:  1.0,
      y:      -0.04,
      z:      -0.5,
      rx:     0.4,
      rz:     0.26
    },
  },
  {
    id:       "deal-with-it",
    name:     "Deal",
    modelUrl: "/glasses/deal_with_it_glasses_original.glb",
    fit: {
      scale:  0.8,
      x: 0.03,
      y:      -0.17,
      z:     -0.4,
      rx:     0,
      ry: 1.6,
      rz: 0.1

    },
  },
  {
    id:       "heart-shaped",
    name:     "Heart",
    modelUrl: "/glasses/heart-shaped_glasses.glb",
    fit: {
      scale:  1.0,
      x: -0.31,
      y:      0.15,
      z:     -0.10,
      rx:     0.3,
    },
  },
];
