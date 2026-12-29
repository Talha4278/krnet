import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// A sample panel of net, drawn at true scale. All lengths are in centimetres.
const PANEL_W = 48;
const PANEL_H = 36;
const TUBE_R = 1.2;
const ROPE_R = 0.45;
const SLACK = 1.035;

// How each yarn is built and how it takes the light
const YARNS = {
  parachute: { build: 'braid', strands: 8, roughness: 0.5, bump: 1.0 },
  polyester: { build: 'twist', strands: 3, roughness: 0.85, bump: 1.0 },
  nylon: { build: 'braid', strands: 6, roughness: 0.32, bump: 1.3 }
};

// Colour each net is normally made in, and whether its mesh is knotted
const SPORT_LOOK = {
  Football: { color: '#f1f0ea', knotted: true },
  Cricket: { color: '#1d4a30', knotted: false },
  Hockey: { color: '#f1f0ea', knotted: true },
  Padel: { color: '#1b1c1f', knotted: false },
  Golf: { color: '#1b1c1f', knotted: false },
  Safety: { color: '#1f57ad', border: '#b3141f', knotted: true },
  Volleyball: { color: '#1b1c1f', knotted: false },
  Barrier: { color: '#1b1c1f', knotted: true }
};

const smooth = (x) => x * x * (3 - 2 * x);
const frac = (x) => x - Math.floor(x);

const canvasTexture = (size, data, isColor) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  image.data.set(data);
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  if (isColor) texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

// Turns a tiling height function into a shading map and a normal map
const mapsFromHeight = (size, height, strength, shade) => {
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) h[y * size + x] = height(x / size, y / size);
  const at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
  const color = new Uint8ClampedArray(size * size * 4);
  const normal = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const o = (y * size + x) * 4;
      const c = 255 * shade(at(x, y));
      color.set([c, c, c, 255], o);
      const nx = (at(x - 1, y) - at(x + 1, y)) * strength;
      const ny = (at(x, y + 1) - at(x, y - 1)) * strength;
      const l = Math.hypot(nx, ny, 1);
      normal.set([127.5 + (nx / l) * 127.5, 127.5 + (ny / l) * 127.5, 127.5 + 127.5 / l, 255], o);
    }
  }
  return { map: canvasTexture(size, color, true), normalMap: canvasTexture(size, normal, false) };
};

// u runs around the cord, v along it
const yarnMaps = ({ build, strands, bump }) => {
  const filament = (f, n) => 0.09 * Math.sin(f * Math.PI * 2 * n);
  const height = build === 'twist'
    ? (u, v) => {
        const f = frac(u * strands + v * 2);
        return Math.pow(Math.sin(Math.PI * f), 0.6) * 0.9 + filament(frac(f + v), 6);
      }
    : (u, v) => {
        const a = u * strands + v * strands;
        const b = u * strands - v * strands;
        const over = (((Math.floor(a) + Math.floor(b)) % 2) + 2) % 2 === 0;
        const across = over ? frac(a) : frac(b);
        const along = over ? frac(b) : frac(a);
        return Math.pow(Math.sin(Math.PI * across), 0.7) * (0.55 + 0.45 * Math.sin(Math.PI * along)) + filament(across, 4);
      };
  return mapsFromHeight(256, height, 9 * bump, (h) => 0.42 + 0.58 * Math.min(1, Math.max(0, h)));
};

