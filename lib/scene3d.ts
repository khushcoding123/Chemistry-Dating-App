/* Client-only WebGL scene builder. Loaded with dynamic import() so three.js stays out of the main bundle. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { Model } from "@/data/models";
import { SHELLS } from "@/data/models";

/** CPK-inspired element colors, tuned for the Chemistry Match palette. */
const COLOR: Record<string, number> = {
  Li: 0x9d6ad8, Ag: 0xc0c4d0, Br: 0xa1352a, I: 0x6b2f8f, Si: 0xc9a46b, He: 0xd9c9ff,
  H: 0xf4f1ea, C: 0x33313b, N: 0x2a5fae, O: 0xd8322e, F: 0x5db36a, Cl: 0x2f9e57,
  Na: 0x7a5cc4, K: 0x8b4fc0, Mg: 0x3f8f6a, Ca: 0x6c8f3a, Al: 0xa9a9b8, Cu: 0xc8743c,
  Fe: 0x9c5a3c, Zn: 0x8c93a8, S: 0xe2c13a, P: 0xe58a2e, B: 0xe3a07a, Ne: 0x9aa0c8, Ar: 0x9aa0c8,
};
/** Display radii (Å): ball-and-stick ≈ 0.3 × covalent scale; space-filling = van der Waals. */
const VDW: Record<string, number> = { H: 1.1, C: 1.7, N: 1.55, O: 1.52, F: 1.47, Cl: 1.75, S: 1.8, P: 1.8, B: 1.92 };
/** Ionic radii (Å) for lattices (Shannon, 6-coordinate). */
const IONIC: Record<string, number> = { Li: 0.76, Ag: 1.15, Br: 1.96, I: 2.2, Na: 1.02, K: 1.38, Mg: 0.72, Ca: 1.0, Al: 0.54, Fe: 0.65, Cu: 0.73, Zn: 0.74, Cl: 1.81, F: 1.33, O: 1.4, S: 1.84, N: 1.46, P: 2.12 };

export type Style = "ball" | "space";
export type Handle = {
  reset(): void;
  zoom(f: number): void;
  rotate(rad: number): void;
  setStyle(s: Style): void;
  setMotion(on: boolean): void;
  setVisible(v: boolean): void;
  dispose(): void;
};
export type Opts = {
  reduced: boolean;
  onPick?: (info: string | null) => void;
  transparent?: boolean;
};

