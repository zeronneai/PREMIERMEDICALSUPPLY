"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Interactive 3D gold medallion (the Premier MedSource mark): a brushed-gold disc with the
 * cross cut through it. Slow float, follows the cursor, drag to spin with inertia.
 * Falls back to the flat logo mark when WebGL is unavailable.
 */
export function Hero3D({ className = "", hint }: { className?: string; hint?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (cancelled) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL: keep the flat fallback
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.92;
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
      camera.position.set(0, 0, 10);

      // --- Medallion geometry: circle with a cross-shaped hole (logo proportions) ---
      const R = 1.6, a = 0.42, L = 1.04, r = 0.07;
      const disc = new THREE.Shape();
      disc.absarc(0, 0, R, 0, Math.PI * 2, false);
      const cross = new THREE.Path();
      // Cross outline with softly rounded outer corners.
      const pts: [number, number][] = [[-a, L], [a, L], [a, a], [L, a], [L, -a], [a, -a], [a, -L], [-a, -L], [-a, -a], [-L, -a], [-L, a], [-a, a]];
      const outer = new Set([0, 1, 3, 4, 6, 7, 9, 10]);
      pts.forEach(([x, y], n) => {
        if (!outer.has(n)) { n === 0 ? cross.moveTo(x, y) : cross.lineTo(x, y); return; }
        const [px, py] = pts[(n + pts.length - 1) % pts.length];
        const [nx, ny] = pts[(n + 1) % pts.length];
        const inX = x + Math.sign(px - x) * r, inY = y + Math.sign(py - y) * r;
        const outX = x + Math.sign(nx - x) * r, outY = y + Math.sign(ny - y) * r;
        n === 0 ? cross.moveTo(inX, inY) : cross.lineTo(inX, inY);
        cross.quadraticCurveTo(x, y, outX, outY);
      });
      cross.closePath();
      disc.holes.push(cross);

      const geo = new THREE.ExtrudeGeometry(disc, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 10, curveSegments: 128 });
      geo.center();

      // Brushed texture: fine horizontal streaks drawn on a canvas.
      const cv = document.createElement("canvas");
      cv.width = cv.height = 512;
      const ctx = cv.getContext("2d")!;
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, 512, 512);
      for (let n = 0; n < 2600; n++) {
        const y = Math.random() * 512, g = 100 + Math.random() * 60;
        ctx.strokeStyle = `rgba(${g},${g},${g},${0.15 + Math.random() * 0.35})`;
        ctx.lineWidth = Math.random() * 1.2;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y + (Math.random() - 0.5) * 2); ctx.stroke();
      }
      const brush = new THREE.CanvasTexture(cv);
      brush.wrapS = brush.wrapT = THREE.RepeatWrapping;
      brush.repeat.set(0.35, 0.35);

      const gold = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#c69a52"),
        metalness: 1,
        roughness: 0.4,
        roughnessMap: brush,
        bumpMap: brush,
        bumpScale: 0.6,
        clearcoat: 0.5,
        clearcoatRoughness: 0.18,
        envMapIntensity: 1.0,
      });
      const medal = new THREE.Mesh(geo, gold);

      // Two hairline orbit rings for depth.
      const ringMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#c9a66b"), metalness: 1, roughness: 0.25, transparent: true, opacity: 0.55 });
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.008, 12, 240), ringMat);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.006, 12, 240), ringMat.clone());
      (ring2.material as import("three").MeshPhysicalMaterial).opacity = 0.3;
      ring1.rotation.set(1.2, 0.2, 0);
      ring2.rotation.set(1.35, -0.35, 0.4);

      const group = new THREE.Group();
      group.add(medal, ring1, ring2);
      scene.add(group);

      const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
      key.position.set(3, 4, 6);
      const rim = new THREE.DirectionalLight(0xffe2b8, 1.4);
      rim.position.set(-5, -2, -3);
      scene.add(key, rim, new THREE.AmbientLight(0xfff6ea, 0.25));

      // --- Interaction ---
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      let spin = -0.35, vel = 0, dragging = false, lastX = 0;
      const onMove = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        pointer.tx = ((e.clientX - b.left) / b.width - 0.5) * 2;
        pointer.ty = ((e.clientY - b.top) / b.height - 0.5) * 2;
        if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; spin += dx * 0.012; vel = dx * 0.012; }
      };
      const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; el.style.cursor = "grabbing"; };
      const onUp = () => { dragging = false; el.style.cursor = "grab"; };
      window.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      el.style.cursor = "grab";

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0, intro = 0, first = true;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        intro = Math.min(1, intro + dt * 0.6);
        const ease = 1 - Math.pow(1 - intro, 3);
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
        if (!dragging) { vel *= 0.95; spin += vel + (reduce ? 0 : dt * 0.22); }
        group.rotation.y = spin + pointer.x * 0.35 + (1 - ease) * -1.6;
        group.rotation.x = pointer.y * 0.22 + (reduce ? 0 : Math.sin(t * 0.6) * 0.05);
        group.position.y = reduce ? 0 : Math.sin(t * 0.9) * 0.07;
        group.scale.setScalar(0.86 + ease * 0.14);
        ring1.rotation.z = t * 0.08;
        ring2.rotation.z = -t * 0.05;
        key.position.x = 3 + pointer.x * 2;
        renderer.render(scene, camera);
        if (first) { first = false; setReady(true); }
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointerdown", onDown);
        geo.dispose(); gold.dispose(); brush.dispose(); ringMat.dispose(); envTex.dispose(); pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => { cancelled = true; cleanup(); };
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Soft floor shadow */}
      <div aria-hidden className="pointer-events-none absolute bottom-[4%] left-1/2 h-[9%] w-[46%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(95,71,37,.28),transparent)] blur-md" />
      {/* Fallback / poster */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/medsource-mark.png" alt="" aria-hidden className={`hero-float pointer-events-none absolute left-1/2 top-1/2 h-[46%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_40px_rgba(95,71,37,.3)] transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} />
      <div ref={host} className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} aria-label="Premier MedSource" role="img" />
      {hint && <p className={`pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.24em] text-muted transition-opacity delay-700 duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>{hint}</p>}
    </div>
  );
}
