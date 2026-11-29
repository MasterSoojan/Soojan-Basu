/** @jsxImportSource react */
import { useEffect, useRef } from "react";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulseOffset: number;
};

/**
 * Interactive cursor-reactive circuit/neural topology canvas rendered behind the Hero.
 * Respects prefers-reduced-motion and adapts automatically to light/dark theme tokens.
 */
export function ReactiveTopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let rafId = 0;
    let nodes: NodePoint[] = [];

    function seedNodes(nextW: number, nextH: number) {
      const count = nextW < 640 ? 22 : 40;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: ((idx * 137.5) % nextW) + (Math.random() - 0.5) * 40,
        y: ((idx * 89.3) % nextH) + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: idx % 5 === 0 ? 2.6 : 1.7,
        pulseOffset: idx * 0.45,
      }));
    }

    function resize() {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context?.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes(width, height);
    }

    function getColors() {
      const isLight = document.documentElement.dataset.theme === "light";
      return isLight
        ? {
            line: "rgba(12, 98, 122, 0.16)",
            node: "rgba(12, 98, 122, 0.42)",
            signal: "rgba(180, 59, 9, 0.72)",
            cursorLink: "rgba(29, 78, 216, 0.34)",
          }
        : {
            line: "rgba(34, 211, 238, 0.16)",
            node: "rgba(34, 211, 238, 0.5)",
            signal: "rgba(251, 146, 60, 0.85)",
            cursorLink: "rgba(96, 165, 250, 0.42)",
          };
    }

    function drawFrame(timeMs: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const colors = getColors();
      const reduced = motionQuery.matches;
      const maxDist = width < 640 ? 115 : 155;

      for (const node of nodes) {
        if (!reduced) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 12 || node.x > width - 12) node.vx *= -1;
          if (node.y < 12 || node.y > height - 12) node.vy *= -1;

          if (pointer.active) {
            const dx = node.x - pointer.x;
            const dy = node.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 4 && dist < 130) {
              const force = (130 - dist) / 130;
              node.x += (dx / dist) * force * 0.75;
              node.y += (dy / dist) * force * 0.75;
            }
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = 1 - dist / maxDist;
            context.strokeStyle = colors.line;
            context.globalAlpha = alpha * 0.9;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();

            if (!reduced && (i + j) % 7 === 0) {
              const t = ((timeMs * 0.00055 + a.pulseOffset) % 1 + 1) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              context.fillStyle = colors.signal;
              context.globalAlpha = alpha * 0.9;
              context.beginPath();
              context.arc(px, py, 1.6, 0, Math.PI * 2);
              context.fill();
            }
          }
        }

        if (pointer.active && !reduced) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pDist < 170) {
            context.strokeStyle = colors.cursorLink;
            context.globalAlpha = (1 - pDist / 170) * 0.85;
            context.lineWidth = 1.2;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(pointer.x, pointer.y);
            context.stroke();
          }
        }
      }

      context.globalAlpha = 1;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        context.fillStyle = i % 6 === 0 ? colors.signal : colors.node;
        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fill();
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    resize();
    drawFrame(0);

    const parent = canvas.parentElement?.parentElement;
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    const themeObserver = new MutationObserver(() => {
      if (motionQuery.matches) drawFrame(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div className="hero-canvas-layer" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
