'use client';

import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export const useSocket = () => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [players, setPlayers] = useState({});
  const [resources, setResources] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [roomId, setRoomId] = useState(null);
  const [ping, setPing] = useState(0);
  
  const [rooms, setRooms] = useState([]);
  const [logs, setLogs] = useState([]);
  const [messages, setMessages] = useState([]);
  
  const pingHistory = useRef([]);
  const lastPingUpdate = useRef(0);

  // Session ID Management
  useEffect(() => {
    if (typeof window !== 'undefined') {
      let sessionId = sessionStorage.getItem('cyberarena_session');
      if (!sessionId) {
        sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36);
        sessionStorage.setItem('cyberarena_session', sessionId);
      }
    }
  }, []);

  useEffect(() => {
    const socket = io();
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      console.log('Socket connected:', socket.id);
    });


    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('rooms_update', (roomsList) => {
      setRooms(roomsList);
    });
    
    socket.on('system_message', (log) => {
      setLogs((prev) => [...prev.slice(-49), log]);
    });

    socket.on('chat_message', (msg) => {
      setMessages((prev) => [...prev.slice(-99), msg]);
    });

    socket.on('room_joined', (data) => {
      setRoomId(data.roomId);
      setCurrentPlayer(data.player);
      setPlayers(data.players);
      setResources(data.resources || []);
      if (data.logs) setLogs(data.logs);
      if (data.messages) setMessages(data.messages);
      
      // Store for reconnect
      if (typeof window !== 'undefined') {
        localStorage.setItem('cyberarena_last_room', data.roomId);
        localStorage.setItem('cyberarena_last_name', data.player.name);
      }
    });

    socket.on('game_update', (data) => {
      setPlayers(data.players);
      if (data.resources) setResources(data.resources);
      
      const socketId = socketRef.current?.id;
      if (socketId && data.players[socketId]) {
        setCurrentPlayer(data.players[socketId]);
      }

      if (data.timestamp) {
        const currentPing = Math.max(0, Date.now() - data.timestamp);
        pingHistory.current.push(currentPing);
        if (pingHistory.current.length > 20) pingHistory.current.shift();

        const now = Date.now();
        if (now - lastPingUpdate.current > 500) {
          const avgPing = Math.round(
            pingHistory.current.reduce((a, b) => a + b, 0) / pingHistory.current.length
          );
          setPing(avgPing);
          lastPingUpdate.current = now;
        }
      }
    });

    socket.on('player_joined', (player) => {
      setPlayers((prev) => ({ ...prev, [player.socketId]: player }));
    });

    socket.on('player_left', (socketId) => {
      setPlayers((prev) => {
        const next = { ...prev };
        delete next[socketId];
        return next;
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const joinRoom = (roomName, playerName) => {
    if (socketRef.current) {
      const sessionId = typeof window !== 'undefined' ? sessionStorage.getItem('cyberarena_session') : null;
      socketRef.current.emit('join_room', { 
        roomId: roomName, 
        name: playerName, 
        sessionId 
      });
    }
  };

  const sendAction = (action) => {
    if (socketRef.current) {
      socketRef.current.emit('player_action', action);
    }
  };

  const sendMessage = (msg) => {
    if (socketRef.current) {
      socketRef.current.emit('chat_message', { msg });
    }
  };

  return {
    isConnected,
    players,
    resources,
    currentPlayer,
    roomId,
    ping,
    rooms,
    logs,
    messages,
    joinRoom,
    sendAction,
    sendMessage
  };
};
