"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; z: number; vx: number; vy: number; phase: number };
type Vec3 = [number, number, number];

const LINK_DIST = 140;
const CYAN = "6, 182, 212";
const AMBER = "245, 158, 11";
const TRAIL_LENGTH = 90;

/** Quadcopter wireframe in local space: x right, y up, z forward. */
const ROTORS: Vec3[] = [
  [-1, 0.12, -1],
  [1, 0.12, -1],
  [1, 0.12, 1],
  [-1, 0.12, 1],
];
const BODY: Vec3[] = [
  [-0.34, 0, -0.5],
  [0.34, 0, -0.5],
  [0.34, 0, 0.5],
  [-0.34, 0, 0.5],
];

/** Ambient node network with a small UAV that flies from node to node. */
export function ConstellationScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let nodes: Node[] = [];
    let target = 0;
    let trail: { x: number; y: number }[] = [];
    const pointer = { x: 0, y: 0 };
    const drone = { x: 0, y: 0, vx: 0, vy: 0, yaw: 0 };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = nextWidth * dpr;
      canvas.height = nextHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Mobile browsers resize as the toolbar hides; only reseed on real changes.
      if (nextWidth !== width) {
        const count = Math.round(Math.min(72, Math.max(26, (nextWidth * nextHeight) / 18000)));
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * nextWidth,
          y: Math.random() * nextHeight,
          z: Math.random(),
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          phase: Math.random() * Math.PI * 2,
        }));
        drone.x = nextWidth * 0.52;
        drone.y = nextHeight * 0.2;
        trail = [];
      }
      width = nextWidth;
      height = nextHeight;
      if (reducedMotion.matches) render(0);
    };

    const step = (dt: number) => {
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > width) n.vx = Math.abs(n.vx) * (n.x < 0 ? 1 : -1);
        if (n.y < 0 || n.y > height) n.vy = Math.abs(n.vy) * (n.y < 0 ? 1 : -1);
      }

      const goal = nodes[target];
      const dx = goal.x - drone.x;
      const dy = goal.y - drone.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 24) target = Math.floor(Math.random() * nodes.length);

      const speed = Math.min(1.5, dist * 0.02);
      drone.vx += ((dx / dist) * speed - drone.vx) * 0.03 * dt;
      drone.vy += ((dy / dist) * speed - drone.vy) * 0.03 * dt;
      drone.x += drone.vx * dt;
      drone.y += drone.vy * dt;
      drone.yaw += 0.006 * dt;

      trail.push({ x: drone.x, y: drone.y });
      if (trail.length > TRAIL_LENGTH) trail.shift();
    };

    const drawDrone = (time: number) => {
      const size = width < 640 ? 15 : 24;
      const roll = drone.vx * 0.3;
      const pitch = 0.55 + drone.vy * 0.12;

      const project = ([x, y, z]: Vec3) => {
        const x1 = x * Math.cos(drone.yaw) - z * Math.sin(drone.yaw);
        const z1 = x * Math.sin(drone.yaw) + z * Math.cos(drone.yaw);
        const x2 = x1 * Math.cos(roll) - y * Math.sin(roll);
        const y2 = x1 * Math.sin(roll) + y * Math.cos(roll);
        const y3 = y2 * Math.cos(pitch) - z1 * Math.sin(pitch);
        return [drone.x + x2 * size, drone.y - y3 * size] as const;
      };
      const path = (points: Vec3[], close: boolean) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const [x, y] = project(p);
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        });
        if (close) ctx.closePath();
        ctx.stroke();
      };

      ctx.lineWidth = 1.4;
      ctx.strokeStyle = `rgba(${CYAN}, 0.95)`;
      path([ROTORS[0], ROTORS[2]], false);
      path([ROTORS[1], ROTORS[3]], false);
      path(BODY, true);

      ROTORS.forEach(([rx, ry, rz], i) => {
        const ring = Array.from({ length: 18 }, (_, k): Vec3 => {
          const a = (k / 18) * Math.PI * 2;
          return [rx + Math.cos(a) * 0.55, ry, rz + Math.sin(a) * 0.55];
        });
        ctx.strokeStyle = `rgba(${CYAN}, 0.5)`;
        path(ring, true);

        const spin = time * 0.02 * (i % 2 ? 1 : -1);
        const bx = Math.cos(spin) * 0.5;
        const bz = Math.sin(spin) * 0.5;
        ctx.strokeStyle = `rgba(${AMBER}, 0.95)`;
        path(
          [
            [rx - bx, ry, rz - bz],
            [rx + bx, ry, rz + bz],
          ],
          false,
        );
      });
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const at = (n: Node) => [n.x + pointer.x * n.z, n.y + pointer.y * n.z] as const;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist >= LINK_DIST) continue;
          const strength = 1 - dist / LINK_DIST;
          ctx.strokeStyle = `rgba(${a.z + b.z > 1.2 ? AMBER : CYAN}, ${strength * 0.3})`;
          ctx.lineWidth = 0.6 + strength * 0.8;
          ctx.beginPath();
          ctx.moveTo(...at(a));
          ctx.lineTo(...at(b));
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        const glow = 0.5 + Math.sin(time * 0.0015 + n.phase) * 0.5;
        const [x, y] = at(n);
        const r = 1.2 + n.z * 1.6 + glow * 0.6;
        const color = n.z > 0.6 ? AMBER : CYAN;
        ctx.fillStyle = `rgba(${color}, ${0.06 + glow * 0.08})`;
        ctx.beginPath();
        ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${color}, ${0.7 + glow * 0.3})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active waypoint
      const [gx, gy] = at(nodes[target]);
      ctx.strokeStyle = `rgba(${AMBER}, 0.8)`;
      ctx.lineWidth = 1;
      ctx.strokeRect(gx - 9, gy - 9, 18, 18);

      ctx.setLineDash([3, 6]);
      ctx.strokeStyle = `rgba(${AMBER}, 0.55)`;
      ctx.beginPath();
      trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
      ctx.setLineDash([]);

      drawDrone(time);
    };

    const loop = (time: number) => {
      const dt = Math.min((time - last) / 16.67, 3);
      last = time;
      step(dt);
      render(time);
      frame = requestAnimationFrame(loop);
    };

    const syncPlayback = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) return;
      if (reducedMotion.matches) {
        render(0);
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / width - 0.5) * 30;
      pointer.y = (e.clientY / height - 0.5) * 20;
    };

    resize();
    syncPlayback();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 size-full opacity-45"
      aria-hidden
    />
  );
}
