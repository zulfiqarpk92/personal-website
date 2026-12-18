// Procedural terrain maths shared by the mesh, the camera path and the flags.

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  const u = smooth(xf);
  const v = smooth(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm(x: number, y: number, octaves = 5) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return sum;
}

export const Z_START = 90;
export const Z_END = -560;
export const SUMMIT = { x: 0, z: -720 };

/** x position of the valley floor at depth z */
export function valleyX(z: number) {
  return 34 * Math.sin(z * 0.0065) + 14 * Math.sin(z * 0.017 + 1.3);
}

/** terrain height at (x, z) */
export function heightAt(x: number, z: number) {
  const cx = valleyX(z);
  const d = Math.abs(x - cx);
  const rise = Math.max(0, -z + 120) * 0.16; // the valley climbs as we go deeper
  const walls = Math.pow(Math.min(1, Math.max(0, (d - 28) / 170)), 1.4) * 150;
  const n = fbm(x * 0.012 + 7.3, z * 0.012 - 2.1) * 70 + fbm(x * 0.05, z * 0.05, 3) * 9;
  const sx = x - (valleyX(SUMMIT.z) + SUMMIT.x);
  const sz = z - SUMMIT.z;
  const summit = 300 * Math.exp(-(sx * sx + sz * sz) / (2 * 115 * 115));
  return rise + walls + n * (0.35 + Math.min(1, d / 60) * 0.65) + summit - 20;
}

export const SNOW_LINE = 205;