const wallMaps = () => {
  const n = 16;
  const grids = [1, 2, 4, 8].map((k) => Array.from({ length: (n * k) ** 2 }, () => Math.random()));
  const height = (u, v) => [1, 2, 4, 8].reduce((sum, k, i) => {
    const s = n * k;
    const x = u * s, y = v * s, x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = smooth(x - x0), fy = smooth(y - y0);
    const g = (a, b) => grids[i][(b % s) * s + (a % s)];
    return sum + ((g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy) / (k + 1);
  }, 0);
  const maps = mapsFromHeight(512, height, 1.6, (h) => 0.8 + 0.16 * h);
  Object.values(maps).forEach((t) => t.repeat.set(3, 3));
  return maps;
};

// Round tubes swept along many paths, held in one mesh so they can move every frame
class Cords {
  constructor(paths, segs, sides, radius, material) {
    this.paths = paths; // arrays of point indices
    this.segs = segs;
    this.sides = sides;
    this.radius = radius;
    const rings = paths.reduce((s, p) => s + (p.length - 1) * segs + 1, 0);
    const count = rings * (sides + 1);
    const uv = new Float32Array(count * 2);
    this.pos = new Float32Array(count * 3);
    this.nor = new Float32Array(count * 3);
    this.uv = uv;
    const index = [];
    let ring = 0;
    paths.forEach((p) => {
      const n = (p.length - 1) * segs;
      for (let i = 0; i <= n; i++, ring++) {
        if (i === n) continue;
        for (let j = 0; j < sides; j++) {
          const a = ring * (sides + 1) + j, b = a + sides + 1;
          index.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(index);
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
  }

  update(points) {
    const { paths, segs, sides, radius, pos, nor, uv } = this;
    let v = 0;
    const c = [0, 0, 0], d = [0, 0, 0];
    for (const path of paths) {
      let length = 0, px = 0, py = 0, pz = 0;
      const last = path.length - 1;
      for (let i = 0; i <= last * segs; i++) {
        const k = Math.min(last - 1, Math.floor(i / segs));
        const t = i / segs - k;
        const p0 = path[Math.max(0, k - 1)] * 3, p1 = path[k] * 3, p2 = path[k + 1] * 3, p3 = path[Math.min(last, k + 2)] * 3;
        for (let e = 0; e < 3; e++) {
          const a = points[p0 + e], b = points[p1 + e], f = points[p2 + e], g = points[p3 + e];
          const m1 = (f - a) * 0.4, m2 = (g - b) * 0.4;
          const q = 2 * b - 2 * f + m1 + m2, r = -3 * b + 3 * f - 2 * m1 - m2;
          c[e] = ((q * t + r) * t + m1) * t + b;
          d[e] = (3 * q * t + 2 * r) * t + m1;
        }
        const dl = Math.hypot(d[0], d[1], d[2]) || 1;
        const tx = d[0] / dl, ty = d[1] / dl, tz = d[2] / dl;
        // side = tangent x z, up = side x tangent
        let sx = ty, sy = -tx;
        const sl = Math.hypot(sx, sy) || 1;
        sx /= sl; sy /= sl;
        const ux = sy * tz, uy = -sx * tz, uz = sx * ty - sy * tx;
        if (i) length += Math.hypot(c[0] - px, c[1] - py, c[2] - pz);
        px = c[0]; py = c[1]; pz = c[2];
        for (let j = 0; j <= sides; j++, v++) {
          const w = (j / sides) * Math.PI * 2, cs = Math.cos(w), sn = Math.sin(w);
          const nx = sx * cs + ux * sn, ny = sy * cs + uy * sn, nz = uz * sn;
          pos[v * 3] = c[0] + nx * radius; pos[v * 3 + 1] = c[1] + ny * radius; pos[v * 3 + 2] = c[2] + nz * radius;
          nor[v * 3] = nx; nor[v * 3 + 1] = ny; nor[v * 3 + 2] = nz;
          uv[v * 2] = j / sides; uv[v * 2 + 1] = length / (radius * 9);
        }
      }
    }
    const { position, normal, uv: uvAttr } = this.mesh.geometry.attributes;
    position.needsUpdate = normal.needsUpdate = uvAttr.needsUpdate = true;
  }
}

// One cord wrapped twice around the other and pulled tight. Unit = cord radius.
const knotGeometry = (detail) => {
  const pts = [];
  const wrap = (from, to, x0, x1, r) => {
    for (let i = 0; i <= 8; i++) {
      const a = from + ((to - from) * i) / 8;
      pts.push(new THREE.Vector3(x0 + ((x1 - x0) * i) / 8, Math.cos(a) * r, Math.sin(a) * r));
    }
  };
  pts.push(new THREE.Vector3(0, 4.2, 0));
  wrap(0.2, Math.PI * 2 - 0.3, 0.7, 1.5, 1.85);
  wrap(Math.PI * 0.32, Math.PI * 0.68, 0.9, -0.9, 2.7);
  wrap(Math.PI, Math.PI * 3 - 0.3, -1.4, -0.7, 1.85);
  pts.push(new THREE.Vector3(0, -4.2, 0));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const g = new THREE.TubeGeometry(curve, detail ? 110 : 48, 1, detail ? 10 : 6);
  const uv = g.attributes.uv;
  const repeats = curve.getLength() / 9;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i) * repeats);
  return g;
};

// Knotless mesh: the two cords are braided through each other at the joint
const jointGeometry = () => {
  const g = new THREE.SphereGeometry(1, 20, 14);
  g.scale(1.55, 1.55, 1.2);
  return g;
};

// A few tight turns of cord around an oval bar lying along x
const lashingGeometry = (ry, rz, offsetY, r, turns) => {
  const pts = [];
  const n = turns * 14;
  for (let i = 0; i <= n; i++) {
    const a = (i / 14) * Math.PI * 2;
    pts.push(new THREE.Vector3((i / n - 0.5) * turns * r * 2.05, offsetY + Math.cos(a) * ry, Math.sin(a) * rz));
  }
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 2, r, 7);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i) * turns * 1.2);
  return g;
};

