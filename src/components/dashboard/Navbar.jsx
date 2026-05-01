'use client';

import { motion } from 'framer-motion';
import { LayoutGrid, Bell, User, Settings, Globe, Command, Activity, Cpu, Server } from 'lucide-react';

const Navbar = ({ roomId, isConnected, ping }) => {
  return (
    <nav className="h-20 bg-slate-950 sticky top-0 z-50 flex items-center justify-between px-8 border-b border-white/5">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <Server className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tighter leading-none uppercase">Nexus<span className="text-primary">.OS</span></span>
            <span className="text-[7px] font-black uppercase tracking-[0.4em] text-slate-600 mt-1">Strategic Unit</span>
          </div>
        </div>
        
        <div className="h-6 w-px bg-white/10" />
        
        <div className="flex items-center gap-2 px-3 py-1 bg-white/[0.02] border border-white/5 rounded-sm">
          <div className={`w-1 h-1 ${isConnected ? 'bg-primary' : 'bg-red-500'} animate-pulse`} />
          <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{roomId || 'Establishing Link...'}</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden xl:flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[7px] font-black text-slate-700 uppercase tracking-widest">Latency Status</span>
            <span className={`text-[10px] font-mono font-black ${ping < 100 ? 'text-primary' : 'text-orange-500'}`}>{ping}ms</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[7px] font-black text-slate-700 uppercase tracking-widest">Link Protocol</span>
            <span className="text-[10px] font-mono font-black text-white">WSS/TLS 1.3</span>
          </div>
        </div>

        <div className="flex items-center gap-1 border-l border-white/10 pl-8">
            <button className="p-2 hover:bg-white/5 rounded-sm transition-colors text-slate-600 hover:text-white">
                <Bell className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-sm transition-colors text-slate-600 hover:text-white">
                <Settings className="w-4 h-4" />
            </button>
            <div className="ml-2 h-8 w-8 bg-slate-900 border border-white/10 flex items-center justify-center cursor-pointer hover:border-primary transition-colors rounded-sm">
                <User className="w-4 h-4 text-slate-500" />
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
