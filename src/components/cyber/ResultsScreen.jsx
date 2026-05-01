'use client';
import { motion } from 'framer-motion';
import { Trophy, Award, TrendingUp, RefreshCcw, LogOut, ChevronRight } from 'lucide-react';
import GlassCard from './GlassCard';
import CyberButton from './CyberButton';

export default function ResultsScreen({ players, onReplay, onExit }) {
  const sortedPlayers = [...players].sort((a, b) => (b.score || 0) - (a.score || 0));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-3 px-4 py-1 rounded-full bg-cyber-yellow/10 border border-cyber-yellow/30 text-cyber-yellow mb-4"
          >
            <Trophy className="w-4 h-4" />
            <span className="text-[10px] font-orbitron uppercase tracking-widest font-black">Mission Accomplished</span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-orbitron font-black text-white tracking-tighter uppercase mb-2">BATTLE RESULTS</h1>
          <p className="text-white/40 font-mono text-xs uppercase tracking-[0.4em]">Strategic Performance Analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Top 3 Podium */}
          {sortedPlayers.slice(0, 3).map((player, idx) => (
            <GlassCard 
              key={idx} 
              variant={idx === 0 ? 'blue' : idx === 1 ? 'purple' : 'magenta'}
              className={`flex flex-col items-center text-center ${idx === 0 ? 'scale-110 z-20' : 'scale-100 opacity-80'}`}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full border-2 border-inherit glass-neon-blue flex items-center justify-center overflow-hidden">
                  <Award className="w-10 h-10 opacity-40" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-black border border-inherit flex items-center justify-center font-orbitron text-sm">
                  {idx + 1}
                </div>
              </div>
              
              <h3 className="font-orbitron text-lg mb-1">{player.name || 'ANON_CORE'}</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mb-4">Commander</p>
              
              <div className="w-full h-px bg-white/10 mb-4" />
              
              <div className="flex justify-between w-full text-xs font-mono">
                <span className="opacity-40 uppercase">Score</span>
                <span className="text-cyber-blue">{player.score || 12400}</span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Leaderboard Table */}
        <GlassCard className="mb-12" variant="blue">
          <div className="space-y-4">
            <div className="grid grid-cols-5 text-[10px] font-orbitron uppercase tracking-widest opacity-40 px-4">
              <span className="col-span-2">Commander</span>
              <span>Efficiency</span>
              <span>Uptime</span>
              <span className="text-right">Total Score</span>
            </div>
            
            <div className="space-y-2 h-48 overflow-y-auto custom-scrollbar pr-2">
              {sortedPlayers.map((player, idx) => (
                <div key={idx} className="grid grid-cols-5 items-center p-4 rounded-lg bg-white/[0.02] border border-white/5 hover:border-cyber-blue/20 transition-all text-xs font-mono group">
                  <div className="col-span-2 flex items-center gap-3">
                    <span className="opacity-20 font-orbitron w-4">{idx + 1}</span>
                    <span className="group-hover:text-cyber-blue transition-colors">{player.name || 'ANON_CORE'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-cyber-blue w-2/3" />
                    </div>
                    <span className="opacity-60">68%</span>
                  </div>
                  <span className="opacity-60">99.4%</span>
                  <span className="text-right font-bold text-cyber-blue">{player.score || 1200}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <CyberButton variant="blue" className="!px-12 flex items-center gap-3" onClick={onReplay}>
            <RefreshCcw className="w-4 h-4" />
            REDEPLOY
          </CyberButton>
          <CyberButton variant="magenta" className="!px-12 flex items-center gap-3" onClick={onExit}>
            <LogOut className="w-4 h-4" />
            TERMINATE SESSION
          </CyberButton>
        </div>
      </motion.div>

      {/* Floating Notification */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="fixed bottom-8 right-8"
      >
        <GlassCard variant="purple" className="!p-4 flex items-center gap-4">
          <TrendingUp className="text-cyber-purple w-5 h-5" />
          <div>
            <p className="text-[10px] font-orbitron uppercase">Global Rank Improved</p>
            <p className="text-xs font-bold">+2.4% Neural Efficiency</p>
          </div>
          <ChevronRight className="w-4 h-4 opacity-40" />
        </GlassCard>
      </motion.div>
    </div>
  );
}