const roundedLoop = (w, h, r) => {
  const pts = [];
  [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sy, q]) => {
    for (let i = 0; i <= 6; i++) {
      const a = (q + i / 6) * (Math.PI / 2);
      pts.push(new THREE.Vector3(sx * (w / 2 - r) + Math.cos(a) * r, sy * (h / 2 - r) + Math.sin(a) * r, 0));
    }
  });
  const path = new THREE.CurvePath();
  pts.forEach((p, i) => path.add(new THREE.LineCurve3(p, pts[(i + 1) % pts.length])));
  return path;
};

class NetScene {
  constructor(container) {
    this.container = container;
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    this.scene = scene;
    this.camera = new THREE.PerspectiveCamera(26, 1.35, 1, 600);
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    pmrem.dispose();
    scene.environment = this.envTarget.texture;
    scene.environmentIntensity = 0.38;

    const sun = new THREE.DirectionalLight(0xfff1dc, 3.4);
    sun.position.set(-34, 46, 62);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 34, bottom: -34, near: 10, far: 160 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 3;
    scene.add(sun);

    this.wall = new THREE.Mesh(
      new THREE.PlaneGeometry(260, 260),
      new THREE.MeshStandardMaterial({ color: 0x84827e, roughness: 0.95, ...wallMaps() })
    );
    this.wall.position.z = -7;
    this.wall.receiveShadow = true;
    scene.add(this.wall);

    this.steel = new THREE.MeshStandardMaterial({ color: 0xdedfe0, roughness: 0.38, metalness: 0.1 });
    this.yarnCache = {};
    this.net = new THREE.Group();
    scene.add(this.net);

    this.pointer = null;
    this.zoom = this.zoomGoal = 0;
    this.time = 0;
    this.raycaster = new THREE.Raycaster();
    this.plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  }

  yarn(material) {
    if (!this.yarnCache[material]) this.yarnCache[material] = yarnMaps(YARNS[material] || YARNS.parachute);
    return this.yarnCache[material];
  }

