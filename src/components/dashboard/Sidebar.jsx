'use client';

import { motion } from 'framer-motion';
import { Trophy, Activity, Users, Shield, Zap, Target, Box, Wifi, Cpu, Database } from 'lucide-react';
import PingGraph from './PingGraph';

const Sidebar = ({ players = {}, currentPlayer = {}, ping = 0 }) => {
  const sortedPlayers = Object.values(players).sort((a, b) => b.score - a.score);

  return (
    <aside className="w-80 flex flex-col gap-6 p-6 border-r border-white/5 bg-[#000205] relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary opacity-50" />
      
      <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-2">
        {/* Pilot Telemetry */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
              <Cpu className="w-3 h-3" /> Pilot Telemetry
            </span>
            <span className="text-[8px] font-mono text-primary animate-pulse">LIVE</span>
          </div>
          
          <div className="bg-white/[0.02] border border-white/5 p-5 rounded-sm space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="font-black text-xl tracking-tighter uppercase text-white leading-none mb-1">
                  {currentPlayer?.name || '---'}
                </h3>
                <span className="text-[7px] font-black text-slate-600 uppercase tracking-widest">Authorized Commander</span>
              </div>
              <div className="text-right">
                <span className="text-lg font-mono font-black text-primary leading-none">#{ (sortedPlayers.findIndex(p => p.socketId === currentPlayer?.socketId) + 1) || '-' }</span>
                <span className="text-[7px] font-black text-slate-600 uppercase tracking-widest block">Sector Rank</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <span className="text-[7px] text-slate-600 uppercase font-black tracking-widest block mb-0.5">Total XP</span>
                <span className="font-mono font-black text-xs text-white">{currentPlayer?.score || 0}</span>
              </div>
              <div>
                <span className="text-[7px] text-slate-600 uppercase font-black tracking-widest block mb-0.5">Unit Radius</span>
                <span className="font-mono font-black text-xs text-white">{(currentPlayer?.radius || 0).toFixed(1)}m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Network Stability Graph */}
        <PingGraph ping={ping} />

        {/* Global Registry */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-700 flex items-center gap-2">
              <Database className="w-3 h-3" /> Global Registry
            </h4>
            <div className="flex items-center gap-1.5 bg-white/[0.05] px-2 py-0.5 rounded-full">
              <span className="text-[7px] font-black text-slate-500 uppercase">{Object.keys(players).length} Entities</span>
            </div>
          </div>
          
          <div className="space-y-1.5">
            {sortedPlayers.map((player, idx) => (
              <motion.div
                key={player.socketId}
                layout
                className={`px-3 py-2.5 rounded-sm flex items-center justify-between border transition-all ${
                  player.socketId === currentPlayer?.socketId 
                    ? 'bg-primary border-primary text-white' 
                    : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[9px] font-black w-4 ${player.socketId === currentPlayer?.socketId ? 'text-white' : 'text-slate-800'}`}>
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                  <span className={`text-[10px] font-bold truncate max-w-[100px] ${player.socketId === currentPlayer?.socketId ? 'text-white' : 'text-slate-400'}`}>
                    {player.name.toUpperCase()}
                  </span>
                </div>
                <span className="font-mono font-black text-[9px]">{player.score}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="flex items-center justify-between text-[7px] font-black text-slate-800 uppercase tracking-[0.3em] mb-2">
            <span>Link Protocol</span>
            <span>v2.5.4</span>
        </div>
        <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 3, repeat: Infinity }}
            />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
