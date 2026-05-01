'use client';
import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', variant = 'blue', animate = true }) {
  const borderColors = {
    blue: 'rgba(0, 243, 255, 0.2)',
    purple: 'rgba(123, 47, 247, 0.2)',
    magenta: 'rgba(255, 0, 255, 0.2)',
    green: 'rgba(0, 255, 159, 0.2)',
  };

  const glowColors = {
    blue: 'rgba(0, 243, 255, 0.05)',
    purple: 'rgba(123, 47, 247, 0.05)',
    magenta: 'rgba(255, 0, 255, 0.05)',
    green: 'rgba(0, 255, 159, 0.05)',
  };

  const Card = animate ? motion.div : 'div';

  return (
    <Card
      initial={animate ? { opacity: 0, y: 20 } : undefined}
      animate={animate ? { opacity: 1, y: 0 } : undefined}
      className={`
        glass p-6 rounded-[20px] relative overflow-hidden
        ${className}
      `}
      style={{
        borderColor: borderColors[variant],
        boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.8), inset 0 0 20px ${glowColors[variant]}`
      }}
    >
      {/* Holographic Swipe Effect */}
      <div className="absolute inset-0 hologram pointer-events-none opacity-30" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-0 right-0 w-px h-12 bg-gradient-to-b from-transparent to-white/10 rotate-45 translate-x-8 -translate-y-4" 
          style={{ backgroundColor: borderColors[variant] }}
        />
      </div>
    </Card>
  );
}
