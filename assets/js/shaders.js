// language: JavaScript, file: assets/js/shaders.js, target: navegador con WebGL2
// Cielo procedural del hero, dibujado en GPU: un triangulo de pantalla completa y
// un fragment shader. Sin texturas, sin dependencias, un draw call.
//
// *El canvas se renderiza por debajo de la densidad real de pantalla (factor 0.62)
//  y se escala con image-rendering: pixelated: el costo de fragmentos baja ~60%
//  y el resultado queda con la rejilla de pixel del juego.*
(() => {
  "use strict";

  const canvas = document.getElementById("skyShader");
  if (!canvas) return;

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  if (!gl) return;

  const VERT = `#version 300 es
  precision highp float;
  out vec2 vUv;
  void main() {
    // triangulo que cubre la pantalla sin buffers de vertices
    vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
    vUv = p * 0.5 + 0.5;
    gl_Position = vec4(p, 0.0, 1.0);
  }`;

  const FRAG = `#version 300 es
  precision highp float;

  in  vec2 vUv;
  out vec4 fragColor;

  uniform vec2  uRes;
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uTheme;
  uniform float uScroll;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // ---------------------------------------------------------------- nubes
  // Una capa es una grilla de celdas cuadradas. El ruido se evalua en el centro
  // de cada celda, asi que la celda entera es plana y el contorno queda
  // escalonado. La frecuencia horizontal es 3x mas baja que la vertical: las
  // masas salen anchas y bajas, como plataformas del juego.
  // devuelve (cuerpo, tapa iluminada): la tapa solo existe donde la celda de
  // arriba esta vacia, y es lo que da volumen al bloque.
  // (cuerpo, tapa iluminada, interior). El interior es la celda que tiene nube
  // justo encima: se pinta mas oscura y eso le da volumen de bloque a la masa.
  vec3 cloudField(vec2 p, float cells, float speed, float seed, float thr) {
    vec2 g = floor(p * cells) / cells;
    vec2 fq = vec2(cells / 3.0, cells / 1.7);
    float n  = vnoise(g * fq + vec2(uTime * speed, seed));
    float up = vnoise((g - vec2(0.0, 1.0 / cells)) * fq + vec2(uTime * speed, seed));
    float body = step(thr, n);
    return vec3(body,
                body * (1.0 - step(thr, up)),
                body * smoothstep(thr, thr + 0.22, up));
  }

  // sombra proyectada: la luz viene de arriba a la derecha, asi que una celda
  // esta en sombra si hay nube en diagonal hacia arriba-derecha.
  float cloudShadow(vec2 p, float cells, float speed, float seed, float thr) {
    vec2 g = floor(p * cells) / cells;
    vec2 fq = vec2(cells / 3.0, cells / 1.7);
    vec2 off = vec2(0.55, 1.15) / cells;
    return step(thr, vnoise((g + off) * fq + vec2(uTime * speed, seed)));
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(1.0, uRes.y);
    vec2 p = vec2(uv.x * aspect, uv.y);
    float t = uv.y;                       // 0 = abajo, 1 = arriba

    // el cielo se disuelve en el fondo de la pagina antes de tocar el borde
    float skyMask = smoothstep(0.02, 0.30, t);

    // --------------------------------------------------------------- paleta
    vec3 topN = vec3(0.032, 0.058, 0.108);
    vec3 midN = vec3(0.082, 0.124, 0.184);
    vec3 botN = vec3(0.010, 0.017, 0.030);

    vec3 topD = vec3(0.655, 0.775, 0.860);
    vec3 midD = vec3(0.868, 0.884, 0.868);
    vec3 botD = vec3(0.968, 0.938, 0.868);

    vec3 top = mix(topN, topD, uTheme);
    vec3 mid = mix(midN, midD, uTheme);
    vec3 bot = mix(botN, botD, uTheme);

    vec3 col = mix(bot, mid, smoothstep(0.04, 0.58, t));
    col = mix(col, top, smoothstep(0.52, 1.0, t));

    // resplandor de horizonte
    float hz = exp(-pow((t - 0.34) * 4.6, 2.0));
    col += mix(vec3(0.070, 0.120, 0.195), vec3(0.340, 0.310, 0.220), uTheme) * hz;

    // crepusculo: una banda violeta muy baja, lo que separa un cielo plano de uno
    // con hora del dia
    float dusk = exp(-pow((t - 0.17) * 5.6, 2.0));
    col += vec3(0.150, 0.055, 0.180) * dusk * (1.0 - uTheme) * 0.55;

    // ------------------------------------------------------- sol / luna bloque
    vec2 orb = vec2(0.752 + uMouse.x * 0.010, 0.845 + uMouse.y * 0.008 - uScroll * 0.02);
    vec2 d = vec2((uv.x - orb.x) * aspect, uv.y - orb.y);
    float r = length(d);

    float box  = max(abs(d.x), abs(d.y));
    float disc = step(box, 0.027);                             // cuadrado, no circulo
    float core = step(box, 0.014);
    float rim  = step(box, 0.036) - disc;
    float halo = exp(-r * 7.0) * 0.60 + exp(-r * 1.9) * 0.20;
    float glow = exp(-r * 2.6) * 0.42 + exp(-r * 1.15) * 0.20;   // resplandor diurno

    vec3 moonCol = vec3(0.840, 0.910, 1.000);
    vec3 sunCol  = vec3(1.000, 0.945, 0.760);
    vec3 orbCol  = mix(moonCol, sunCol, uTheme);

    // el borde mantiene el tinte del astro y el nucleo va a blanco: asi el sol
    // no se lava contra el cielo claro ni la luna contra el oscuro
    vec3 face = mix(orbCol * mix(1.05, 0.92, uTheme), vec3(1.0), core);
    col += orbCol * halo * (0.60 + 0.70 * uTheme);
    col += mix(vec3(0.0), vec3(1.0, 0.90, 0.72), uTheme) * glow * 1.35;
    col = mix(col, face, disc * mix(0.94, 0.62, uTheme));
    col += orbCol * rim * 0.12;

    // ----------------------------------------------------------- estrellas
    float nightK = 1.0 - smoothstep(0.35, 0.70, uTheme);
    if (nightK > 0.01) {
      float smask = smoothstep(0.26, 0.66, t) * (1.0 - smoothstep(0.84, 0.97, t));

      // polvo fino
      vec2 sp = floor(p * 240.0);
      float s = hash21(sp);
      float tw = 0.55 + 0.45 * sin(uTime * 1.3 + s * 62.0);
      col += vec3(0.880, 0.940, 1.000) * step(0.9980, s) * tw * smask * nightK * 0.85;

      // estrellas grandes: bloques de 2x2 un poco mas calidos
      vec2 bp = floor(p * 118.0);
      float b = hash21(bp + 17.3);
      float btw = 0.70 + 0.30 * sin(uTime * 0.9 + b * 41.0);
      col += vec3(1.000, 0.965, 0.900) * step(0.99925, b) * btw * smask * nightK * 1.25;
    }

    // ---------------------------------------------------------------- nubes
    float band = smoothstep(0.66, 0.80, t) * (1.0 - smoothstep(0.945, 1.0, t));

    // claros de cielo abierto: cortan la capa en bancos, no en una muralla
    float gaps = mix(0.45, 1.0, smoothstep(0.22, 0.72, vnoise(p * vec2(2.1, 1.3) + vec2(uTime * 0.008, 3.7))));

    vec2 cp = p + vec2(0.0, uScroll * 0.06);

    vec3 f1 = cloudField(cp, 21.0, 0.0130, 4.10, 0.575);      // cerca: bloques grandes
    vec3 f2 = cloudField(cp, 33.0, 0.0075, 11.70, 0.555);     // medio
    vec3 f3 = cloudField(cp, 53.0, 0.0042, 27.30, 0.535);     // lejos: bloques chicos

    float aFar  = f3.x * 0.18 * band * gaps * mix(0.85, 0.55, uTheme);
    float aMid  = f2.x * 0.26 * band * gaps * mix(1.00, 0.85, uTheme);
    float aNear = f1.x * 0.42 * band * gaps * mix(1.00, 0.82, uTheme);

    vec3 bodyCol = mix(vec3(0.190, 0.245, 0.330), vec3(0.965, 0.975, 0.985), uTheme);
    vec3 litCol  = mix(vec3(0.660, 0.760, 0.900), vec3(1.000, 1.000, 1.000), uTheme);

    // variacion por bloque: sin esto la masa queda como un rectangulo plano
    float cellVar = 0.90 + 0.20 * hash21(floor(cp * 21.0));

    vec3 c = mix(bodyCol, litCol, f3.y * 0.55);
    c = mix(c, bodyCol * 0.80, f3.z * 0.45);
    col = mix(col, c * cellVar, clamp(aFar, 0.0, 0.5));

    c = mix(bodyCol, litCol, f2.y * 0.80);
    c = mix(c, bodyCol * 0.74, f2.z * 0.55);
    col = mix(col, c * cellVar, clamp(aMid, 0.0, 0.55));

    c = mix(bodyCol, litCol, f1.y * 0.95);
    c = mix(c, bodyCol * 0.68, f1.z * 0.60);
    c = mix(c, orbCol, halo * 0.55);                          // se encienden contra el astro
    col = mix(col, c * cellVar, clamp(aNear, 0.0, 0.62));

    // sombra que la capa grande tira sobre el cielo de abajo (solo de dia pesa)
    float sh = cloudShadow(cp, 21.0, 0.0130, 4.10, 0.575) * 0.72
             + cloudShadow(cp, 33.0, 0.0075, 11.70, 0.555) * 0.28;
    col *= 1.0 - clamp(sh * band * gaps * uTheme, 0.0, 1.0) * 0.22;

    // --------------------------------------------------------------- grading
    float vig = smoothstep(1.45, 0.35, length((uv - vec2(0.5, 0.62)) * vec2(aspect * 0.5, 1.0)));
    col *= mix(0.93, 1.03, vig);

    // dither ordenado: mata el banding del degradado sobre fondo casi negro
    float dith = fract(dot(floor(gl_FragCoord.xy), vec2(0.7548776662, 0.5698402909)));
    col += (dith - 0.5) * (2.0 / 255.0);

    // de dia el shader es una capa de cielo, no un cuadro: alpha bajo para que el
    // papel del sitio mande y las nubes se lean como aguada
    float alpha = skyMask * mix(0.96, 0.42, uTheme);
    fragColor = vec4(clamp(col, 0.0, 1.0), alpha);
  }`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("[sky] " + gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[sky] link: " + gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);

  const U = {
    res: gl.getUniformLocation(prog, "uRes"),
    time: gl.getUniformLocation(prog, "uTime"),
    mouse: gl.getUniformLocation(prog, "uMouse"),
    theme: gl.getUniformLocation(prog, "uTheme"),
    scroll: gl.getUniformLocation(prog, "uScroll"),
  };

  const state = { frames: 0, ok: true, w: 0, h: 0, theme: 0, last: 0 };
  let themeCur = root.dataset.theme === "light" ? 1 : 0;
  let mouseT = [0, 0];
  let mouseC = [0, 0];
  let scroll = 0;
  let raf = 0;
  let visible = true;
  const t0 = performance.now();

  // se dibuja a menos resolucion y se escala: pixel mas grande y menos fragmentos
  const SCALE = 0.62;
  const MAXW = 1180;

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const w = Math.min(MAXW, Math.max(320, Math.round(r.width * SCALE)));
    const h = Math.max(180, Math.round((w / r.width) * r.height));
    if (w === state.w && h === state.h) return;
    state.w = w;
    state.h = h;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    if (reduceMotion.matches) draw(performance.now());
  }

  function draw(now) {
    const time = (now - t0) / 1000;
    gl.uniform2f(U.res, state.w, state.h);
    gl.uniform1f(U.time, time);
    gl.uniform2f(U.mouse, mouseC[0], mouseC[1]);
    gl.uniform1f(U.theme, themeCur);
    gl.uniform1f(U.scroll, scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    state.frames++;
    state.theme = themeCur;
  }

  // Suavizado en funcion del tiempo real, no del numero de frames: en un equipo
  // lento el tema y el parallax llegan igual de rapido en vez de arrastrarse.
  function ease(dt, speed) {
    return 1 - Math.exp(-dt * speed);
  }

  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) return;

    const dt = Math.min(0.1, Math.max(0.008, (now - (state.last || now - 16)) / 1000));
    state.last = now;

    const km = ease(dt, 7.5);
    mouseC[0] += (mouseT[0] - mouseC[0]) * km;
    mouseC[1] += (mouseT[1] - mouseC[1]) * km;

    const want = root.dataset.theme === "light" ? 1 : 0;
    themeCur += (want - themeCur) * ease(dt, 5.5);
    if (Math.abs(want - themeCur) < 0.002) themeCur = want;

    const box = canvas.getBoundingClientRect();
    const total = Math.max(1, box.height);
    scroll = Math.min(1, Math.max(0, -box.top / total));

    draw(now);
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (raf) return;
    if (reduceMotion.matches) {
      draw(performance.now());
      return;
    }
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  // ------------------------------------------------------------------ enganches
  root.classList.add("has-shader");

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", (e) => {
    mouseT[0] = (e.clientX / window.innerWidth) * 2 - 1;
    mouseT[1] = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0.01 }).observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });

  new MutationObserver(() => {
    if (reduceMotion.matches) draw(performance.now());
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  reduceMotion.addEventListener("change", () => {
    stop();
    start();
  });

  resize();
  start();

  // punto de control para las pruebas
  window.__sky = state;
})();
