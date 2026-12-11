// The beads at the top of the page. They pour in as a messy pile, then sort themselves into clean columns.
// Press or drag to knock them about, and they go back.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const COLUMNS = 41, TALLEST = 31, FOOT = 60; // TALLEST in beads. FOOT: room for the line of text underneath.
const SORT_AT = 2.1; // seconds of mess before the sorting starts

export function startBeads(canvas, { calm, colours }) {
  let ramp = colours.map((c) => new THREE.Color(c));
  const tint = (t, out) => { const k = Math.min(Math.floor(t * 5), 4); return out.copy(ramp[k]).lerp(ramp[k + 1], t * 5 - k); };
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1, 0, -1, -300, 300);
  const room = new THREE.PMREMGenerator(renderer);
  scene.environment = room.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.62;
  const sun = new THREE.DirectionalLight("#ffffff", 1.5);
  sun.position.set(-0.6, 1, 0.9);
  scene.add(sun);
  const shape = new THREE.SphereGeometry(1, 28, 18);
  const skin = new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1 });

  let W = 1, H = 1, r = 5, floor = 0, mesh, beads = [], clock = 0;

  function layout() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || (box.width === W && box.height === H)) return;
    W = box.width; H = box.height; floor = H - FOOT;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H, false);
    camera.right = W; camera.bottom = -H; camera.updateProjectionMatrix();
    const phone = W < 700, wide = phone ? 1 : 2;
    const edge = Math.min(Math.max(W * 0.045, 20), 72); // the same as --edge in index.css
    const pitch = (W - edge * 2) / COLUMNS;
    r = Math.min((pitch * 0.9) / wide / 2, (H * (phone ? 0.34 : H < 640 ? 0.48 : 0.56)) / TALLEST / 2);
    const mess = beads.length === 0 && !calm;
    beads = [];
    for (let c = 0; c < COLUMNS; c++) {
      const t = c / (COLUMNS - 1), tall = Math.round(2 + (TALLEST - 2) * t ** 1.45);
      for (let row = 0; row < tall; row++) for (let i = 0; i < wide; i++) {
        const hx = edge + (c + 0.5) * pitch + (i - (wide - 1) / 2) * r * 2, hy = floor - r - row * r * 2;
        const x = mess ? W * (phone ? Math.random() : 0.52 + Math.random() * 0.46) : hx, y = mess ? (phone ? H * 0.52 : -r * 2 - Math.random() * 60) : hy;
        beads.push({ hx, hy, x, y, ox: x, oy: y, z: 0, vx: 0, vy: 0, loose: 0, grow: mess ? 0 : 1, wait: mess ? clock + Math.random() * 1.1 : 0, pile: mess, go: clock + SORT_AT + c * 0.026 + Math.random() * 0.16, t, shade: tint(t, new THREE.Color()) });
      }
    }
    if (mesh) { scene.remove(mesh); mesh.dispose(); }
    mesh = new THREE.InstancedMesh(shape, skin, beads.length);
    mesh.frustumCulled = false;
    beads.forEach((b, i) => mesh.setColorAt(i, b.shade));
    scene.add(mesh);
  }

  // The pile: beads that bump into each other, found through a grid of cells.
  function heap(dt) {
    const pile = beads.filter((b) => b.pile && b.wait <= clock);
    if (!pile.length) return;
    const size = r * 2.2, cells = new Map(), key = (b) => Math.floor(b.x / size) + Math.floor(b.y / size) * 4096;
    for (const b of pile) {
      const dx = (b.x - b.ox) * 0.994, dy = (b.y - b.oy) * 0.994;
      b.ox = b.x; b.oy = b.y; b.x += dx; b.y += dy + 2300 * dt * dt;
      const k = key(b), list = cells.get(k);
      if (list) list.push(b); else cells.set(k, [b]);
    }
    pile.forEach((b, i) => { b.n = i; });
    for (let pass = 0; pass < 4; pass++) for (const b of pile) {
      const k = key(b);
      for (const near of [k - 4097, k - 4096, k - 4095, k - 1, k, k + 1, k + 4095, k + 4096, k + 4097]) for (const o of cells.get(near) ?? []) {
        if (o.n <= b.n) continue;
        const dx = o.x - b.x, dy = o.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 >= r * r * 4 || d2 < 1e-6) continue;
        const d = Math.sqrt(d2), m = ((r * 2 - d) / d) * 0.46;
        b.x -= dx * m; b.y -= dy * m; o.x += dx * m; o.y += dy * m;
        b.ox -= dx * m * 0.7; b.oy -= dy * m * 0.7; o.ox += dx * m * 0.7; o.oy += dy * m * 0.7; // settle, don't jump
      }
      if (b.x < r) b.x = r; else if (b.x > W - r) b.x = W - r;
      if (b.y > floor - r) { b.y = floor - r; b.ox += (b.x - b.ox) * 0.1; }
    }
  }

  function step(dt) {
    clock += dt;
    heap(dt);
    for (const b of beads) {
      if (b.wait > clock) continue;
      if (b.grow < 1) b.grow = Math.min(1, b.grow + dt * 7);
      if (b.pile) {
        if (b.go < clock) { b.pile = false; b.vx = b.vy = 0; b.z = Math.random() * 60; }
      } else if (b.loose > 0) {
        b.loose -= dt; b.vy += 1900 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y > floor - r) { b.y = floor - r; b.vy *= -0.5; b.vx *= 0.8; }
        if (b.x < r || b.x > W - r) { b.x = Math.min(W - r, Math.max(r, b.x)); b.vx *= -0.6; }
      } else {
        b.vx += ((b.hx - b.x) * 90 - b.vx * 16) * dt; b.vy += ((b.hy - b.y) * 90 - b.vy * 16) * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.z *= 0.97;
      }
    }
  }
  const knock = (x, y, vx, vy, reach, force) => {
    for (const b of beads) {
      const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy);
      if (d > reach || b.pile) continue;
      const k = 1 - d / reach;
      b.vx += (dx / (d + 1)) * force * k + vx * k + (Math.random() - 0.5) * 120 * k;
      b.vy += (dy / (d + 1)) * force * k + vy * k - force * 0.5 * k;
      b.z = Math.random() * 40; b.loose = 0.7 + Math.random() * 0.7;
    }
  };

  // Beads near the pointer bob up a little, and the light follows it.
  const nudge = (x, y) => {
    for (const b of beads) {
      const d = Math.hypot(b.x - x, b.y - y);
      if (d < r * 9 && !b.pile && b.loose <= 0) b.vy -= (1 - d / (r * 9)) * 34;
    }
  };
  const lamp = { x: -0.6, y: 1 };

  let held = false, px = 0, py = 0;
  const at = (e) => { const box = canvas.getBoundingClientRect(); return [e.clientX - box.left, e.clientY - box.top]; };
  const move = (e) => {
    const [x, y] = at(e);
    if (held && !calm) knock(x, y, (x - px) * 22, (y - py) * 22, Math.max(46, r * 7), 160);
    else if (!calm) nudge(x, y);
    lamp.x = (x / W - 0.5) * 2.6; lamp.y = 1.2 - y / H;
    px = x; py = y;
  };
  const down = (e) => { [px, py] = at(e); held = e.pointerType === "mouse"; if (!calm) knock(px, py, 0, 0, Math.max(60, r * 10), 620); };
  const up = () => { held = false; };
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", down);
  addEventListener("pointerup", up);

  const m = new THREE.Matrix4(), want = new THREE.Color();
  let fading = 0;
  let before = performance.now(), owed = 0, seen = true, frame = 0;
  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    owed = Math.min(owed + (now - before) / 1000, 0.05); before = now;
    if (!seen) return;
    while (owed >= 1 / 120) { step(1 / 120); owed -= 1 / 120; }
    sun.position.x += (lamp.x - sun.position.x) * 0.06; sun.position.y += (lamp.y - sun.position.y) * 0.06;
    if (fading > 0) {
      fading--;
      beads.forEach((b, i) => mesh.setColorAt(i, b.shade.lerp(tint(b.t, want), fading ? 0.1 : 1)));
      mesh.instanceColor.needsUpdate = true;
    }
    beads.forEach((b, i) => { const s = r * 0.985 * b.grow; m.makeScale(s, s, s).setPosition(b.x, -b.y, b.z); mesh.setMatrixAt(i, m); });
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  };
  const size = new ResizeObserver(layout), view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
  layout(); size.observe(canvas); view.observe(canvas);
  frame = requestAnimationFrame(tick);

  const recolour = (next) => {
    ramp = next.map((c) => new THREE.Color(c));
    fading = calm ? 1 : 50;
    if (!calm) for (const b of beads) if (!b.pile) b.vy -= 120 + 260 * Math.random(); // a little hop
  };
  const stop = () => {
    cancelAnimationFrame(frame); size.disconnect(); view.disconnect();
    canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerdown", down); removeEventListener("pointerup", up);
    mesh?.dispose(); shape.dispose(); skin.dispose(); room.dispose(); renderer.dispose();
  };
  return { stop, recolour };
}
