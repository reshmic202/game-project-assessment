'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

const WorldEventLog = ({ players = {} }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const events = [
      "SYNCHRONIZING SECTOR-9",
      "RESOURCE NODE DETECTED",
      "LATENCY STABILIZED",
      "ENTITY MIGRATION COMPLETE",
      "PACKET VERIFIED"
    ];

    const interval = setInterval(() => {
      const playerNames = Object.values(players).map(p => p.name);
      let message = "";
      
      if (playerNames.length > 0 && Math.random() > 0.7) {
        const p = playerNames[Math.floor(Math.random() * playerNames.length)];
        message = `PILOT ${p.toUpperCase()} SECURED NODE`;
      } else {
        message = events[Math.floor(Math.random() * events.length)];
      }

      setLogs(prev => [{ id: Date.now(), text: message, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) }, ...prev].slice(0, 8));
    }, 4000);

    return () => clearInterval(interval);
  }, [players]);

  return (
    <div className="bg-white/[0.02] border border-white/5 p-6 rounded-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
        <h3 className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-primary" /> System Output
        </h3>
        <div className="w-1.5 h-1.5 bg-primary animate-pulse" />
      </div>

      <div className="flex-1 space-y-2 overflow-hidden">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-4 text-[10px] font-mono"
            >
              <span className="text-slate-700 shrink-0">{log.time}</span>
              <span className="text-slate-400 font-bold tracking-tight">{log.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {logs.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-slate-800 gap-2">
            <Activity className="w-6 h-6 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
};

export default WorldEventLog;
