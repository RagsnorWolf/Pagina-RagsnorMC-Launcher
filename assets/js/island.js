// language: JavaScript, file: assets/js/island.js, target: navegador con WebGL2
// Isla de vóxeles viva para el hero: malla horneada en CPU (solo caras visibles),
// un VAO y un draw call. La isla flota y gira, el agua ondula, las hojas se mecen
// y dos rocas satélite orbitan. Sin librerías, sin texturas, sin dependencias.
(() => {
  "use strict";

  const canvas = document.getElementById("heroIsland");
  if (!canvas) return;

  /* En movil, en equipos flojos o con menos movimiento pedido no se crea ni
     el contexto WebGL: la isla es adorno y un contexto GL vivo cuesta RAM y
     GPU aunque no se dibuje. */
  const root = document.documentElement;
  const quality = root.getAttribute("data-quality");
  if (quality === "lite" || quality === "mid" ||
      root.getAttribute("data-motion") === "off" ||
      (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    canvas.style.display = "none";
    return;
  }

  /* Windows de esta maquina tiene las animaciones de interfaz apagadas
     (ClientAreaAnimation=0), asi que el navegador reporta
     prefers-reduced-motion:reduce y la landing se quedaba congelada.
     Es una pieza audiovisual: corre animada igual. */
  const reduceMotion = { matches: false, addEventListener: function () {} };

  const gl = canvas.getContext("webgl2", {
    alpha: true,
    /* sin MSAA: el arte es de cubos con bordes duros, el antialias no aporta
       nada visible y multiplica el costo de rasterizado en cada frame */
    antialias: false,
    depth: true,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  if (!gl) return;

  // ------------------------------------------------------------------ voxeles
  const COL = {
    grass:  [0.451, 0.749, 0.235],
    dirt:   [0.482, 0.337, 0.216],
    stone:  [0.478, 0.494, 0.529],
    deep:   [0.353, 0.369, 0.404],
    water:  [0.196, 0.478, 0.784],
    leaf:   [0.243, 0.541, 0.216],
    trunk:  [0.361, 0.259, 0.157],
    sand:   [0.816, 0.741, 0.522],
    flower: [0.867, 0.310, 0.302],
    gold:   [0.949, 0.741, 0.243],
    rock:   [0.427, 0.443, 0.478],
    lava:   [0.925, 0.361, 0.141],
  };

  // luz desde arriba y la derecha; cada cara trae su lambert horneado
  const FACE = {
    top:    { shade: 1.0,  kind: 0 },
    bottom: { shade: 0.48, kind: 0 },
    east:   { shade: 0.86, kind: 0 },
    west:   { shade: 0.66, kind: 0 },
    south:  { shade: 0.78, kind: 0 },
    north:  { shade: 0.62, kind: 0 },
  };

  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  const R = 6.5;
  const random = rng(20261208);
  const edgePhase = [random() * 6.28, random() * 6.28, random() * 6.28];

  function edgeAt(a) {
    return R + Math.sin(a * 2.0 + edgePhase[0]) * 0.55
             + Math.sin(a * 3.7 + edgePhase[1]) * 0.32
             + Math.sin(a * 6.1 + edgePhase[2]) * 0.20;
  }

  const vox = new Map();
  const key = (x, y, z) => x + "," + y + "," + z;
  const put = (x, y, z, tipo) => { if (y > -13) vox.set(key(x, y, z), tipo); };

  // ---------------------------------------------------------------- terreno
  const tops = new Map();
  for (let x = -9; x <= 9; x++) {
    for (let z = -9; z <= 9; z++) {
      const r = Math.hypot(x, z);
      const a = Math.atan2(z, x);
      const edge = edgeAt(a);
      if (r > edge) continue;

      const k = 1 - (r / edge) * (r / edge);
      const top = Math.round(1.7 * k + 0.55 * Math.sin(x * 0.9 + z * 1.3) * (r < edge - 1 ? 1 : 0));
      tops.set(x + "," + z, top);

      const pond = r < 3.05;
      // la panza se afila hacia el centro: la isla cuelga, no flota como una tabla
      const depth = 3 + Math.round(7.5 * Math.pow(k, 1.35));

      for (let y = top; y >= top - depth; y--) {
        let tipo;
        if (pond && y >= top - 1) tipo = "water";
        else if (y === top) tipo = pond ? "water" : "grass";
        else if (y >= top - 2) tipo = pond ? "sand" : "dirt";
        else if (y > top - depth + 2) tipo = "stone";
        else tipo = "deep";
        put(x, y, z, tipo);
      }
    }
  }

  // ---------------------------------------------------------------- árboles
  function tree(tx, tz, crown, trunkH) {
    const base = tops.get(tx + "," + tz);
    if (base === undefined) return;
    for (let i = 1; i <= trunkH; i++) put(tx, base + i, tz, "trunk");
    const ly = base + trunkH;
    for (let dx = -crown; dx <= crown; dx++) {
      for (let dz = -crown; dz <= crown; dz++) {
        for (let dy = 0; dy <= 2; dy++) {
          const d = Math.abs(dx) + Math.abs(dz) + dy;
          if (d > crown + 1) continue;
          if (dx === 0 && dz === 0 && dy < 2) continue;
          const k = key(tx + dx, ly + dy, tz + dz);
          if (!vox.has(k)) vox.set(k, "leaf");
        }
      }
    }
  }
  tree(-3, -2, 2, 4);
  tree(3, 2, 1, 3);
  tree(-1, 3, 1, 2);

  // ------------------------------------------------------- detalles de superficie
  const spots = [[2, 1], [1, 4], [-2, 3], [4, -3], [-4, 2], [3, 3], [-3, 4]];
  spots.forEach(([x, z], i) => {
    const top = tops.get(x + "," + z);
    if (top === undefined) return;
    if (vox.get(key(x, top, z)) !== "grass") return;
    put(x, top + 1, z, i % 4 === 0 ? "gold" : "flower");
  });

  // ---------------------------------------------------------- rocas satélite
  function rock(cx, cy, cz, size, seed) {
    const rr = rng(seed);
    for (let x = -size; x <= size; x++) {
      for (let z = -size; z <= size; z++) {
        for (let y = -size; y <= 0; y++) {
          const d = Math.hypot(x, z) + Math.abs(y) * 0.6;
          if (d > size + rr() * 0.9) continue;
          vox.set(key(cx + x, cy + y, cz + z), y === 0 && d < size - 0.1 ? "grass" : "rock");
        }
      }
    }
  }
  rock(-9, 5, 5, 1.6, 11);
  rock(10, -2, -4, 1.2, 23);

  // ------------------------------------------------------------- cascada
  // sale del borde de la laguna y cae al vacio: dos columnas que se angostan
  const wf = [[3, 1], [4, 1], [4, 2]];
  for (let i = 0; i < wf.length; i++) {
    const [wx, wz] = wf[i];
    const top = tops.get(wx + "," + wz);
    if (top === undefined) continue;
    for (let k = 0; k < 9 + i; k++) {
      const y = top - 1 - k;
      if (!vox.has(key(wx, y, wz))) vox.set(key(wx, y, wz), "waterfall");
    }
  }

  // --------------------------------------------------------- nucleo de lava
  // la isla cuelga de una roca caliente: se ve por la punta de la panza
  for (const [x, z] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) {
    const bottom = tops.get(x + "," + z);
    if (bottom === undefined) continue;
    let y = bottom;
    while (vox.has(key(x, y, z)) && y > -14) y--;
    if (y > -12) vox.set(key(x, y, z), "lava");
  }

  // ------------------------------------------------------------------- malla
  const VERTS = [];
  const NEIGH = [
    { d: [0, 1, 0],  f: "top",    quad: [[0,1,0],[1,1,0],[1,1,1],[0,1,1]] },
    { d: [0, -1, 0], f: "bottom", quad: [[0,0,0],[0,0,1],[1,0,1],[1,0,0]] },
    { d: [1, 0, 0],  f: "east",   quad: [[1,0,0],[1,0,1],[1,1,1],[1,1,0]] },
    { d: [-1, 0, 0], f: "west",   quad: [[0,0,1],[0,0,0],[0,1,0],[0,1,1]] },
    { d: [0, 0, 1],  f: "south",  quad: [[1,0,1],[0,0,1],[0,1,1],[1,1,1]] },
    { d: [0, 0, -1], f: "north",  quad: [[0,0,0],[1,0,0],[1,1,0],[0,1,0]] },
  ];

  const ORDER = [0, 1, 2, 0, 2, 3];

  function emit(x, y, z, tipo, face) {
    const base = COL[tipo] || COL.stone;
    const s = FACE[face.f].shade;
    // variación por bloque: rompe la repetición sin texturas
    const wob = 0.95 + 0.10 * ((Math.sin(x * 3.1 + z * 2.7 + y * 1.9) + 1) * 0.5);
    // lo profundo se apaga: sensación de peso bajo la isla
    const ao = y < 0 ? Math.max(0.66, 1 + y * 0.028) : 1;
    const k = base[0] * s * wob * ao;
    const g = base[1] * s * wob * ao;
    const b = base[2] * s * wob * ao;
    const kind = tipo === "water" ? 1
      : tipo === "leaf" ? 2
      : tipo === "rock" ? 3
      : tipo === "lava" ? 4
      : tipo === "waterfall" ? 5
      : 0;
    const q = face.quad;
    for (const i of ORDER) {
      VERTS.push(
        x + q[i][0], y + q[i][1], z + q[i][2],
        Math.min(1, k), Math.min(1, g), Math.min(1, b),
        kind,
        x, y, z
      );
    }
  }

  for (const [k, tipo] of vox) {
    const [x, y, z] = k.split(",").map(Number);
    for (const face of NEIGH) {
      if (vox.has(key(x + face.d[0], y + face.d[1], z + face.d[2]))) continue;
      emit(x, y, z, tipo, face);
    }
  }

  // centrar en el origen por Y
  let minY = Infinity, maxY = -Infinity;
  for (const k of vox.keys()) {
    const y = Number(k.split(",")[1]);
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const midY = (minY + maxY) * 0.5;
  const FLOATS = 10; // pos.xyz, rgb, kind, origin.xyz
  for (let i = 1; i < VERTS.length; i += FLOATS) VERTS[i] -= midY;

  // ------------------------------------------------------------------ shaders
  const VERT = `#version 300 es
  precision highp float;
  in vec3 aPos;
  in vec3 aCol;
  in float aKind;
  in vec3 aOrigin;
  uniform mat4 uProj;
  uniform mat4 uView;
  uniform mat4 uModel;
  uniform float uTime;
  out vec3 vCol;
  out float vKind;
  out float vDepth;

  void main() {
    vec3 p = aPos;

    // agua: ondula en Y con dos senos cruzados
    if (aKind > 0.5 && aKind < 1.5) {
      p.y += (sin(p.x * 1.7 + uTime * 1.45) + sin(p.z * 2.1 - uTime * 1.05)) * 0.035;
    }
    // hojas: se mecen, más fuerte en la punta del bloque
    if (aKind > 1.5 && aKind < 2.5) {
      float f = 0.5 + 0.5 * sin(uTime * 1.15 + aOrigin.x * 0.9 + aOrigin.z * 0.7 + aOrigin.y * 0.4);
      p.x += f * 0.050;
      p.z += f * 0.032;
    }
    // cascada: se estira hacia abajo con un pulso rapido
    if (aKind > 4.5) {
      p.y += sin(uTime * 3.2 + p.x * 1.6 + p.z * 1.1) * 0.030;
    }
    // rocas satélite: flotan libres, desfasadas por su origen
    if (aKind > 2.5) {
      p.y += sin(uTime * 0.62 + aOrigin.x * 0.5 + aOrigin.z * 0.35) * 0.42;
      p.x += cos(uTime * 0.40 + aOrigin.z * 0.6) * 0.18;
    }

    vec4 world = uModel * vec4(p, 1.0);
    gl_Position = uProj * uView * world;
    vCol = aCol;
    vKind = aKind;
    vDepth = world.y;
  }`;

  const FRAG = `#version 300 es
  precision highp float;
  in vec3 vCol;
  in float vKind;
  in float vDepth;
  uniform float uTime;
  out vec4 fragColor;

  void main() {
    vec3 c = vCol;

    // agua: respira entre azul profundo y celeste, con brillo que corre
    if (vKind > 0.5 && vKind < 1.5) {
      float k = 0.5 + 0.5 * sin(uTime * 1.1 + vDepth * 2.4);
      c = mix(c * 0.84, min(vec3(1.0), c * 1.30), k);
      float glint = pow(max(0.0, sin(uTime * 0.9 + vDepth * 5.0)), 18.0);
      c += vec3(0.55, 0.72, 0.85) * glint * 0.35;
    }

    // cascada: vetas verticales que bajan
    if (vKind > 4.5) {
      float f = 0.5 + 0.5 * sin(uTime * 4.0 - vDepth * 7.0);
      c = mix(c * 0.80, min(vec3(1.0), c * 1.34), f);
      c += vec3(0.30, 0.45, 0.55) * pow(f, 6.0);
    }

    // lava: respira entre naranja y amarillo
    if (vKind > 3.5 && vKind < 4.5) {
      float k = 0.5 + 0.5 * sin(uTime * 1.7 + vDepth * 2.2);
      c = mix(vec3(0.95, 0.30, 0.07), vec3(1.0, 0.78, 0.32), k);
    }

    // hojas: micro variación para que el follaje no quede plano
    if (vKind > 1.5 && vKind < 2.5) {
      c *= 0.94 + 0.12 * (0.5 + 0.5 * sin(uTime * 0.8 + vDepth * 3.7));
    }

    fragColor = vec4(c, 1.0);
  }`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("[isla] " + gl.getShaderInfoLog(sh));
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
    console.warn("[isla] link: " + gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(VERTS), gl.STATIC_DRAW);

  const STRIDE = FLOATS * 4;
  const attr = (name, size, offset) => {
    const l = gl.getAttribLocation(prog, name);
    if (l < 0) return;
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, size, gl.FLOAT, false, STRIDE, offset);
  };
  attr("aPos", 3, 0);
  attr("aCol", 3, 12);
  attr("aKind", 1, 24);
  attr("aOrigin", 3, 28);

  const U = {
    proj: gl.getUniformLocation(prog, "uProj"),
    view: gl.getUniformLocation(prog, "uView"),
    model: gl.getUniformLocation(prog, "uModel"),
    time: gl.getUniformLocation(prog, "uTime"),
  };

  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);
  gl.clearDepth(1);

  // ------------------------------------------------------------------- mate
  function perspective(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  }

  function lookAt(eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let l = Math.hypot(zx, zy, zz) || 1;
    const z = [zx / l, zy / l, zz / l];
    const x = [
      up[1] * z[2] - up[2] * z[1],
      up[2] * z[0] - up[0] * z[2],
      up[0] * z[1] - up[1] * z[0],
    ];
    l = Math.hypot(x[0], x[1], x[2]) || 1;
    x[0] /= l; x[1] /= l; x[2] /= l;
    const y = [
      z[1] * x[2] - z[2] * x[1],
      z[2] * x[0] - z[0] * x[2],
      z[0] * x[1] - z[1] * x[0],
    ];
    return new Float32Array([
      x[0], y[0], z[0], 0,
      x[1], y[1], z[1], 0,
      x[2], y[2], z[2], 0,
      -(x[0] * eye[0] + x[1] * eye[1] + x[2] * eye[2]),
      -(y[0] * eye[0] + y[1] * eye[1] + y[2] * eye[2]),
      -(z[0] * eye[0] + z[1] * eye[1] + z[2] * eye[2]),
      1,
    ]);
  }

  // rotación Y * X + traslación, en column-major
  function modelMatrix(yaw, bob, tilt, scale) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cx = Math.cos(tilt), sx = Math.sin(tilt);
    const s = scale;
    return new Float32Array([
      cy * s, 0, -sy * s, 0,
      sy * sx * s, cx * s, cy * sx * s, 0,
      sy * cx * s, -sx * s, cy * cx * s, 0,
      0, bob, 0, 1,
    ]);
  }

  const state = { frames: 0, tris: Math.round(VERTS.length / (FLOATS * 3)), w: 0, h: 0 };
  let mouse = [0, 0], mouseC = [0, 0];
  let raf = 0, visible = true, last = 0, lastDraw = 0;
  const t0 = performance.now();
  /* 1.6x sobre un canvas de 900px son 1440px de ancho de rasterizado, y con
     MSAA encima. En una iGPU eso solo ya come el frame entero. 1.15x se ve
     igual (el render es voxel y se escala con pixelated) y cuesta un tercio. */
  const DPR = Math.min(1.15, window.devicePixelRatio || 1);

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const w = Math.max(160, Math.round(r.width * DPR));
    const h = Math.max(120, Math.round(r.height * DPR));
    if (w === state.w && h === state.h) return;
    state.w = w;
    state.h = h;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    if (reduceMotion.matches) draw(performance.now());
  }

  function draw(now) {
    const t = (now - t0) / 1000;
    const yaw = -0.62 + Math.sin(t * 0.22) * 0.30 + mouseC[0] * 0.18;
    const bob = Math.sin(t * 0.72) * 0.20;
    const tilt = Math.sin(t * 0.38) * 0.030 + mouseC[1] * 0.045;

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(prog);
    gl.bindVertexArray(vao);

    gl.uniformMatrix4fv(U.proj, false, perspective(33 * Math.PI / 180, state.w / state.h, 1, 200));
    gl.uniformMatrix4fv(U.view, false, lookAt([0, 11.4, 46.0], [0, 0.4, 0], [0, 1, 0]));
    gl.uniformMatrix4fv(U.model, false, modelMatrix(yaw, bob, tilt, 1));
    gl.uniform1f(U.time, t);

    gl.drawArrays(gl.TRIANGLES, 0, VERTS.length / FLOATS);
    state.frames++;
  }

  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    /* 30 fps: la isla gira a 0.22 rad/s, a 60 no se nota diferencia y se
       lleva la mitad de los frames de GPU que necesita el video de fondo. */
    if (now - lastDraw < 33) {
      raf = requestAnimationFrame(loop);
      return;
    }
    lastDraw = now;
    const dt = Math.min(0.1, Math.max(0.008, (now - (last || now - 16)) / 1000));
    last = now;
    const k = 1 - Math.exp(-dt * 4.5);
    mouseC[0] += (mouse[0] - mouseC[0]) * k;
    mouseC[1] += (mouse[1] - mouseC[1]) * k;
    draw(now);
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (raf) return;
    if (reduceMotion.matches) { draw(performance.now()); return; }
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", (e) => {
    mouse[0] = (e.clientX / window.innerWidth) * 2 - 1;
    mouse[1] = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);

  /* Cuando el hero ya tiene el render de Blender, este canvas queda con
     opacity:0 tapado por el video: seguir dibujando ahi es quemar GPU para
     nadie. Se mira la opacidad real, no la interseccion (opacity no afecta
     al IntersectionObserver). */
  function painted() {
    return canvas.offsetParent !== null && getComputedStyle(canvas).opacity !== "0";
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && painted()) start(); else stop();
    }, { threshold: 0.01 }).observe(canvas);
  }

  /* el render de video se activa despues: cuando eso pasa, se apaga solo */
  new MutationObserver(() => { if (!painted()) stop(); else if (visible) start(); })
    .observe(root, { attributes: true, attributeFilter: ["class"] });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else start();
  });

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", () => { stop(); start(); });
  }

  root.classList.add("has-island");
  resize();
  start();

  window.__island = state;
})();
