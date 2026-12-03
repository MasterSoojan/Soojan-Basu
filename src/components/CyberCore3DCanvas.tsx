/** @jsxImportSource react */
import { useEffect, useRef } from "react";

type Vec3 = { x: number; y: number; z: number; kind: "neural" | "hw" };

function buildLattice(): { points: Vec3[]; edges: [number, number][] } {
  const points: Vec3[] = [];
  const neuralCount = 42;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < neuralCount; i++) {
    const y = 1 - (i / (neuralCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * r * 0.72,
      y: y * 0.72,
      z: Math.sin(theta) * r * 0.72,
      kind: "neural",
    });
  }

  const hwStart = points.length;
  const hwCount = 18;
  for (let i = 0; i < hwCount; i++) {
    const a = (i / hwCount) * Math.PI * 2;
    const tilt = 0.44;
    const rx = Math.cos(a) * 1.18;
    const rz = Math.sin(a) * 1.18;
    points.push({
      x: rx,
      y: rz * Math.sin(tilt),
      z: rz * Math.cos(tilt),
      kind: "hw",
    });
  }

  const edges: [number, number][] = [];
  for (let i = 0; i < neuralCount; i++) {
    for (let j = i + 1; j < neuralCount; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dz = points[i].z - points[j].z;
      if (Math.hypot(dx, dy, dz) < 0.62) edges.push([i, j]);
    }
  }

  for (let i = 0; i < hwCount; i++) {
    edges.push([hwStart + i, hwStart + ((i + 1) % hwCount)]);
    if (i % 3 === 0) edges.push([hwStart + i, (i * 3) % neuralCount]);
  }

  return { points, edges };
}

const lattice = buildLattice();

/**
 * Interactive 3D perspective neural + PCB hardware lattice rendered into
 * the Hero topology backdrop; responds smoothly to pointer movement.
 */
export function CyberCore3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rot = { yaw: 0.45, pitch: 0.25, targetPitch: 0.25 };
    let raf = 0;

    function project(p: Vec3, yaw: number, pitch: number, w: number, h: number) {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;

      const scale = Math.min(w, h) * 0.44;
      const fov = 2.9 / (2.9 + z2);
      const cx = w < 720 ? w * 0.5 : w * 0.42;
      return {
        sx: cx + x1 * scale * fov,
        sy: h * 0.5 + y2 * scale * fov,
        z: z2,
        fov,
        kind: p.kind,
      };
    }

    function render(timeMs: number) {
      if (!canvas || !canvas.parentElement || !ctx) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(240, rect.width);
      const h = Math.max(220, rect.height);

      if (canvas.width !== Math.floor(w * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!motionQuery.matches) {
        rot.yaw += 0.0052;
        rot.pitch += (rot.targetPitch - rot.pitch) * 0.04;
      }

      const isLight = document.documentElement.dataset.theme === "light";
      const neuralColor = isLight
        ? "rgba(12, 98, 122, 0.36)"
        : "rgba(34, 211, 238, 0.34)";
      const hwColor = isLight
        ? "rgba(180, 59, 9, 0.44)"
        : "rgba(251, 146, 60, 0.48)";
      const pulseColor = isLight ? "#047857" : "#34d399";

      const projected = lattice.points.map((pt) =>
        project(pt, rot.yaw, rot.pitch, w, h),
      );

      for (let eIdx = 0; eIdx < lattice.edges.length; eIdx++) {
        const [aIdx, bIdx] = lattice.edges[eIdx];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const isHwEdge = a.kind === "hw" || b.kind === "hw";
        ctx.globalAlpha = Math.max(0.18, Math.min(0.85, (a.fov + b.fov) * 0.42));
        ctx.strokeStyle = isHwEdge ? hwColor : neuralColor;
        ctx.lineWidth = isHwEdge ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        if (!motionQuery.matches && eIdx % 9 === 0) {
          const t = ((timeMs * 0.0007 + eIdx * 0.2) % 1 + 1) % 1;
          ctx.fillStyle = pulseColor;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.arc(
            a.sx + (b.sx - a.sx) * t,
            a.sy + (b.sy - a.sy) * t,
            2,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }

      const sorted = projected
        .map((pt, idx) => ({ ...pt, idx }))
        .sort((a, b) => b.z - a.z);

      for (const node of sorted) {
        ctx.globalAlpha = Math.max(0.28, Math.min(0.95, node.fov * 0.85));
        ctx.fillStyle = node.kind === "hw" ? hwColor : neuralColor;
        const r = (node.kind === "hw" ? 3.5 : 2.5) * node.fov;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!motionQuery.matches) {
        raf = window.requestAnimationFrame(render);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      rot.targetPitch = 0.25 + ny * 0.7;
    }

    const parent = canvas.parentElement?.parentElement;
    parent?.addEventListener("pointermove", onPointerMove);
    const onResize = () => {
      if (motionQuery.matches) render(0);
    };
    window.addEventListener("resize", onResize);

    const themeObserver = new MutationObserver(() => {
      if (motionQuery.matches) render(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    render(0);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      parent?.removeEventListener("pointermove", onPointerMove);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div className="hero-canvas-layer" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