  clearNet() {
    this.net.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.isInstancedMesh) o.dispose();
    });
    this.net.clear();
    (this.mats || []).forEach((m) => m.dispose());
  }

  build({ twine, mesh, material, sport }) {
    this.clearNet();
    const look = SPORT_LOOK[sport] || SPORT_LOOK.Football;
    const yarn = YARNS[material] || YARNS.parachute;
    const r = twine / 20;
    const m = mesh / 10;
    const cols = Math.max(3, Math.round(PANEL_W / m));
    const rows = Math.max(2, Math.round(PANEL_H / m));
    const w = cols * m, h = rows * m;
    this.size = { cols, rows, w, h, m };

    const cord = new THREE.MeshStandardMaterial({ color: look.color, roughness: yarn.roughness, ...this.yarn(material) });
    const rope = new THREE.MeshStandardMaterial({ color: look.border || look.color, roughness: 0.7, ...this.yarn('parachute') });
    const lash = new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.6, ...this.yarn('parachute') });
    this.mats = [cord, rope, lash];

    // Net nodes. Edge nodes are tied to the border rope, the rest hang free.
    const count = (cols + 1) * (rows + 1);
    const id = (c, y) => y * (cols + 1) + c;
    this.p = new Float32Array(count * 3);
    this.free = new Uint8Array(count);
    for (let y = 0; y <= rows; y++) {
      for (let c = 0; c <= cols; c++) {
        const i = id(c, y);
        const edge = c === 0 || y === 0 || c === cols || y === rows;
        this.free[i] = edge ? 0 : 1;
        this.p[i * 3] = c * m - w / 2;
        this.p[i * 3 + 1] = h / 2 - y * m;
        this.p[i * 3 + 2] = edge ? 0 : Math.sin((c / cols) * Math.PI) * Math.sin((y / rows) * Math.PI) * 1.5 + Math.random() * 0.3;
      }
    }
    this.old = this.p.slice();
    this.links = [];
    for (let y = 0; y <= rows; y++) {
      for (let c = 0; c <= cols; c++) {
        // Hand-tied meshes are never all exactly the same length
        const rest = () => m * (SLACK + (Math.random() - 0.5) * 0.025);
        if (c < cols && y > 0 && y < rows) this.links.push([id(c, y), id(c + 1, y), rest()]);
        if (y < rows && c > 0 && c < cols) this.links.push([id(c, y), id(c, y + 1), rest()]);
      }
    }

    const paths = [];
    for (let y = 1; y < rows; y++) paths.push(Array.from({ length: cols + 1 }, (_, c) => id(c, y)));
    for (let c = 1; c < cols; c++) paths.push(Array.from({ length: rows + 1 }, (_, y) => id(c, y)));
    const fine = cols * rows > 150;
    this.cords = new Cords(paths, fine ? 4 : 10, fine ? 7 : 10, r, cord);
    this.net.add(this.cords.mesh);

    this.inner = [];
    for (let y = 1; y < rows; y++) for (let c = 1; c < cols; c++) this.inner.push([id(c, y), id(c - 1, y), id(c + 1, y), id(c, y - 1), id(c, y + 1)]);
    this.r = r;
    this.knots = new THREE.InstancedMesh(look.knotted ? knotGeometry(!fine) : jointGeometry(), cord, this.inner.length);
    this.knots.castShadow = this.knots.receiveShadow = true;
    this.knots.frustumCulled = false;
    this.net.add(this.knots);

    const add = (geometry, mat) => {
      const o = new THREE.Mesh(geometry, mat);
      o.castShadow = o.receiveShadow = true;
      this.net.add(o);
      return o;
    };
    const instances = (geometry, mat, spots) => {
      const o = new THREE.InstancedMesh(geometry, mat, spots.length);
      const dummy = new THREE.Object3D();
      spots.forEach(([x, y, turn], i) => {
        dummy.position.set(x, y, 0);
        dummy.rotation.z = turn;
        dummy.updateMatrix();
        o.setMatrixAt(i, dummy.matrix);
      });
      o.castShadow = o.receiveShadow = true;
      this.net.add(o);
    };

    // Border rope, and the twine that ties every edge mesh to it
    const ropeGeometry = new THREE.TubeGeometry(roundedLoop(w, h, 0.9), 400, ROPE_R, 10, true);
    const uv = ropeGeometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i) * Math.round((2 * (w + h)) / (ROPE_R * 9)));
    add(ropeGeometry, rope);
    const ties = [];
    for (let c = 1; c < cols; c++) ties.push([c * m - w / 2, h / 2, 0], [c * m - w / 2, -h / 2, Math.PI]);
    for (let y = 1; y < rows; y++) ties.push([-w / 2, h / 2 - y * m, Math.PI / 2], [w / 2, h / 2 - y * m, -Math.PI / 2]);
    instances(lashingGeometry(ROPE_R + r * 0.8, ROPE_R + r * 0.8, 0, r, 3), cord, ties);

    // Steel frame, with red lashings holding the rope to it
    const gap = ROPE_R + TUBE_R + 0.08;
    const fw = w + gap * 2, fh = h + gap * 2;
    add(new THREE.TubeGeometry(roundedLoop(fw, fh, 3), 400, TUBE_R, 20, true), this.steel);
    const lashes = [];
    const nx = Math.max(2, Math.round(w / 12)), ny = Math.max(2, Math.round(h / 12));
    for (let i = 0; i < nx; i++) { const x = ((i + 0.5) / nx - 0.5) * w; lashes.push([x, h / 2, 0], [x, -h / 2, Math.PI]); }
    for (let i = 0; i < ny; i++) { const y = ((i + 0.5) / ny - 0.5) * h; lashes.push([-w / 2, y, Math.PI / 2], [w / 2, y, -Math.PI / 2]); }
    const reach = (ROPE_R * 2 + TUBE_R * 2 + 0.08) / 2;
    instances(lashingGeometry(reach + 0.14, TUBE_R + 0.14, reach - ROPE_R, 0.15, 5), lash, lashes);

    this.outer = { w: fw + TUBE_R * 2, h: fh + TUBE_R * 2 };
    // Let the net fall into its hang before it is first shown
    for (let i = 0; i < (fine ? 90 : 200); i++) this.step(1 / 60);
    this.refresh();
    this.dirty = true;
  }

  step(dt) {
    const { p, old, free, links, pointer } = this;
    this.time += dt;
    const g = -260 * dt * dt;
    const breeze = this.calm ? 9 : 9 + 9 * Math.sin(this.time * 0.7) + 5 * Math.sin(this.time * 1.9);
    for (let i = 0; i < free.length; i++) {
      if (!free[i]) continue;
      const o = i * 3;
      const gust = breeze * (0.7 + 0.3 * Math.sin(p[o] * 0.12 + this.time * 1.3)) * dt * dt;
      for (let e = 0; e < 3; e++) {
        const v = (p[o + e] - old[o + e]) * 0.975;
        old[o + e] = p[o + e];
        p[o + e] += v + (e === 1 ? g : e === 2 ? gust * 6 : 0);
      }
      if (pointer) {
        const d = Math.hypot(p[o] - pointer.x, p[o + 1] - pointer.y);
        if (d < 9) p[o + 2] -= smooth(1 - d / 9) * 0.22;
      }
      if (p[o + 2] < -5.5) p[o + 2] = -5.5; // the wall
    }
    for (let k = 0; k < 14; k++) {
      for (const [a, b, rest] of links) {
        const i = a * 3, j = b * 3;
        const dx = p[j] - p[i], dy = p[j + 1] - p[i + 1], dz = p[j + 2] - p[i + 2];
        const d = Math.hypot(dx, dy, dz);
        // Cord resists stretching but not folding
        const stiff = d > rest ? 1 : 0.12;
        const wa = free[a], wb = free[b];
        if (!(wa + wb)) continue;
        const f = (((d - rest) / d) * stiff) / (wa + wb);
        p[i] += dx * f * wa; p[i + 1] += dy * f * wa; p[i + 2] += dz * f * wa;
        p[j] -= dx * f * wb; p[j + 1] -= dy * f * wb; p[j + 2] -= dz * f * wb;
      }
    }
  }

  refresh() {
    const { p } = this;
    this.cords.update(p);
    const x = new THREE.Vector3(), y = new THREE.Vector3(), z = new THREE.Vector3(), mat = new THREE.Matrix4();
    this.inner.forEach(([i, l, r, u, d], n) => {
      x.set(p[r * 3] - p[l * 3], p[r * 3 + 1] - p[l * 3 + 1], p[r * 3 + 2] - p[l * 3 + 2]).normalize();
      y.set(p[u * 3] - p[d * 3], p[u * 3 + 1] - p[d * 3 + 1], p[u * 3 + 2] - p[d * 3 + 2]);
      z.crossVectors(x, y).normalize();
      y.crossVectors(z, x);
      mat.makeBasis(x, y, z).scale(new THREE.Vector3(this.r, this.r, this.r)).setPosition(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]);
      this.knots.setMatrixAt(n, mat);
    });
    this.knots.instanceMatrix.needsUpdate = true;
  }

  aim() {
    const { camera, zoom, size } = this;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    const far = Math.max((this.outer.h + 5) / 2 / tan, (this.outer.w + 6) / 2 / tan / camera.aspect);
    const near = 15 / 2 / tan / camera.aspect;
    const z = smooth(zoom);
    const dist = Math.exp(Math.log(far) * (1 - z) + Math.log(near) * z);
    // Close-up looks at the knot nearest the middle
    const k = (Math.floor(size.rows / 2) * (size.cols + 1) + Math.floor(size.cols / 2)) * 3;
    const t = new THREE.Vector3(this.p[k], this.p[k + 1], this.p[k + 2]).multiplyScalar(z);
    camera.position.set(t.x + dist * -0.2, t.y + dist * 0.07, t.z + dist * 0.975);
    camera.lookAt(t);
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.dirty = true;
  }

  setPointer(e) {
    if (!e) { this.pointer = null; return; }
    const box = this.container.getBoundingClientRect();
    const at = new THREE.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
    this.raycaster.setFromCamera(at, this.camera);
    this.pointer = this.raycaster.ray.intersectPlane(this.plane, new THREE.Vector3());
  }

  frame = (now) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    if (this.zoom !== this.zoomGoal) {
      const move = this.calm ? 1 : dt * 1.4;
      this.zoom += Math.max(-move, Math.min(move, this.zoomGoal - this.zoom));
      this.dirty = true;
    }
    if (!this.calm) {
      this.owed = Math.min(0.05, (this.owed || 0) + dt);
      while (this.owed >= 1 / 60) { this.step(1 / 60); this.owed -= 1 / 60; this.dirty = true; }
      if (this.dirty) this.refresh();
    }
    if (!this.dirty) return;
    this.dirty = false;
    this.aim();
    this.renderer.render(this.scene, this.camera);
  };

  play(on) {
    cancelAnimationFrame(this.raf);
    this.last = 0;
    if (on) this.raf = requestAnimationFrame(this.frame);
  }

  dispose() {
    this.play(false);
    this.clearNet();
    Object.values(this.yarnCache).forEach((maps) => Object.values(maps).forEach((t) => t.dispose()));
    const wall = this.wall.material;
    [wall.map, wall.normalMap, wall, this.wall.geometry, this.steel, this.envTarget].forEach((o) => o.dispose());
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}

