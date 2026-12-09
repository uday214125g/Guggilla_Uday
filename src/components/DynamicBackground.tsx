import { useEffect, useRef } from 'react';

export function DynamicBackground() {
  const auroraRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const aurora = auroraRef.current;
    const onPointerMove = (e: PointerEvent) => {
      if (!aurora) return;
      const x = ((e.clientX / window.innerWidth) * 100).toFixed(1) + '%';
      const y = ((e.clientY / window.innerHeight) * 100).toFixed(1) + '%';
      aurora.style.setProperty('--mx', x);
      aurora.style.setProperty('--my', y);
    };

    if (!reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => {
        window.removeEventListener('pointermove', onPointerMove);
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        window.removeEventListener('pointermove', onPointerMove);
      };
    }

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const count = reduced ? 18 : 42;
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 1.1,
      color:
        i % 3 === 0
          ? 'rgba(255, 81, 106, 0.55)'
          : i % 3 === 1
            ? 'rgba(123, 208, 255, 0.55)'
            : 'rgba(100, 220, 160, 0.45)',
    }));

    let rafId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(123, 208, 255, ${(0.14 * (1 - dist / 130)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      if (!reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-grid-mesh" />
      <div
        ref={auroraRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-aurora-glow"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
      />
    </>
  );
}
