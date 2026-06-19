import { useRef, useEffect } from 'react';
import type { RatingScores } from '@/data/types';
import { DIMENSION_LABELS, DIMENSION_COLORS } from '@/data/types';

interface RatingRadarProps {
  scores: RatingScores;
  size?: number;
}

const DIMS = Object.keys(DIMENSION_LABELS) as (keyof RatingScores)[];

export default function RatingRadar({ scores, size = 160 }: RatingRadarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.38;
    const n = DIMS.length;

    ctx.clearRect(0, 0, size, size);

    // 画背景网格
    for (let level = 2; level <= 10; level += 2) {
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + Math.cos(angle) * r * (level / 10);
        const y = cy + Math.sin(angle) * r * (level / 10);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = '#e8e8ed';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 画轴线
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.strokeStyle = '#e8e8ed';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 画数据多边形
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const v = scores[DIMS[i]] / 10;
      const x = cx + Math.cos(angle) * r * v;
      const y = cy + Math.sin(angle) * r * v;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 113, 227, 0.1)';
    ctx.fill();
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 画数据点
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const v = scores[DIMS[i]] / 10;
      const x = cx + Math.cos(angle) * r * v;
      const y = cy + Math.sin(angle) * r * v;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = DIMENSION_COLORS[DIMS[i]];
      ctx.fill();
    }

    // 画标签
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      const labelR = r + 18;
      const x = cx + Math.cos(angle) * labelR;
      const y = cy + Math.sin(angle) * labelR;
      ctx.font = '11px Inter, -apple-system, sans-serif';
      ctx.fillStyle = '#86868b';
      ctx.fillText(DIMENSION_LABELS[DIMS[i]], x, y);
    }
  }, [scores, size]);

  return <canvas ref={canvasRef} className="mx-auto" />;
}
