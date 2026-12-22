/**
 * The light ring from the first version of this site, drawn with plain WebGL (no library).
 * It opens once, then breathes slowly at a size that keeps the name in the dark middle.
 * Returns a cleanup function. If WebGL is missing, it does nothing and the still image behind
 * the canvas stays in view.
 */

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float t;

float band(float shift, vec2 uv) {
  float glow = 0.0;
  for (int i = 0; i < 5; i++) {
    float n = float(i);
    glow += 0.002 * n * n /
      abs(fract(t - 0.01 * shift + n * 0.01) * 5.0 - length(uv) + mod(uv.x + uv.y, 0.2));
  }
  return glow;
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - size) / min(size.x, size.y);
  gl_FragColor = vec4(band(0.0, uv), band(1.0, uv), band(2.0, uv), 1.0);
}`;

const REST = 0.225;

/** Seconds since start, turned into the ring's size. */
export function ringAt(seconds: number) {
  const opening = 1 - Math.pow(1 - Math.min(seconds / 2.6, 1), 3);
  const breath = seconds > 2.6 ? 0.03 * Math.sin((seconds - 2.6) * 0.45) : 0;
  return 0.05 + (REST - 0.05) * opening + breath;
}

export function startPrismField(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return () => {};

  const program = gl.createProgram();
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type);
    if (!s || !program) return;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(program, s);
  };
  shader(gl.VERTEX_SHADER, VERTEX);
  shader(gl.FRAGMENT_SHADER, FRAGMENT);
  if (!program) return () => {};
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, 'size');
  const time = gl.getUniformLocation(program, 't');

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  let elapsed = 0;
  let last = 0;
  let visible = true;

  const draw = () => {
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, still ? REST : ringAt(elapsed));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.classList.add('on');
  };
  const tick = (now: number) => {
    elapsed += Math.min((now - (last || now)) / 1000, 0.1);
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (still) draw();
    else if (visible) frame = requestAnimationFrame(tick);
  };

  const resizing = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  });
  const watching = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  const lost = () => {
    cancelAnimationFrame(frame);
    canvas.classList.remove('on');
  };

  resizing.observe(canvas);
  watching.observe(canvas);
  canvas.addEventListener('webglcontextlost', lost);
  return () => {
    cancelAnimationFrame(frame);
    resizing.disconnect();
    watching.disconnect();
    canvas.removeEventListener('webglcontextlost', lost);
  };
}
