import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ─────────────────────────────────────────────────────────────────────────────
   IT / Software Developer Professional Background
   ─ Deep navy scene
   ─ Animated circuit-board grid (glowing orthogonal lines + nodes)
   ─ Floating code binary / hex particles
   ─ Slow-rotating server/chip wireframe at center
   ─ Soft terminal-green + electric-cyan color palette
   ─ Mouse parallax camera drift
───────────────────────────────────────────────────────────────────────────── */

export default function ThreeBackground({ mouseRef }) {
  const el = useRef(null);

  useEffect(() => {
    const div = el.current;
    if (!div) return;

    const W = div.clientWidth, H = div.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050A14, 1);
    div.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050A14, 0.048);

    const cam = new THREE.PerspectiveCamera(55, W / H, 0.1, 120);
    cam.position.set(0, 0, 9);

    // ── Color constants ──────────────────────────────────────────────────────
    const CYN = 0x00D4FF;  // electric cyan
    const GRN = 0x00FF88;  // terminal green
    const BLU = 0x1A6FFF;  // royal blue
    const DIM = 0x0A1628;  // dark navy for grid

    // ── 1. Infinite circuit grid (XY plane, orthogonal lines) ────────────────
    {
      const gridMat = new THREE.LineBasicMaterial({
        color: 0x0D2040, transparent: true, opacity: 0.55,
      });
      const pts = [];
      const RANGE = 40, STEP = 1.8;
      for (let x = -RANGE; x <= RANGE; x += STEP) {
        pts.push(new THREE.Vector3(x, -RANGE, -6));
        pts.push(new THREE.Vector3(x,  RANGE, -6));
      }
      for (let y = -RANGE; y <= RANGE; y += STEP) {
        pts.push(new THREE.Vector3(-RANGE, y, -6));
        pts.push(new THREE.Vector3( RANGE, y, -6));
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      scene.add(new THREE.LineSegments(g, gridMat));
    }

    // ── 2. Circuit trace paths (bright glowing orthogonal traces) ────────────
    const traceMeshes = [];
    {
      const traceDefs = [
        // [startX, startY, z, segments-array, color, opacity]
        { sx: -8, sy:  2, z: -4, segs: [[4,0],[0,-3],[6,0],[0,2],[-2,0],[0,4]],  col: CYN, op: 0.32 },
        { sx:  3, sy: -3, z: -4, segs: [[-5,0],[0,4],[3,0],[0,-2],[4,0]],        col: GRN, op: 0.28 },
        { sx: -5, sy: -4, z: -5, segs: [[8,0],[0,2],[-3,0],[0,5],[2,0]],         col: BLU, op: 0.22 },
        { sx:  6, sy:  4, z: -4, segs: [[-4,0],[0,-5],[6,0],[0,3],[-3,0]],       col: CYN, op: 0.25 },
        { sx: -2, sy:  5, z: -5, segs: [[5,0],[0,-3],[-2,0],[0,-4],[4,0]],       col: GRN, op: 0.20 },
      ];

      traceDefs.forEach(def => {
        const pts = [new THREE.Vector3(def.sx, def.sy, def.z)];
        let cx = def.sx, cy = def.sy;
        def.segs.forEach(([dx, dy]) => { cx += dx; cy += dy; pts.push(new THREE.Vector3(cx, cy, def.z)); });
        const g = new THREE.BufferGeometry().setFromPoints(pts);
        const m = new THREE.Line(g, new THREE.LineBasicMaterial({ color: def.col, transparent: true, opacity: def.op }));
        scene.add(m);
        traceMeshes.push({ mesh: m, baseOp: def.op });
      });
    }

    // ── 3. Circuit nodes (glowing dots at intersections) ────────────────────
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);
    const nodeDefs = [
      [-8,2,-4,CYN,0.7], [-4,2,-4,CYN,0.5], [-4,-1,-4,CYN,0.6], [2,-1,-4,CYN,0.4],
      [2,1,-4,GRN,0.7],  [5,1,-4,GRN,0.5],  [5,3,-4,GRN,0.6],   [3,-3,-4,GRN,0.5],
      [-2,-3,-5,BLU,0.6],[-2,1,-5,BLU,0.5], [2,1,-5,BLU,0.4],   [6,4,-4,CYN,0.6],
      [2,4,-4,CYN,0.5],  [2,-1,-4,CYN,0.4], [-2,5,-5,GRN,0.5],  [3,5,-5,GRN,0.6],
    ];
    nodeDefs.forEach(([x,y,z,col,sz]) => {
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(sz * 0.06, 8),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.75 })
      );
      m.position.set(x, y, z);
      nodeGroup.add(m);
    });

    // ── 4. Floating binary / hex particles ──────────────────────────────────
    const N_PARTICLES = 900;
    const pPos   = new Float32Array(N_PARTICLES * 3);
    const pColor = new Float32Array(N_PARTICLES * 3);
    const pSpeeds = new Float32Array(N_PARTICLES);

    for (let i = 0; i < N_PARTICLES; i++) {
      pPos[i*3]   = (Math.random() - 0.5) * 30;
      pPos[i*3+1] = (Math.random() - 0.5) * 20;
      pPos[i*3+2] = -2 - Math.random() * 8;
      pSpeeds[i]  = 0.005 + Math.random() * 0.018;

      // Alternate cyan / green / blue tones
      const t = i % 3;
      if (t === 0) { pColor[i*3]=0.0; pColor[i*3+1]=0.83; pColor[i*3+2]=1.0;  }
      else if (t === 1) { pColor[i*3]=0.0; pColor[i*3+1]=1.0; pColor[i*3+2]=0.53; }
      else              { pColor[i*3]=0.10; pColor[i*3+1]=0.43; pColor[i*3+2]=1.0; }
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute("color",    new THREE.BufferAttribute(pColor, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
      size: 0.045, vertexColors: true, transparent: true, opacity: 0.55,
      sizeAttenuation: true,
    }));
    scene.add(particles);

    // ── 5. Central chip / server wireframe ───────────────────────────────────
    // Outer chassis box
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 2.4, 0.28),
      new THREE.MeshBasicMaterial({ color: CYN, wireframe: true, transparent: true, opacity: 0.18 })
    );
    scene.add(chassis);

    // Inner core sphere (pulsing)
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.72, 1),
      new THREE.MeshBasicMaterial({ color: CYN, wireframe: true, transparent: true, opacity: 0.30 })
    );
    scene.add(core);

    // Outer orbit ring
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.012, 6, 80),
      new THREE.MeshBasicMaterial({ color: CYN, transparent: true, opacity: 0.35 })
    );
    ring1.rotation.x = Math.PI / 2;
    scene.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.008, 6, 80),
      new THREE.MeshBasicMaterial({ color: GRN, transparent: true, opacity: 0.22 })
    );
    ring2.rotation.x = 0.6;
    ring2.rotation.y = 0.4;
    scene.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.006, 6, 80),
      new THREE.MeshBasicMaterial({ color: BLU, transparent: true, opacity: 0.18 })
    );
    ring3.rotation.x = -0.8;
    ring3.rotation.z = 0.5;
    scene.add(ring3);

    // Small orbiting data cubes
    const orbiters = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.08, 0.08),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? CYN : GRN,
          wireframe: true, transparent: true, opacity: 0.7,
        })
      );
      m.userData = { angle, radius: 1.55, speed: 0.008 + i * 0.001 };
      scene.add(m);
      orbiters.push(m);
    }

    // ── 6. Data stream lines (vertical falling streaks) ─────────────────────
    const streamLines = [];
    for (let i = 0; i < 14; i++) {
      const x = -12 + Math.random() * 24;
      const z = -3 - Math.random() * 5;
      const len = 0.4 + Math.random() * 1.2;
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, -len, 0),
      ]);
      const col = i % 3 === 0 ? CYN : (i % 3 === 1 ? GRN : BLU);
      const m = new THREE.Line(g, new THREE.LineBasicMaterial({
        color: col, transparent: true, opacity: 0.25 + Math.random() * 0.2,
      }));
      m.position.set(x, 8 + Math.random() * 8, z);
      m.userData = { speed: 0.04 + Math.random() * 0.06, resetY: 8 + Math.random() * 8 };
      scene.add(m);
      streamLines.push(m);
    }

    // ── Animate ─────────────────────────────────────────────────────────────
    let raf, t = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      t += 0.007;

      // Particles drift downward, reset to top
      for (let i = 0; i < N_PARTICLES; i++) {
        pPos[i*3+1] -= pSpeeds[i];
        if (pPos[i*3+1] < -10) pPos[i*3+1] = 10;
      }
      pGeo.attributes.position.needsUpdate = true;

      // Circuit trace pulse (opacity oscillation)
      traceMeshes.forEach((item, i) => {
        item.mesh.material.opacity = item.baseOp + Math.sin(t * 1.2 + i * 1.1) * 0.12;
      });

      // Node pulse
      nodeGroup.children.forEach((n, i) => {
        n.material.opacity = 0.45 + Math.sin(t * 2.0 + i * 0.7) * 0.3;
      });

      // Central chip rotation
      chassis.rotation.z += 0.003;
      core.rotation.y    += 0.012;
      core.rotation.z    += 0.007;

      // Pulsing core scale
      const s = 1 + Math.sin(t * 2.8) * 0.06;
      core.scale.set(s, s, s);

      // Orbiting rings
      ring1.rotation.z += 0.006;
      ring2.rotation.y += 0.005;
      ring2.rotation.z += 0.002;
      ring3.rotation.x += 0.004;
      ring3.rotation.z -= 0.003;

      // Orbiting cubes
      orbiters.forEach(orb => {
        orb.userData.angle += orb.userData.speed;
        orb.position.x = Math.cos(orb.userData.angle) * orb.userData.radius;
        orb.position.y = Math.sin(orb.userData.angle) * orb.userData.radius * 0.3;
        orb.rotation.y += 0.04;
        orb.rotation.x += 0.03;
      });

      // Data stream fall
      streamLines.forEach(sl => {
        sl.position.y -= sl.userData.speed;
        if (sl.position.y < -10) sl.position.y = sl.userData.resetY;
      });

      // Mouse parallax
      const mx = mouseRef.current.x, my = mouseRef.current.y;
      cam.position.x += ((mx - 0.5) * 1.2 - cam.position.x) * 0.018;
      cam.position.y += (-(my - 0.5) * 1.0 - cam.position.y) * 0.018;
      cam.lookAt(0, 0, 0);

      renderer.render(scene, cam);
    };
    animate();

    const onR = () => {
      const nw = div.clientWidth, nh = div.clientHeight;
      cam.aspect = nw / nh;
      cam.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onR);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onR);
      if (div.contains(renderer.domElement)) div.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={el}
      style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "linear-gradient(160deg,#050A14 0%,#071020 40%,#060C1A 70%,#050A14 100%)",
      }}
    />
  );
}
