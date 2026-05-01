'use client';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#020204]">
      {/* Moving Grid */}
      <div className="absolute inset-0 cyber-grid cyber-grid-animate opacity-20" />
      
      {/* Energy Waves / Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [-100, 100, -100],
          y: [-50, 50, -50],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyber-purple/20 rounded-full blur-[150px]"
      />
      
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1],
          x: [100, -100, 100],
          y: [50, -50, 50],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-cyber-blue/20 rounded-full blur-[150px]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020204]/80" />
      <div className="absolute inset-0 scanlines opacity-50" />
    </div>
  );
}
