import React, { useEffect, useRef } from 'react';

interface ConstellationFieldProps {
  reducedMotion: boolean;
  density?: 'hero' | 'footer';
}

interface StarParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
  isDust: boolean;
}

export const ConstellationField: React.FC<ConstellationFieldProps> = ({
  reducedMotion,
  density = 'hero',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isLowPower =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const baseCount =
      density === 'footer'
        ? isMobile
          ? 24
          : 44
        : isMobile || isLowPower
          ? 34
          : 68;

    let width = 0;
    let height = 0;
    let particles: StarParticle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    const initParticles = () => {
      particles = Array.from({ length: baseCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (idx % 3 === 0 ? 0.24 : 0.12),
        vy: (Math.random() - 0.5) * 0.12 - (idx % 4 === 0 ? 0.08 : 0),
        r: idx % 5 === 0 ? Math.random() * 1.6 + 1.1 : Math.random() * 1.1 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.025 + 0.01,
        isDust: idx % 3 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const twinkle = animate ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase)) : 0.65;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isDust
          ? `rgba(242, 220, 155, ${twinkle * 0.65})`
          : `rgba(212, 175, 95, ${twinkle * 0.85})`;
        ctx.fill();

        // Subtle cross glint on brightest stars
        if (!p.isDust && p.r > 1.7 && twinkle > 0.72) {
          ctx.strokeStyle = `rgba(242, 220, 155, ${twinkle * 0.4})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x - 4.5, p.y);
          ctx.lineTo(p.x + 4.5, p.y);
          ctx.moveTo(p.x, p.y - 4.5);
          ctx.lineTo(p.x, p.y + 4.5);
          ctx.stroke();
        }
      }

      // Fine constellation lines between nearby stars & reactive pointer lines
      if (!isMobile) {
        const maxDist = 135;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const d2 = dx * dx + dy * dy;
            if (d2 < maxDist * maxDist) {
              const alpha = (1 - Math.sqrt(d2) / maxDist) * 0.16;
              ctx.strokeStyle = `rgba(212, 175, 95, ${alpha})`;
              ctx.lineWidth = 0.6;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }

          if (mouse.active && density === 'hero') {
            const mdx = particles[i].x - mouse.x;
            const mdy = particles[i].y - mouse.y;
            const md2 = mdx * mdx + mdy * mdy;
            if (md2 < 175 * 175) {
              const alpha = (1 - Math.sqrt(md2) / 175) * 0.38;
              ctx.strokeStyle = `rgba(242, 220, 155, ${alpha})`;
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reducedMotion) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
      const loop = () => {
        drawFrame(true);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    } else {
      drawFrame(false);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};
