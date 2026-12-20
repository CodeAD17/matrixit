'use client';

import { useEffect, useRef } from 'react';

const GLYPHS = '0123456789+-/:*#';

interface Cell {
  char: string;
  phase: number;
  speed: number;
  baseOpacity: number;
  flipAt: number;
}

interface Stream {
  col: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
}

export function MatrixGlyphField({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    const spacingX = 22;
    const spacingY = 20;
    let cells: Cell[] = [];
    let streams: Stream[] = [];

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / spacingX) + 1;
      rows = Math.ceil(height / spacingY) + 1;
      cells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const keep = Math.random() < 0.5;
          cells.push({
            char: keep ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : '',
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 1.4,
            baseOpacity: 0.14 + Math.random() * 0.44,
            flipAt: performance.now() + 400 + Math.random() * 2400,
          });
        }
      }

      const streamCount = Math.max(8, Math.floor(cols / 5));
      streams = Array.from({ length: streamCount }, () => ({
        col: Math.floor(Math.random() * cols),
        y: Math.random() * rows,
        speed: 0.06 + Math.random() * 0.12,
        length: 3 + Math.floor(Math.random() * 5),
        opacity: 0.35 + Math.random() * 0.38,
      }));
    };

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '600 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const t = now * 0.001;
      const animating = !pausedRef.current && !prefersReduced;

      if (animating) {
        for (const s of streams) {
          s.y += s.speed;
          if (s.y - s.length > rows + 2) {
            s.y = -2 - Math.random() * 4;
            s.col = Math.floor(Math.random() * cols);
          }
        }
      }

      const wavePos = ((t * 0.22) % 1.4) - 0.2;

      for (let r = 0; r < rows; r++) {
        const y = r * spacingY + 12;
        const verticalFade = Math.max(0, 1 - y / (height * 0.96));
        if (verticalFade <= 0.02) continue;

        for (let c = 0; c < cols; c++) {
          const cell = cells[r * cols + c];
          const x = c * spacingX + 12;

          let streamBoost = 0;
          for (const s of streams) {
            if (s.col === c) {
              const dist = s.y - r;
              if (dist >= 0 && dist < s.length) {
                streamBoost = Math.max(
                  streamBoost,
                  (1 - dist / s.length) * s.opacity,
                );
              }
            }
          }

          if (!cell.char && streamBoost <= 0.05) continue;

          if (animating && now >= cell.flipAt) {
            cell.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            cell.flipAt = now + 500 + Math.random() * 2400;
          }

          const displayChar =
            cell.char || GLYPHS[(r * 7 + c * 13 + Math.floor(t * 2)) % GLYPHS.length];

          const horizontalEdge = Math.min(1, x / 72, (width - x) / 72);
          const distCenter = Math.abs(x - width / 2) / (width * 0.34);
          const centerDip = y < 86 ? Math.min(1, 0.28 + distCenter * 0.72) : 1;

          const nx = x / width;
          const ny = y / height;
          const waveDist = Math.abs(nx - wavePos + ny * 0.14);
          const waveBoost = Math.max(0, 1 - waveDist * 5.0) * 0.42;

          let cursorBoost = 0;
          if (pointerRef.current.active && animating) {
            const dx = x - pointerRef.current.x;
            const dy = y - pointerRef.current.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 140 * 140) {
              cursorBoost = (1 - Math.sqrt(d2) / 140) * 0.58;
            }
          }

          const pulse = animating
            ? 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * cell.speed + cell.phase))
            : 0.72;

          const rawAlpha =
            (cell.baseOpacity * pulse + waveBoost + streamBoost + cursorBoost) *
            verticalFade *
            Math.max(0.25, horizontalEdge) *
            centerDip;
          const alpha = Math.min(0.92, rawAlpha);
          if (alpha < 0.035) continue;

          if (cursorBoost > 0.18 || streamBoost > 0.28) {
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          } else if (nx < 0.38) {
            ctx.fillStyle = `rgba(225, 246, 224, ${(alpha * 0.92).toFixed(3)})`;
          } else if (nx > 0.62) {
            ctx.fillStyle = `rgba(218, 238, 252, ${(alpha * 0.92).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.88).toFixed(3)})`;
          }

          ctx.fillText(displayChar, x, y);
        }
      }
    };

    buildGrid();
    drawFrame(performance.now());

    let lastDraw = 0;
    const loop = (now: number) => {
      if (!pausedRef.current && !prefersReduced && now - lastDraw > 42) {
        drawFrame(now);
        lastDraw = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      buildGrid();
      drawFrame(performance.now());
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active:
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom &&
          e.clientX >= rect.left &&
          e.clientX <= rect.right,
      };
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[62%] w-full select-none"
      style={{
        maskImage:
          'linear-gradient(to bottom, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.72) 55%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.72) 55%, transparent 100%)',
      }}
    />
  );
}
