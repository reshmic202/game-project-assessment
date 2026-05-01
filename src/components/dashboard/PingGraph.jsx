'use client';

import { useEffect, useRef } from 'react';

const PingGraph = ({ ping }) => {
  const canvasRef = useRef(null);
  const dataRef = useRef(new Array(30).fill(0));

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update data
      dataRef.current.push(ping);
      if (dataRef.current.length > 30) dataRef.current.shift();

      // Draw Grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.height; i += 10) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
      }

      // Draw Line
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      const step = canvas.width / (dataRef.current.length - 1);
      dataRef.current.forEach((val, i) => {
        const x = i * step;
        const y = canvas.height - (val / 200 * canvas.height); // Scaled to 200ms
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Draw Area
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [ping]);

  return (
    <div className="bg-white/[0.02] border border-white/5 p-4 rounded-sm">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[7px] font-black uppercase tracking-[0.2em] text-slate-700">Network Jitter</span>
        <span className="text-[7px] font-mono text-primary">{ping}ms</span>
      </div>
      <canvas ref={canvasRef} width={240} height={40} className="w-full h-10" />
    </div>
  );
};

export default PingGraph;