export default function RealNetPreview({ twine, mesh, material, sport, fallback = null }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [closeUp, setCloseUp] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;
    let net;
    try {
      net = new NetScene(container);
    } catch {
      setFailed(true); // no WebGL on this device
      return undefined;
    }
    sceneRef.current = net;
    net.resize();
    const sizes = new ResizeObserver(() => net.resize());
    sizes.observe(container);
    // Only draw while the preview is on screen
    const seen = new IntersectionObserver(([entry]) => net.play(entry.isIntersecting), { rootMargin: '100px' });
    seen.observe(container);
    return () => {
      sizes.disconnect();
      seen.disconnect();
      net.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.build({ twine, mesh, material, sport });
  }, [twine, mesh, material, sport]);

  useEffect(() => {
    if (sceneRef.current) sceneRef.current.zoomGoal = closeUp ? 1 : 0;
  }, [closeUp]);

  if (failed) return fallback;

  return (
    <div className="w-full">
      <div
        ref={mountRef}
        role="img"
        aria-label={`${sport} net in ${material}, ${twine}mm twine with ${mesh}mm mesh`}
        className="w-full aspect-[4/3] overflow-hidden rounded-xl bg-neutral-800"
        onPointerMove={(e) => sceneRef.current?.setPointer(e)}
        onPointerLeave={() => sceneRef.current?.setPointer(null)}
      />
      <button
        type="button"
        onClick={() => setCloseUp(!closeUp)}
        className="mx-auto mt-4 block rounded-xl border border-white/10 bg-neutral-800/60 px-4 py-2.5 text-xs font-bold text-neutral-300 hover:border-neutral-600 hover:text-white hover:bg-neutral-800 transition-all cursor-pointer"
      >
        {closeUp ? 'See full net' : 'See close-up'}
      </button>
    </div>
  );
}
