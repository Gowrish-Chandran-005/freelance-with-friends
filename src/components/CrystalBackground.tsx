import { useEffect, useRef } from 'react';

interface Crystal {
  x: number;
  y: number;
  baseSize: number;
  size: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  sides: number;
  color: string;
  baseAlpha: number;
  alpha: number;
}

const CRYSTAL_COLORS = [
  '30, 58, 138',   // indigo
  '74, 47, 168',   // royal purple
  '107, 47, 160',  // violet
  '139, 62, 168',  // purple end
  '232, 62, 155',  // magenta
];

function drawCrystal(ctx: CanvasRenderingContext2D, c: Crystal) {
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(c.angle);

  const r = c.size;
  ctx.beginPath();
  for (let i = 0; i < c.sides; i++) {
    const theta = (Math.PI * 2 * i) / c.sides;
    // Slight vertical elongation for diamond / quartz crystal feel
    const stretchX = c.sides === 4 ? 0.72 : 0.88;
    const stretchY = c.sides === 4 ? 1.18 : 1.05;
    const px = Math.cos(theta) * r * stretchX;
    const py = Math.sin(theta) * r * stretchY;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  // Translucent crystal body
  ctx.fillStyle = `rgba(${c.color}, ${c.alpha.toFixed(3)})`;
  ctx.fill();

  // Delicate crisp facet edge
  ctx.strokeStyle = `rgba(${c.color}, ${Math.min(0.45, c.alpha * 1.9).toFixed(3)})`;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Inner crystalline facet line
  ctx.beginPath();
  ctx.moveTo(0, -r * (c.sides === 4 ? 1.12 : 1));
  ctx.lineTo(0, r * (c.sides === 4 ? 1.12 : 1));
  ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.48, c.alpha * 2.1).toFixed(3)})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Subtle cross glint for hexagonal crystals
  if (c.sides === 6) {
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, -r * 0.25);
    ctx.lineTo(r * 0.72, r * 0.25);
    ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.32, c.alpha * 1.4).toFixed(3)})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  ctx.restore();
}

export function CrystalBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, active: false };
    const halo = { x: -9999, y: -9999 };

    const createCrystals = (w: number, h: number): Crystal[] => {
      const count = Math.max(28, Math.min(54, Math.floor((w * h) / 26000)));
      return Array.from({ length: count }, (_, i) => {
        const baseSize = 8 + Math.random() * 14;
        const baseAlpha = 0.055 + Math.random() * 0.085;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          baseSize,
          size: baseSize,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() - 0.5) * 0.006,
          sides: i % 3 === 0 ? 6 : 4,
          color: CRYSTAL_COLORS[i % CRYSTAL_COLORS.length],
          baseAlpha,
          alpha: baseAlpha,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let crystals = createCrystals(width, height);

    const onResize = () => {
      resize();
      crystals = createCrystals(width, height);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        halo.x = e.clientX;
        halo.y = e.clientY;
        mouse.active = true;
      }
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft ambient halo following the cursor
      if (mouse.active) {
        halo.x += (mouse.x - halo.x) * 0.11;
        halo.y += (mouse.y - halo.y) * 0.11;
        const grad = ctx.createRadialGradient(halo.x, halo.y, 0, halo.x, halo.y, 210);
        grad.addColorStop(0, 'rgba(139, 62, 168, 0.085)');
        grad.addColorStop(0.5, 'rgba(232, 62, 155, 0.035)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(halo.x, halo.y, 210, 0, Math.PI * 2);
        ctx.fill();
      }

      const interactRadius = 195;

      // Update positions, gentle cursor repulsion/glow, and draw crystals
      for (let i = 0; i < crystals.length; i++) {
        const c = crystals[i];

        c.x += c.vx;
        c.y += c.vy;
        c.angle += c.vAngle;

        // Soft wrap around edges
        const pad = 40;
        if (c.x < -pad) c.x = width + pad;
        if (c.x > width + pad) c.x = -pad;
        if (c.y < -pad) c.y = height + pad;
        if (c.y > height + pad) c.y = -pad;

        let targetSize = c.baseSize;
        let targetAlpha = c.baseAlpha;

        if (mouse.active) {
          const dx = c.x - mouse.x;
          const dy = c.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < interactRadius && dist > 0.001) {
            const strength = 1 - dist / interactRadius;
            // Gentle push away + slight orbital twist
            const force = strength * 1.15;
            c.x += (dx / dist) * force;
            c.y += (dy / dist) * force;
            c.angle += strength * 0.025;
            targetSize = c.baseSize * (1 + strength * 0.45);
            targetAlpha = c.baseAlpha + strength * 0.22;
          }
        }

        c.size += (targetSize - c.size) * 0.12;
        c.alpha += (targetAlpha - c.alpha) * 0.12;
      }

      // Connect nearby crystals with delicate lattice lines near the cursor
      for (let i = 0; i < crystals.length; i++) {
        for (let j = i + 1; j < crystals.length; j++) {
          const a = crystals[i];
          const b = crystals[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > 145) continue;

          let lineAlpha = (1 - dist / 145) * 0.055;
          if (mouse.active) {
            const midX = (a.x + b.x) * 0.5;
            const midY = (a.y + b.y) * 0.5;
            const mDist = Math.hypot(midX - mouse.x, midY - mouse.y);
            if (mDist < 210) {
              lineAlpha += (1 - mDist / 210) * 0.18;
            }
          }

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(107, 47, 160, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      for (let i = 0; i < crystals.length; i++) {
        drawCrystal(ctx, crystals[i]);
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibility);

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="crystal-bg-canvas" aria-hidden="true" />;
}
