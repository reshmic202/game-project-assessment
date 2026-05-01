'use client';
import { motion } from 'framer-motion';

export default function CyberButton({ children, onClick, variant = 'blue', className = '', disabled = false }) {
  const variants = {
    blue: 'border-cyber-blue text-cyber-blue shadow-[0_0_10px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)]',
    purple: 'border-cyber-purple text-cyber-purple shadow-[0_0_10px_rgba(123,47,247,0.2)] hover:shadow-[0_0_20px_rgba(123,47,247,0.5)]',
    magenta: 'border-cyber-magenta text-cyber-magenta shadow-[0_0_10px_rgba(255,0,255,0.2)] hover:shadow-[0_0_20px_rgba(255,0,255,0.5)]',
    green: 'border-cyber-green text-cyber-green shadow-[0_0_10px_rgba(0,255,159,0.2)] hover:shadow-[0_0_20px_rgba(0,255,159,0.5)]',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-8 py-3 bg-transparent border-2 font-orbitron text-sm uppercase tracking-widest transition-all duration-300
        disabled:opacity-30 disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Corner Accents */}
      <div className="absolute -top-[2px] -left-[2px] w-2 h-2 border-t-2 border-l-2 border-inherit" />
      <div className="absolute -bottom-[2px] -right-[2px] w-2 h-2 border-b-2 border-r-2 border-inherit" />
      
      {/* Glow Overlay */}
      <div className="absolute inset-0 bg-current opacity-0 hover:opacity-5 transition-opacity duration-300" />
    </motion.button>
  );
}
