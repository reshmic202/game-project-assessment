'use client';

import { useEffect, useRef } from 'react';

const GameCanvas = ({ players, resources = [], currentPlayerId, width = 1200, height = 800 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      // 1. Dark Base
      ctx.fillStyle = '#000205';
      ctx.fillRect(0, 0, width, height);

      // 2. Dynamic Grid Lighting
      // We only draw grid lines near players to simulate a radar sweep/light
      ctx.lineWidth = 1;
      const gridSize = 40;

      Object.values(players).forEach(player => {
        const isCurrent = player.socketId === currentPlayerId;
        const range = isCurrent ? 300 : 150;
        
        // Create a radial gradient for the "radar" light
        const gradient = ctx.createRadialGradient(player.x, player.y, 0, player.x, player.y, range);
        gradient.addColorStop(0, isCurrent ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.05)');
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(player.x, player.y, range, 0, Math.PI * 2);
        ctx.fill();

        // Draw grid lines in this range
        ctx.strokeStyle = isCurrent ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255, 255, 255, 0.03)';
        const startX = Math.floor((player.x - range) / gridSize) * gridSize;
        const endX = Math.ceil((player.x + range) / gridSize) * gridSize;
        const startY = Math.floor((player.y - range) / gridSize) * gridSize;
        const endY = Math.ceil((player.y + range) / gridSize) * gridSize;

        for (let x = startX; x <= endX; x += gridSize) {
            ctx.beginPath(); ctx.moveTo(x, player.y - range); ctx.lineTo(x, player.y + range); ctx.stroke();
        }
        for (let y = startY; y <= endY; y += gridSize) {
            ctx.beginPath(); ctx.moveTo(player.x - range, y); ctx.lineTo(player.x + range, y); ctx.stroke();
        }
      });

      // 3. Resources (Sapphire Points)
      resources.forEach((res) => {
        const isMega = res.type === 'mega';
        ctx.fillStyle = isMega ? '#fff' : '#3b82f6';
        ctx.shadowBlur = isMega ? 15 : 0;
        ctx.shadowColor = '#fff';
        
        ctx.beginPath();
        ctx.arc(res.x, res.y, isMega ? 3 : 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (isMega) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.beginPath();
            ctx.arc(res.x, res.y, 10 + Math.sin(Date.now() / 200) * 3, 0, Math.PI * 2);
            ctx.stroke();
        }
      });

      // 4. Players
      Object.values(players).forEach((player) => {
        const isCurrent = player.socketId === currentPlayerId;
        
        // Player Shadow/Glow
        ctx.shadowBlur = isCurrent ? 30 : 10;
        ctx.shadowColor = isCurrent ? '#3b82f6' : 'rgba(255, 255, 255, 0.2)';
        
        // Main Body
        ctx.fillStyle = isCurrent ? '#fff' : player.color;
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.radius || 15, 0, Math.PI * 2);
        ctx.fill();

        // Directional indicator (Heading)
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(player.x, player.y);
        // Simple mock heading based on last action or just static
        ctx.lineTo(player.x + (player.radius + 5), player.y);
        // ctx.stroke();

        // UI Labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = '900 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(player.name.toUpperCase(), player.x, player.y - (player.radius || 15) - 12);
        
        // XP Progress Ring (Aesthetic)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(player.x, player.y, (player.radius || 15) + 5, 0, Math.PI * 2);
        ctx.stroke();

        if (isCurrent) {
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 2;
            const progress = ((player.score || 0) % 100) / 100;
            ctx.beginPath();
            ctx.arc(player.x, player.y, (player.radius || 15) + 5, -Math.PI/2, (-Math.PI/2) + (Math.PI * 2 * progress));
            ctx.stroke();
        }
      });

      // 5. CRT Scanline Effect (Final Pass)
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      for (let i = 0; i < height; i += 4) {
        ctx.fillRect(0, i, width, 1);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [players, resources, currentPlayerId, width, height]);

  return (
    <div className="relative w-full h-full cursor-none overflow-hidden">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="w-full h-full"
      />
      
      {/* Custom Crosshair Cursor */}
      <div className="absolute inset-0 pointer-events-none" id="canvas-overlay">
        {/* We can add SVG overlays here for that 'High Tech' feel */}
        <div className="absolute top-0 left-0 w-full h-full border-[20px] border-[#000205] pointer-events-none opacity-50" />
      </div>
    </div>
  );
};

export default GameCanvas;
