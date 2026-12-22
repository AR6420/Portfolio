/**
 * The hero drawing: a clock signal, and a series of attempts at reproducing it.
 * Early attempts are far off; the error decays until the last one sits on the signal.
 * The output is deterministic, so the server and the browser draw the same thing.
 */

export const ATTEMPTS = 18;
export const VIEW = { width: 1200, height: 400 };

const STEP = 6;
const PERIOD = 300;
const MID = VIEW.height / 2;
const SWING = 92;

// Prism palette: rose, magenta, violet, blue, cyan.
const PRISM: [number, number, number][] = [
  [255, 32, 128],
  [200, 40, 224],
  [128, 72, 255],
  [64, 104, 255],
  [0, 226, 255],
];

function signal(x: number, sharpness: number) {
  return Math.tanh(sharpness * Math.sin((2 * Math.PI * x) / PERIOD + 0.6));
}

function error(x: number, n: number) {
  const a = Math.sin(x * 0.011 + n * 1.7);
  const b = Math.sin(x * 0.023 + n * 2.9 + 1.1);
  const c = Math.sin(x * 0.047 + n * 4.3 + 2.3);
  return a * 0.55 + b * 0.3 + c * 0.15;
}

export function attemptPath(n: number) {
  const progress = n / (ATTEMPTS - 1);
  const last = n === ATTEMPTS - 1;
  const amplitude = last ? 0 : 150 * Math.exp(-3.6 * progress);
  const sharpness = 0.5 + 5.5 * progress;

  const at = (x: number) =>
    Math.round(MID - SWING * signal(x, sharpness) + amplitude * error(x, n));

  let previous = at(0);
  let path = `M0 ${previous}l`;
  for (let x = STEP; x <= VIEW.width; x += STEP) {
    const next = at(x);
    path += `${x === STEP ? '' : ' '}${STEP} ${next - previous}`;
    previous = next;
  }
  return path;
}

export function attemptColor(n: number) {
  if (n === ATTEMPTS - 1) return '#ffffff';
  const position = (n / (ATTEMPTS - 2)) * (PRISM.length - 1);
  const index = Math.min(Math.floor(position), PRISM.length - 2);
  const mix = position - index;
  const [r, g, b] = PRISM[index].map((from, i) =>
    Math.round(from + (PRISM[index + 1][i] - from) * mix),
  );
  return `rgb(${r} ${g} ${b})`;
}

export const ATTEMPT_LINES = Array.from({ length: ATTEMPTS }, (_, n) => ({
  path: attemptPath(n),
  color: attemptColor(n),
}));
