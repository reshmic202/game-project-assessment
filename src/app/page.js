'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSocket } from '@/hooks/useSocket';

// Cyberpunk Components
import AnimatedBackground from '@/components/cyber/AnimatedBackground';
import LobbyScreen from '@/components/cyber/LobbyScreen';
import BattleRoomScreen from '@/components/cyber/BattleRoomScreen';
import ResultsScreen from '@/components/cyber/ResultsScreen';

export default function Home() {
  const { 
    isConnected, players: playersObj, currentPlayer, roomId, 
    joinRoom, rooms, sendAction, sendMessage, logs, messages 
  } = useSocket();
  const [gameState, setGameState] = useState('lobby'); // 'lobby', 'battle', 'results'
  const [nameInput, setNameInput] = useState('');
  const [roomInput, setRoomInput] = useState('NEON-PRIME');


  // Load last settings on mount
  useEffect(() => {
    const lastName = localStorage.getItem('cyberarena_last_name');
    const lastRoom = localStorage.getItem('cyberarena_last_room');
    if (lastName) setNameInput(lastName);
    if (lastRoom) setRoomInput(lastRoom);
  }, []);


  // Convert players object to array
  const players = Object.values(playersObj || {});

  // Derive effective game state to avoid synchronous state updates in effects
  const activeState = (roomId && gameState === 'lobby') ? 'battle' : gameState;


  const handleJoin = (targetRoom) => {
    let name = nameInput.trim();
    if (!name) {
      name = window.prompt("PLEASE ENTER YOUR COMMANDER CODENAME:");
      if (!name || !name.trim()) return;
      setNameInput(name.trim());
      name = name.trim();
    }
    
    let finalRoom;
    if (targetRoom === 'CREATE') {
      finalRoom = roomInput || `ROOM-${Math.random().toString(36).substring(7).toUpperCase()}`;
    } else if (typeof targetRoom === 'string') {
      finalRoom = targetRoom;
    } else {
      finalRoom = roomInput || 'NEON-PRIME';
    }
    
    joinRoom(finalRoom, name);
  };

  const handleExit = () => {
    // In a real app, we would emit a leave event
    setGameState('lobby');
    setNameInput('');
    setRoomInput('NEON-PRIME');
    // Clear last room from localStorage to prevent auto-reconnect
    localStorage.removeItem('cyberarena_last_room');
  };


  const handleReplay = () => {
    setGameState('battle');
  };

  // Mock players if none connected for UI demonstration
  const displayPlayers = players.length > 0 ? players : [

    { id: '1', name: 'GHOST_RUNNER', score: 1540, status: 'READY' },
    { id: '2', name: 'CYBER_PUNK', score: 1200, status: 'PLAYING' },
    { id: '3', name: 'NEO_BLADE', score: 980, status: 'ELIMINATED' },
    { id: '4', name: 'VOID_WALKER', score: 850, status: 'READY' },
  ];

  return (
    <main className="min-h-screen bg-[#020204] text-white selection:bg-cyber-blue/30 relative overflow-hidden font-exo2">
      <AnimatedBackground />

      <AnimatePresence mode="wait">
        {activeState === 'lobby' && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <LobbyScreen 
              nameInput={nameInput}
              setNameInput={setNameInput}
              roomInput={roomInput}
              setRoomInput={setRoomInput}
              onJoin={handleJoin}
              isConnected={isConnected}
              rooms={rooms}
            />
          </motion.div>
        )}

        {activeState === 'battle' && (
          <motion.div
            key="battle"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          >
            <BattleRoomScreen 
              players={displayPlayers}
              currentPlayer={currentPlayer || displayPlayers[0]}
              roomId={roomId || roomInput}
              onExit={handleExit}
              sendAction={sendAction}
              sendMessage={sendMessage}
              logs={logs}
              messages={messages}
            />
            
            {/* Action to simulate results for demo */}
            <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
              <button 
                onClick={() => setGameState('results')}
                className="text-[8px] font-orbitron opacity-20 hover:opacity-100 transition-opacity uppercase tracking-[0.5em]"
              >
                [ DEBUG: SIMULATE MISSION END ]
              </button>
            </div>
          </motion.div>
        )}

        {activeState === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ResultsScreen 
              players={displayPlayers}
              onReplay={handleReplay}
              onExit={handleExit}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Real-time System Feel: Toast Notifications */}
      <div className="fixed top-8 right-8 z-[100] space-y-4">
        {isConnected && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="glass-neon-blue px-4 py-2 rounded-lg flex items-center gap-3 border border-cyber-blue/30"
          >
            <div className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
            <span className="text-[10px] font-orbitron uppercase tracking-widest">Neural Link Stable</span>
          </motion.div>
        )}
      </div>
    </main>
  );
}
