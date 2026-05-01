'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, MessageSquare, Timer, Target, Wifi, ChevronRight } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import GlassCard from './GlassCard';
import CyberButton from './CyberButton';

export default function BattleRoomScreen({ 
  players, currentPlayer, roomId, onExit, sendAction, sendMessage, logs = [], messages = [] 
}) {
  const countdown = 45; // Simulated
  const [chatInput, setChatInput] = useState('');
  const logEndRef = useRef(null);
  const chatEndRef = useRef(null);

  // Auto-scroll logic
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendMessage(chatInput);
    setChatInput('');
  };

  // Movement Logic
  useEffect(() => {
    const handleKeyDown = (e) => {
      let direction = null;
      switch(e.key.toLowerCase()) {
        case 'w':
        case 'arrowup': direction = 'up'; break;
        case 's':
        case 'arrowdown': direction = 'down'; break;
        case 'a':
        case 'arrowleft': direction = 'left'; break;
        case 'd':
        case 'arrowright': direction = 'right'; break;
      }

      if (direction && sendAction) {
        sendAction({ type: 'MOVE', direction });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sendAction]);

  return (
    <div className="min-h-screen flex flex-col p-6 relative z-10 overflow-hidden">
      {/* Top HUD */}
      <div className="flex justify-between items-start mb-8">
        <GlassCard className="!p-4 py-2 flex items-center gap-6" variant="blue">
          <div className="flex flex-col">
            <span className="text-[10px] text-cyber-blue/50 uppercase font-bold tracking-tighter">Sector ID</span>
            <span className="font-orbitron text-lg">{roomId}</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[10px] text-cyber-blue/50 uppercase font-bold tracking-tighter">Status</span>
            <span className="font-orbitron text-lg text-cyber-green">BATTLE READY</span>
          </div>
        </GlassCard>

        <div className="flex flex-col items-center">
          <div className="relative">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="transparent" />
              <motion.circle
                cx="48" cy="48" r="40" stroke="var(--color-cyber-blue)" strokeWidth="4" fill="transparent"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 100 }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-orbitron font-black">{countdown}</span>
              <span className="text-[8px] uppercase tracking-widest opacity-40">SECONDS</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <GlassCard className="!p-4 py-2 flex items-center gap-3" variant="purple">
            <Wifi className="w-4 h-4 text-cyber-purple" />
            <span className="font-mono text-sm">24ms</span>
          </GlassCard>
          <CyberButton variant="magenta" className="!px-4 !py-2" onClick={onExit}>ABANDON</CyberButton>
        </div>
      </div>

      {/* Main Battle Content */}
      <div className="flex-1 flex gap-8">
        {/* Left Side: Battle Map */}
        <div className="flex-[2] relative bg-black/40 border border-cyber-blue/20 rounded-[32px] overflow-hidden group">
          {/* Grid lines for tactical feel */}
          <div className="absolute inset-0 opacity-10" style={{ 
            backgroundImage: 'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="w-64 h-64 border border-cyber-blue/10 rounded-full animate-ping opacity-20" />
          </div>

          {/* Actual Battlefield */}
          <div className="absolute inset-10">
            {players.map((player) => {
              // Scale coordinates from server (1200x800) to percentage
              const left = (player.x / 1200) * 100;
              const top = (player.y / 800) * 100;
              const isMe = player.id === currentPlayer?.id;

              return (
                <motion.div
                  key={player.id}
                  layoutId={player.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${left}%`, top: `${top}%` }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div className="relative group">
                    <div className={`w-12 h-12 rounded-lg border-2 rotate-45 flex items-center justify-center transition-all ${isMe ? 'border-cyber-blue shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'border-cyber-purple'}`}>
                      <div className="rotate-[-45deg]">
                         <Shield className={`w-6 h-6 ${isMe ? 'text-cyber-blue' : 'text-cyber-purple'} opacity-80`} />
                      </div>
                    </div>
                    
                    {/* Name Label */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap">
                      <div className={`px-2 py-0.5 rounded text-[8px] font-orbitron border ${isMe ? 'bg-cyber-blue/20 border-cyber-blue text-white' : 'bg-black/60 border-white/20 text-white/70'}`}>
                        {player.name || 'ANON'}
                      </div>
                    </div>

                    {/* Proximity Ring if it's me */}
                    {isMe && (
                      <div className="absolute inset-[-20px] border border-cyber-blue/10 rounded-full animate-pulse-slow" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Movement Controls Overlay (Mobile/Visual) */}
          <div className="absolute bottom-8 left-8 flex flex-col items-center gap-2 opacity-30 group-hover:opacity-100 transition-opacity">
            <div className="px-3 py-1 bg-black/60 border border-white/10 rounded text-[10px] font-mono">WASD TO NAVIGATE</div>
          </div>
        </div>

        {/* Right Side: Chat and Notifications */}
        <div className="flex-1 flex flex-col gap-6 max-w-sm">
          {/* HUD Notifications */}
          <GlassCard className="h-48 overflow-hidden flex flex-col" variant="blue">
            <h3 className="text-[10px] font-orbitron text-cyber-blue mb-4 flex items-center gap-2">
              <Zap className="w-3 h-3" />
              SYSTEM LOG
            </h3>
            <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-2">
              {logs.length === 0 && (
                <div className="text-[10px] font-mono opacity-20 italic">Awaiting tactical data...</div>
              )}
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className="flex gap-3 text-[10px] font-mono border-l-2 border-white/5 pl-2"
                >
                  <span className="opacity-30">{log.time}</span>
                  <span className={log.type === 'join' ? 'text-cyber-green' : log.type === 'leave' ? 'text-cyber-magenta' : 'text-white/60'}>
                    {log.msg}
                  </span>
                </motion.div>
              ))}
              <div ref={logEndRef} />
            </div>
          </GlassCard>

          {/* Chat Panel */}
          <GlassCard className="flex-1 flex flex-col" variant="purple">
            <h3 className="text-[10px] font-orbitron text-cyber-purple mb-4 flex items-center gap-2">
              <MessageSquare className="w-3 h-3" />
              COMMS CHANNEL
            </h3>
            <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar mb-4 pr-2">
               {messages.length === 0 && (
                 <div className="text-[10px] font-mono opacity-20 italic">Channel silent...</div>
               )}
               {messages.map((msg, i) => {
                 const isMe = msg.socketId === currentPlayer?.socketId || msg.sender === currentPlayer?.name;
                 return (
                   <motion.div 
                     initial={{ opacity: 0, y: 5 }}
                     animate={{ opacity: 1, y: 0 }}
                     key={i} 
                     className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} gap-1`}
                   >
                     <span className={`text-[9px] font-bold ${isMe ? 'text-cyber-blue' : 'text-cyber-purple'}`}>
                       {isMe ? 'YOU' : msg.sender}
                     </span>
                     <p className={`text-xs p-2 rounded-lg border ${
                       isMe 
                       ? 'bg-cyber-blue/10 border-cyber-blue/20 rounded-tr-none' 
                       : 'bg-white/5 border-white/5 rounded-tl-none'
                     }`}>
                       {msg.msg}
                     </p>
                     <span className="text-[8px] opacity-20">{msg.time}</span>
                   </motion.div>
                 );
               })}
               <div ref={chatEndRef} />
            </div>
            
            <form onSubmit={handleSendChat} className="relative">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="SEND TRANSMISSION..." 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-xs font-exo2 focus:outline-none focus:border-cyber-purple transition-all pr-10"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                <ChevronRight className="w-4 h-4 text-cyber-purple hover:text-white transition-colors" />
              </button>
            </form>
          </GlassCard>

          <CyberButton variant="green" className="w-full">SIGNAL READY</CyberButton>
        </div>
      </div>

      {/* Reconnect State Overlay (Conditional) */}
      {/* 
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyber-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <h2 className="font-orbitron text-2xl text-cyber-blue">RECONNECTING...</h2>
          <p className="text-sm opacity-50">Signal strength at 12%</p>
        </div>
      </div>
      */}
    </div>
  );
}
