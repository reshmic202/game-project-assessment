'use client';
import { motion } from 'framer-motion';
import { Users, Shield, Zap, Terminal } from 'lucide-react';
import CyberButton from './CyberButton';
import GlassCard from './GlassCard';

export default function LobbyScreen({ nameInput, setNameInput, roomInput, setRoomInput, onJoin, isConnected, rooms = [] }) {
  // Use either the provided rooms or the default starting rooms for better UI on first load
  const displayRooms = rooms.length > 0 ? rooms : [
    { id: 'ALPHA-9', players: 12, max: 20, status: 'Recruiting', variant: 'blue' },
    { id: 'NEON-PRIME', players: 45, max: 100, status: 'In Battle', variant: 'purple' },
    { id: 'VOID-ZERO', players: 8, max: 50, status: 'Ending', variant: 'magenta' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-6xl"
      >
        <header className="text-center mb-16">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-orbitron font-black text-glow-blue mb-4 tracking-tighter"
          >
            ENTER BATTLE ARENA
          </motion.h1>
          <p className="text-cyber-blue/60 font-exo2 tracking-[0.3em] uppercase">Multiplayer Tactical Command Interface</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Join Form */}
          <GlassCard className="lg:col-span-1 flex flex-col justify-between" variant="blue">
            <div className="space-y-8">
              <div className="flex items-center gap-3 mb-4">
                <Terminal className="text-cyber-blue w-6 h-6" />
                <h3 className="font-orbitron text-xl">Authorization</h3>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-cyber-blue/50 uppercase tracking-widest font-bold">Commander ID</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="ENTER CODENAME..."
                    className="w-full bg-black/40 border border-cyber-blue/30 rounded-lg px-4 py-3 font-mono text-cyber-blue placeholder:text-cyber-blue/20 focus:outline-none focus:border-cyber-blue transition-all"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] text-cyber-blue/50 uppercase tracking-widest font-bold">Sector Coordinates</label>
                  <input
                    type="text"
                    value={roomInput}
                    onChange={(e) => setRoomInput(e.target.value)}
                    placeholder="ENTER ROOM ID..."
                    className="w-full bg-black/40 border border-cyber-blue/30 rounded-lg px-4 py-3 font-mono text-cyber-blue placeholder:text-cyber-blue/20 focus:outline-none focus:border-cyber-blue transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-4">
              <CyberButton 
                className="w-full" 
                variant="blue" 
                onClick={onJoin}
                disabled={!isConnected || !nameInput}
              >
                {isConnected ? 'INITIALIZE LINK' : 'CONNECTING...'}
              </CyberButton>
              <CyberButton 
                className="w-full" 
                variant="purple" 
                onClick={() => onJoin('CREATE')}
                disabled={!isConnected || !nameInput}
              >
                CREATE ROOM
              </CyberButton>
            </div>
          </GlassCard>

          {/* Room List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center px-2">
              <h3 className="font-orbitron text-xl flex items-center gap-2">
                <Users className="text-cyber-purple w-5 h-5" />
                Active Sectors
              </h3>
              <span className="text-xs text-cyber-purple/50 font-mono">SCANNING NETWORK...</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayRooms.map((room, idx) => (
                <GlassCard 
                  key={idx} 
                  variant={room.variant} 
                  className="hover:scale-[1.02] transition-transform cursor-pointer"
                  onClick={() => onJoin(room.id)}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-orbitron text-lg mb-1">{room.id}</h4>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${room.status === 'Recruiting' || room.status === 'Empty' ? 'bg-cyber-green pulse-green' : 'bg-cyber-magenta'} shadow-[0_0_8px_currentColor]`} />
                        <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">{room.status}</span>
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-md px-3 py-1 flex items-center gap-2 border border-white/10">
                      <Users className="w-3 h-3 opacity-60" />
                      <span className="text-xs font-mono font-bold">{room.players}/{room.max}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div className="flex -space-x-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full border border-black bg-cyber-blue/20 flex items-center justify-center">
                          <Users className="w-3 h-3 opacity-50" />
                        </div>
                      ))}
                      <div className="w-6 h-6 rounded-full border border-black bg-black/40 flex items-center justify-center text-[8px] font-bold">
                        +{Math.max(0, room.players - 3)}
                      </div>
                    </div>
                    <CyberButton 
                      variant="blue" 
                      className="!text-[10px] !px-4 !py-1.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJoin(room.id);
                      }}
                    >
                      JOIN SECTOR
                    </CyberButton>
                  </div>
                </GlassCard>
              ))}
              
              {/* Skeleton Loader / Placeholder */}
              <div className="border border-dashed border-white/10 rounded-[20px] p-6 flex flex-col items-center justify-center text-white/20 min-h-[160px]">
                <Zap className="w-8 h-8 mb-2 opacity-20" />
                <span className="text-[10px] font-orbitron uppercase tracking-widest">Searching for more sectors...</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
