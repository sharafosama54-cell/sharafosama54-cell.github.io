import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Hero background: a slowly turning double helix over a fine dot grid.
 * The helix swells toward the pointer; grid dots brighten near it.
 * Pauses when off-screen; renders a single still frame for reduced motion.
 */
export function HelixField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999 };

    const readColor = (name: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).join(',');
    let fg = readColor('--fg');
    let accent = readColor('--accent');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      pointer.sx += (pointer.x - pointer.sx) * 0.08;
      pointer.sy += (pointer.y - pointer.sy) * 0.08;

      // Dot grid
      const gap = w < 640 ? 22 : 30;
      for (let gx = gap / 2; gx < w; gx += gap) {
        for (let gy = gap / 2; gy < h; gy += gap) {
          const dx = gx - pointer.sx;
          const dy = gy - pointer.sy;
          const d = Math.sqrt(dx * dx + dy * dy);
          const boost = Math.max(0, 1 - d / 220);
          ctx.fillStyle = `rgba(${fg},${0.06 + boost * 0.35})`;
          ctx.fillRect(gx, gy, 1 + boost, 1 + boost);
        }
      }

      // Double helix, tilted slightly across the frame
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate((-9 * Math.PI) / 180);
      ctx.translate(-w / 2, -h / 2);

      const span = w * 1.3;
      const startX = -w * 0.15;
      const cy = h * (w < 768 ? 0.72 : 0.6);
      const baseAmp = Math.min(h * 0.13, 120);
      const count = Math.max(48, Math.floor(span / 13));
      const freq = (Math.PI * 2) / Math.max(420, w * 0.42);
      const speed = t * 0.00045;

      for (let i = 0; i < count; i++) {
        const x = startX + (i / (count - 1)) * span;
        const dx = x - pointer.sx;
        const near = Math.exp(-(dx * dx) / (2 * 180 * 180)) * (Math.abs(pointer.sy - cy) < h * 0.45 ? 1 : 0);
        const amp = baseAmp * (1 + near * 0.45);
        const phase = x * freq + speed;

        const y1 = cy + Math.sin(phase) * amp;
        const y2 = cy + Math.sin(phase + Math.PI) * amp;
        const z1 = Math.cos(phase);
        const z2 = -z1;

        if (i % 3 === 0) {
          ctx.strokeStyle = `rgba(${fg},${0.05 + near * 0.12})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, y1);
          ctx.lineTo(x, y2);
          ctx.stroke();
        }

        const isAccent = i % 19 === 7;
        for (const [y, z] of [
          [y1, z1],
          [y2, z2],
        ] as const) {
          const r = 0.8 + (z + 1) * 1.15 + near * 1.2;
          const a = 0.12 + (z + 1) * 0.28 + near * 0.2;
          ctx.fillStyle = isAccent && z > 0 ? `rgba(${accent},${Math.min(1, a + 0.3)})` : `rgba(${fg},${a})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const loop = (t: number) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (pointer.sx < -9000) {
        pointer.sx = pointer.x;
        pointer.sy = pointer.y;
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const mo = new MutationObserver(() => {
      fg = readColor('--fg');
      accent = readColor('--accent');
      if (reduce) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (reduce) {
      draw(0);
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
