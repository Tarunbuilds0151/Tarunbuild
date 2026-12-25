/**
 * WebGL Ice-vs-Fire FBM noise trail reveal shader for the hero duo portrait.
 * Interactive WebGL rim-light and depth parallax shader for the hero portrait.
 */

const VERT = `
attribute vec2 p;
varying vec2 vUv;
void main() {
  vUv = p * .5 + .5;
  vUv.y = 1. - vUv.y;
  gl_Position = vec4(p, 0., 1.);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uBase, uFx, uDepth, uTrail;
uniform vec2 uMouse;
uniform float uTime, uScroll, uIntro, uSplit;
uniform vec4 uEyes;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3. - 2. * f);
  return mix(
    mix(hash(i), hash(i + vec2(1., 0.)), u.x),
    mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= .5;
  }
  return v;
}
float blob(vec2 uv, vec2 c, float r) {
  vec2 d = (uv - c) * vec2(1.1875, 1.);
  return smoothstep(r, 0., length(d));
}

void main() {
  vec2 uv = vUv;
  float depth = texture2D(uDepth, uv).r;
  vec2 par = (uMouse - .5) * depth * vec2(-.018, -.012);
  vec2 suv = uv + par;

  vec4 base = texture2D(uBase, suv);
  vec4 fx   = texture2D(uFx, suv);

  float trail = texture2D(uTrail, uv).r;
  float n = fbm(uv * vec2(7., 6.) + vec2(0., -uTime * .25));
  float n2 = fbm(uv * 18. + uTime * .4);

  float eyes = blob(uv, vec2(.327, .287), .065) * uEyes.x + blob(uv, vec2(.678, .292), .07) * uEyes.y;
  float field = trail + eyes + uScroll * 1.25 * (.55 + n * .9);
  float t = field + (n - .5) * .55 + (n2 - .5) * .12;
  float reveal = smoothstep(.42, .62, t);
  float edge = smoothstep(.30, .48, t) * (1. - smoothstep(.48, .66, t));

  vec4 col = mix(base, fx, reveal);

  float side = smoothstep(uSplit - .04, uSplit + .04, uv.x);
  vec3 ice  = mix(vec3(.12, .62, 1.), vec3(.75, .95, 1.), n2);
  vec3 fire = mix(vec3(1., .28, .04), vec3(1., .78, .2), n2);
  vec3 glow = mix(ice, fire, side);
  float a = max(base.a, fx.a);
  col.rgb += glow * edge * 1.6 * a;

  col *= uIntro;
  gl_FragColor = col;
}`;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = reject;
  });
}

export async function initHeroGl({ canvas, stage, srcs, reduced, onHeat }) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;

  const [baseImg, fxImg, depthImg] = await Promise.all([
    loadImage(srcs.base),
    loadImage(srcs.fx),
    loadImage(srcs.depth),
  ]);

  const compile = (type, source) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s) || 'shader');
    return s;
  };

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const makeTex = (source, unit, name) => {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.uniform1i(gl.getUniformLocation(prog, name), unit);
    return tex;
  };

  makeTex(baseImg, 0, 'uBase');
  makeTex(fxImg, 1, 'uFx');
  makeTex(depthImg, 2, 'uDepth');

  const trailCanvas = document.createElement('canvas');
  trailCanvas.width = 256;
  trailCanvas.height = 216;
  const ctx = trailCanvas.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 256, 216);
  const trailTex = makeTex(trailCanvas, 3, 'uTrail');

  const u = (name) => gl.getUniformLocation(prog, name);
  const uMouse = u('uMouse');
  const uTime = u('uTime');
  const uScroll = u('uScroll');
  const uIntro = u('uIntro');
  const uSplit = u('uSplit');
  const uEyes = u('uEyes');
  const split = 0.49;
  gl.uniform1f(uSplit, split);

  const state = {
    mx: 0.5, my: 0.4, tx: 0.5, ty: 0.4,
    inside: false, scroll: 0, intro: 0, lastMove: 0, visible: true,
  };

  const resize = () => {
    const r = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  new ResizeObserver(resize).observe(stage);

  const stamp = (x, y, rad, alpha) => {
    const cx = x * trailCanvas.width;
    const cy = y * trailCanvas.height;
    const rr = rad * trailCanvas.width;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.fill();
  };

  const onMove = (clientX, clientY, maxY = 0.85) => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const nx = (clientX - r.left) / r.width;
    const ny = (clientY - r.top) / r.height;
    state.inside = nx > 0 && nx < 1 && ny > 0 && ny < maxY;
    state.tx = Math.min(Math.max(nx, 0), 1);
    state.ty = Math.min(Math.max(ny, 0), 1);
    if (state.inside) state.lastMove = performance.now();
    const heat = Math.max(-1, Math.min(1, (nx - split) * 3));
    onHeat?.(state.inside ? heat : 0);
  };

  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY, 0.85), { passive: true });
  window.addEventListener('touchstart', (e) => e.touches[0] && onMove(e.touches[0].clientX, e.touches[0].clientY, 0.9), { passive: true });
  window.addEventListener('touchmove', (e) => e.touches[0] && onMove(e.touches[0].clientX, e.touches[0].clientY, 0.9), { passive: true });
  window.addEventListener('touchend', () => { state.inside = false; }, { passive: true });

  new IntersectionObserver(([entry]) => { state.visible = entry.isIntersecting; }, { threshold: 0 }).observe(stage);

  const start = performance.now();
  let last = start;
  let idle = false;

  const frame = (now) => {
    requestAnimationFrame(frame);
    if (!state.visible) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const elapsed = (now - start) / 1000;

    if (state.inside || state.intro < 1 || now - state.lastMove < 4000 || Math.abs(state.tx - state.mx) + Math.abs(state.ty - state.my) > 0.002) {
      idle = false;
    } else if (idle) {
      return;
    } else {
      idle = true;
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(0,0,0,0.035)';
    ctx.fillRect(0, 0, trailCanvas.width, trailCanvas.height);
    ctx.globalCompositeOperation = 'lighter';

    const pmx = state.mx;
    const pmy = state.my;
    state.mx += (state.tx - state.mx) * Math.min(1, dt * 7);
    state.my += (state.ty - state.my) * Math.min(1, dt * 7);

    if (state.inside && !reduced) {
      const dist = Math.hypot(state.mx - pmx, state.my - pmy);
      const steps = Math.max(1, Math.ceil(dist / 0.01));
      for (let i = 1; i <= steps; i++) {
        const k = i / steps;
        stamp(pmx + (state.mx - pmx) * k, pmy + (state.my - pmy) * k, 0.15 + Math.min(dist * 2.5, 0.08), 0.3 / steps + 0.04);
      }
    }

    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, trailTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trailCanvas);
    gl.uniform2f(uMouse, state.mx, state.my);
    gl.uniform1f(uTime, elapsed);
    gl.uniform1f(uScroll, state.scroll);
    gl.uniform1f(uIntro, state.intro);
    gl.uniform4f(uEyes, 0, 0, 0, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  requestAnimationFrame(frame);

  return { state };
}