function label(text: string, color = "#1c1433", bg = "rgba(255,255,255,0.92)") {
  const c = document.createElement("canvas"),
    s = 128;
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.beginPath();
  g.arc(s / 2, s / 2, s / 2 - 4, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = color;
  g.font = `800 ${text.length > 3 ? 40 : 56}px system-ui, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, s / 2, s / 2 + 3);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  sp.renderOrder = 10;
  return sp;
}
const chargeText = (q: number) => (q > 0 ? (q > 1 ? q : "") + "+" : (q < -1 ? -q : "") + "−");

export function mountModel(host: HTMLElement, model: Model | { shell: string; counts?: number[] }, opts: Opts): Handle {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(35, 1, 0.1, 400),
    root = new THREE.Group();
  scene.add(root);
  // Studio lighting: soft sky fill, warm key, cool rim.
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a2f4a, 1.4));
  const key = new THREE.DirectionalLight(0xfff1e0, 2.6);
  key.position.set(5, 8, 7);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb6ff, 1.2);
  rim.position.set(-6, -2, -6);
  scene.add(rim);

  const geos: THREE.BufferGeometry[] = [],
    mats: THREE.Material[] = [],
    texs: THREE.Texture[] = [];
  const sphere = new THREE.SphereGeometry(1, 32, 20),
    lowSphere = new THREE.SphereGeometry(1, 16, 10);
  geos.push(sphere, lowSphere);
  const matFor = new Map<string, THREE.MeshStandardMaterial>();
  const mat = (el: string, opts2: Partial<THREE.MeshStandardMaterialParameters> = {}) => {
    const k = el + JSON.stringify(opts2);
    if (!matFor.has(k)) {
      const m = new THREE.MeshStandardMaterial({ color: COLOR[el] ?? 0x8a8ca3, roughness: 0.38, metalness: el === "Cu" ? 0.55 : 0.05, ...opts2 });
      matFor.set(k, m);
      mats.push(m);
    }
    return matFor.get(k)!;
  };

  let animate: ((t: number) => void) | null = null;
  let ballGroup = new THREE.Group(),
    spaceGroup = new THREE.Group();
  root.add(ballGroup, spaceGroup);
  spaceGroup.visible = false;
  let radius = 4;
  let pickable: THREE.InstancedMesh[] = [];
  let pickInfo: (mesh: THREE.InstancedMesh, id: number) => string | null = () => null;
  let selectDefault: () => string | null = () => null;

  if ("shell" in model) {
    // Simplified shell model for one element.
    const shells = model.counts ?? SHELLS[model.shell] ?? [1];
    const nucleus = new THREE.Mesh(sphere, mat("nuc", { color: 0x1c1433, roughness: 0.5 }));
    nucleus.scale.setScalar(0.55);
    ballGroup.add(nucleus);
    const tag = label(model.shell, "#ffffff", "rgba(28,20,51,0)");
    tag.scale.setScalar(0.9);
    ballGroup.add(tag);
    texs.push((tag.material as THREE.SpriteMaterial).map!);
    const eGeo = sphere,
      eIn = mat("ein", { color: 0xffffff, roughness: 0.3 }),
      eOut = mat("eout", { color: 0xffd23f, emissive: 0x7a5a00, roughness: 0.25 });
    const spinners: [THREE.Group, number][] = [];
    shells.forEach((n, i) => {
      const r = 1.2 + i * 0.75,
        g = new THREE.Group(),
        outer = i === shells.length - 1;
      const ringGeo = new THREE.TorusGeometry(r, outer ? 0.025 : 0.014, 8, 120);
      geos.push(ringGeo);
      const ring = new THREE.Mesh(ringGeo, mat("ring" + outer, { color: outer ? 0xffffff : 0xc9c3dc, roughness: 0.6, transparent: true, opacity: outer ? 0.95 : 0.6 }));
      g.add(ring);
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2,
          e = new THREE.Mesh(eGeo, outer ? eOut : eIn);
        e.scale.setScalar(outer ? 0.14 : 0.09);
        e.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        g.add(e);
      }
      g.rotation.x = -0.32;
      ballGroup.add(g);
      spinners.push([g, 0.25 / (i + 1)]);
      radius = r + 0.4;
    });
    animate = (dt) => spinners.forEach(([g, w]) => (g.rotation.z += w * dt));
  } else {
    const m = model;
    const ext = m.kind !== "molecule";
    // Bounding radius
    radius = Math.max(1.2, ...m.atoms.map((a) => Math.hypot(...a.p))) + (ext ? 1.6 : 1.2);
    if (!ext) {
      m.atoms.forEach((a) => {
        const ball = new THREE.Mesh(sphere, mat(a.el));
        ball.scale.setScalar(a.el === "H" ? 0.26 : 0.36);
        ball.position.set(...a.p);
        ballGroup.add(ball);
        const big = new THREE.Mesh(sphere, mat(a.el));
        big.scale.setScalar((VDW[a.el] ?? 1.6) * 0.85);
        big.position.set(...a.p);
        spaceGroup.add(big);
        const t = label(a.el);
        t.scale.setScalar(0.34);
        t.position.set(a.p[0] + (a.el === "H" ? 0 : 0.42), a.p[1] + (a.el === "H" ? 0.42 : 0.5), a.p[2] + 0.2);
        ballGroup.add(t);
        texs.push((t.material as THREE.SpriteMaterial).map!);
      });
      const cyl = new THREE.CylinderGeometry(0.07, 0.07, 1, 16);
      geos.push(cyl);
      const bondMat = mat("bond", { color: 0xe7e2f2, roughness: 0.5 });
      const up = new THREE.Vector3(0, 1, 0);
      m.bonds.forEach(([i, j, order]) => {
        const p = new THREE.Vector3(...m.atoms[i].p),
          q = new THREE.Vector3(...m.atoms[j].p),
          dir = q.clone().sub(p),
          len = dir.length();
        const side = new THREE.Vector3().crossVectors(dir, Math.abs(dir.z) > 0.9 * len ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1)).normalize();
        for (let k = 0; k < order; k++) {
          const off = (k - (order - 1) / 2) * 0.17,
            c = new THREE.Mesh(cyl, bondMat);
          c.scale.set(order > 1 ? 0.7 : 1, len, order > 1 ? 0.7 : 1);
          c.position.copy(p).add(q).multiplyScalar(0.5).addScaledVector(side, off);
          c.quaternion.setFromUnitVectors(up, dir.clone().normalize());
          ballGroup.add(c);
        }
      });
      // Lone pairs: two small dots per pair, pointing away from the atom's bonds (schematic).
      const lpMat = mat("lp", { color: 0xffd23f, emissive: 0x6b4d00, roughness: 0.3 });
      Object.entries(m.lonePairs ?? {}).forEach(([idx, n]) => {
        const i = +idx,
          a = new THREE.Vector3(...m.atoms[i].p);
        const away = new THREE.Vector3();
        m.bonds.forEach(([x, y]) => {
          if (x === i || y === i) away.add(a.clone().sub(new THREE.Vector3(...m.atoms[x === i ? y : x].p)).normalize());
        });
        if (away.length() < 0.01) away.set(0, 1, 0);
        away.normalize();
        const perp = new THREE.Vector3().crossVectors(away, new THREE.Vector3(0, 0, 1));
        if (perp.length() < 0.01) perp.set(0, 1, 0);
        perp.normalize();
        for (let k = 0; k < n; k++) {
          const spread = n === 1 ? 0 : ((k / (n - 1)) - 0.5) * 1.9;
          const d = away.clone().multiplyScalar(Math.cos(spread)).add(perp.clone().multiplyScalar(Math.sin(spread))).normalize();
          // Bent molecules (water): lone pairs point out of the molecular plane, roughly tetrahedral.
          const dirLp =
            n === 2 && m.geometry === "bent"
              ? away.clone().multiplyScalar(0.58).add(new THREE.Vector3(0, 0, k ? 0.82 : -0.82)).normalize()
              : d.normalize();
          const centerLp = a.clone().addScaledVector(dirLp, 0.62);
          const pairSide = new THREE.Vector3().crossVectors(dirLp, perp).normalize();
          for (const s of [-1, 1]) {
            const dot = new THREE.Mesh(sphere, lpMat);
            dot.scale.setScalar(0.09);
            dot.position.copy(centerLp).addScaledVector(pairSide.lengthSq() ? pairSide : perp, s * 0.08);
            ballGroup.add(dot);
          }
        }
      });
    } else {
      // Extended lattice / formula unit: instanced ions, pickable.
      const els = [...new Set(m.atoms.map((a) => a.el))];
      const dummy = new THREE.Object3D();
      els.forEach((el) => {
        const idx = m.atoms.map((a, i) => (a.el === el ? i : -1)).filter((i) => i >= 0);
        const r = m.sea ? 0.5 : (IONIC[el] ?? 1) * (m.kind === "ratio" ? 0.75 : 0.55);
        // Ions use the app's 2D code (cations amber, anions blue) so 2D and 3D agree; metals keep their own color.
        const q = m.atoms[idx[0]].charge ?? 0,
          ionColor = m.sea ? undefined : q > 0 ? 0xf2a93b : 0x2a5fae;
        const inst = new THREE.InstancedMesh(lowSphere, mat(el, { transparent: true, opacity: 1, ...(ionColor ? { color: ionColor } : {}) }), idx.length);
        idx.forEach((ai, k) => {
          dummy.position.set(...m.atoms[ai].p);
          dummy.scale.setScalar(r);
          dummy.updateMatrix();
          inst.setMatrixAt(k, dummy.matrix);
          inst.setColorAt(k, new THREE.Color(0xffffff));
        });
        inst.userData = { idx, el };
        ballGroup.add(inst);
        pickable.push(inst);
        if (m.kind === "ratio")
          idx.forEach((ai) => {
            const a = m.atoms[ai],
              t = label(a.el + chargeText(a.charge ?? 0));
            t.scale.setScalar(0.9);
            t.position.set(a.p[0], a.p[1] + r + 0.5, a.p[2]);
            ballGroup.add(t);
            texs.push((t.material as THREE.SpriteMaterial).map!);
          });
      });
      if (m.kind === "lattice" && !m.sea) {
        // Nearest-neighbor highlighting.
        const nn = Math.min(
          ...m.atoms.slice(1).map((a) => Math.hypot(a.p[0] - m.atoms[0].p[0], a.p[1] - m.atoms[0].p[1], a.p[2] - m.atoms[0].p[2])),
        );
        pickInfo = (mesh, id) => {
          const ai = (mesh.userData.idx as number[])[id],
            a = m.atoms[ai];
          const near = new Set(
            m.atoms.map((b, i) => (Math.abs(Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]) - nn) < 0.05 ? i : -1)).filter((i) => i >= 0),
          );
          pickable.forEach((pm) => {
            (pm.userData.idx as number[]).forEach((bi, k) => {
              pm.setColorAt(k, new THREE.Color(bi === ai || near.has(bi) ? 0xffffff : 0x8f8aa6));
            });
            pm.instanceColor!.needsUpdate = true;
          });
          return `${a.el}${chargeText(a.charge ?? 0)} selected: ${near.size} nearest neighbors, all ${a.charge! > 0 ? "anions" : "cations"}.`;
        };
        // Open with the central ion and its six neighbors already highlighted.
        selectDefault = () => {
          let best = 0,
            bd = Infinity;
          m.atoms.forEach((a, i) => {
            const r = Math.hypot(...a.p);
            if (r < bd) {
              bd = r;
              best = i;
            }
          });
          for (const pm of pickable) {
            const k = (pm.userData.idx as number[]).indexOf(best);
            if (k >= 0) return pickInfo(pm, k);
          }
          return null;
        };
      }
      if (m.sea) {
        const N = 70,
          seaGeo = new THREE.SphereGeometry(0.2, 10, 8);
        geos.push(seaGeo);
        const sea = new THREE.InstancedMesh(seaGeo, mat("sea", { color: 0xd9f1ff, emissive: 0x3d7fb0, roughness: 0.3 }), N);
        const half = Math.max(...m.atoms.map((a) => Math.abs(a.p[0])));
        let seed = 7;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
        const pos = Array.from({ length: N }, () => new THREE.Vector3(rnd() * half, rnd() * half, rnd() * half));
        const vel = pos.map(() => new THREE.Vector3(rnd(), rnd(), rnd()).multiplyScalar(0.9));
        const write = () => {
          pos.forEach((p, k) => {
            dummy.position.copy(p);
            dummy.scale.setScalar(1);
            dummy.updateMatrix();
            sea.setMatrixAt(k, dummy.matrix);
          });
          sea.instanceMatrix.needsUpdate = true;
        };
        write();
        ballGroup.add(sea);
        animate = (dt) => {
          pos.forEach((p, k) => {
            p.addScaledVector(vel[k], dt);
            (["x", "y", "z"] as const).forEach((ax) => {
              if (Math.abs(p[ax]) > half) {
                p[ax] = Math.sign(p[ax]) * half;
                vel[k][ax] *= -1;
              }
            });
          });
          write();
        };
      }
    }
  }

  // Camera
  const isShell = "shell" in model,
    crystal = !isShell && model.kind === "lattice";
  if (crystal) {
    // Narrow field of view reads closer to an orthographic textbook view.
    camera.fov = 22;
    camera.updateProjectionMatrix();
    const ext = Math.max(...model.atoms.map((a) => Math.max(...a.p.map(Math.abs))));
    const box = new THREE.BoxGeometry(ext * 2, ext * 2, ext * 2),
      edges = new THREE.EdgesGeometry(box);
    geos.push(box, edges);
    const lm = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    mats.push(lm);
    ballGroup.add(new THREE.LineSegments(edges, lm));
  }
  const home = isShell
    ? new THREE.Vector3(0, radius * 0.6, radius * 3.5)
    : crystal
      ? new THREE.Vector3(1, 0.75, 1.35).normalize().multiplyScalar(radius * 4.3)
      : new THREE.Vector3(radius * 0.55, radius * 0.45, radius * 2.6);
  camera.position.copy(home);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !opts.reduced;
  controls.enablePan = false;
  controls.minDistance = radius * 0.9;
  controls.maxDistance = radius * 6;
  controls.autoRotate = !opts.reduced && !("shell" in model) ;
  controls.autoRotateSpeed = 0.8;

  let w = 0,
    h = 0;
  const resize = () => {
    const r = host.getBoundingClientRect();
    if (!r.width || !r.height) return;
    w = r.width;
    h = r.height;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wake();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  // Render loop that sleeps when nothing changes, and stops while offscreen.
  let raf = 0,
    visible = true,
    motionOn = !opts.reduced,
    idle = 0,
    last = performance.now();
  // raf: 0 = idle, -1 = inside a frame, >0 = frame scheduled. Only one frame is ever pending.
  const loop = (now: number) => {
    raf = -1;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const moving = controls.update();
    if (animate && motionOn) animate(dt);
    renderer.render(scene, camera);
    idle = moving || (motionOn && (animate || controls.autoRotate)) ? 0 : idle + 1;
    raf = visible && idle < 30 ? requestAnimationFrame(loop) : 0;
  };
  function wake() {
    idle = 0;
    if (raf === 0 && visible) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }
  controls.addEventListener("change", wake);
  controls.addEventListener("start", () => (controls.autoRotate = false));

  // Picking (lattices)
  const ray = new THREE.Raycaster(),
    ndc = new THREE.Vector2();
  let down: [number, number] | null = null;
  const onDown = (e: PointerEvent) => (down = [e.clientX, e.clientY]);
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6 || !pickable.length) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickable, false)[0];
    if (hit && hit.instanceId !== undefined) {
      opts.onPick?.(pickInfo(hit.object as THREE.InstancedMesh, hit.instanceId));
      wake();
    }
  };
  renderer.domElement.addEventListener("pointerdown", onDown);
  renderer.domElement.addEventListener("pointerup", onUp);
  resize();
  const first = selectDefault();
  if (first) queueMicrotask(() => opts.onPick?.(first));

  const handle: Handle = {
    reset() {
      camera.position.copy(home);
      controls.target.set(0, 0, 0);
      opts.onPick?.(selectDefault());
      controls.update();
      wake();
    },
    zoom(f) {
      const d = camera.position.length() * f;
      camera.position.setLength(Math.min(controls.maxDistance, Math.max(controls.minDistance, d)));
      wake();
    },
    rotate(rad) {
      camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), rad);
      camera.lookAt(controls.target);
      wake();
    },
    setStyle(s) {
      ballGroup.visible = s === "ball";
      spaceGroup.visible = s === "space";
      wake();
    },
    setMotion(on) {
      motionOn = on;
      controls.autoRotate = on && !("shell" in model) && controls.autoRotate;
      wake();
    },
    setVisible(v) {
      visible = v;
      if (v) wake();
      else if (raf > 0) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    dispose() {
      if (raf > 0) cancelAnimationFrame(raf);
      visible = false;
      raf = -2;
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      texs.forEach((t) => t.dispose());
      scene.traverse((o) => {
        if (o instanceof THREE.Sprite) o.material.dispose();
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
  return handle;
}
