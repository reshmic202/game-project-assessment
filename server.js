import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { Server } from 'socket.io';
import { RoomManager } from './src/server/RoomManager.js';
import { PlayerManager } from './src/server/PlayerManager.js';

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3000;
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Initialize Managers
const roomManager = new RoomManager();
const playerManager = new PlayerManager();
const actionQueue = [];

// Constants
const TICK_RATE = 45; 
const PLAYER_SPEED = 6;
const CANVAS_WIDTH = 1200; 
const CANVAS_HEIGHT = 800;
const RESOURCE_COUNT = 30;
const INITIAL_RADIUS = 15;

const COLORS = [
  '#6366f1', '#10b981', '#f43f5e', '#f59e0b', 
  '#8b5cf6', '#ec4899', '#06b6d4', '#d946ef'
];

// Helper functions
const createPlayer = (id, socketId, roomId, name) => ({
  id,
  socketId,
  roomId,
  name: name || `Pilot-${id.substring(0, 4)}`,
  x: Math.random() * (CANVAS_WIDTH - 100) + 50,
  y: Math.random() * (CANVAS_HEIGHT - 100) + 50,
  radius: INITIAL_RADIUS,
  score: 0,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  lastActive: Date.now()
});

const spawnResource = () => ({
  id: Math.random().toString(36).substring(7),
  x: Math.random() * (CANVAS_WIDTH - 40) + 20,
  y: Math.random() * (CANVAS_HEIGHT - 40) + 20,
  value: Math.floor(Math.random() * 5) + 1,
  type: Math.random() > 0.9 ? 'mega' : 'normal'
});

const getDistance = (p1, p2) => Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));

const gameLoop = (io) => {
  // Process action queue
  while (actionQueue.length > 0) {
    const action = actionQueue.shift();
    const player = playerManager.getPlayer(action.socketId);
    if (!player) continue;

    if (action.type === 'MOVE') {
      const { direction } = action;
      const speed = PLAYER_SPEED * (15 / player.radius) + 2; 
      if (direction === 'up') player.y -= speed;
      if (direction === 'down') player.y += speed;
      if (direction === 'left') player.x -= speed;
      if (direction === 'right') player.x += speed;

      player.x = Math.max(player.radius, Math.min(CANVAS_WIDTH - player.radius, player.x));
      player.y = Math.max(player.radius, Math.min(CANVAS_HEIGHT - player.radius, player.y));
    }
  }

  // Update game state for each room
  roomManager.getAllRooms().forEach(room => {
    const playersInRoomSet = room.players;
    const playersInRoom = playerManager.getPlayersInRoom(playersInRoomSet);

    Object.values(playersInRoom).forEach(player => {
      for (let i = room.resources.length - 1; i >= 0; i--) {
        const res = room.resources[i];
        if (getDistance(player, res) < player.radius + 10) {
          player.score += res.value * 10;
          player.radius = Math.min(60, INITIAL_RADIUS + (player.score / 100));
          room.resources.splice(i, 1);
          room.resources.push(spawnResource());
        }
      }
    });


    io.to(room.id).emit('game_update', { 
        players: playersInRoom,
        resources: room.resources,
        timestamp: Date.now()
    });
  });
};

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });

  const io = new Server(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] }
  });

    const broadcastRooms = () => {
      const roomsList = roomManager.getAllRooms().map(r => ({
        id: r.id,
        players: r.players.size,
        max: 20, // Default max
        status: r.players.size > 0 ? 'Recruiting' : 'Empty',
        variant: r.id.includes('NEON') ? 'purple' : r.id.includes('VOID') ? 'magenta' : 'blue'
      }));
      io.emit('rooms_update', roomsList);
    };

    io.on('connection', (socket) => {
      console.log(`Connection established: ${socket.id}`);
      broadcastRooms();

      socket.on('join_room', (data) => {
        const roomId = data.roomId || 'Nexus-Prime';
        const name = data.name || `Pilot-${socket.id.substring(0, 4)}`;
        const sessionId = data.sessionId; // For reconnecting

        // Handle Reconnect
      if (sessionId) {
        const reconnectedPlayer = playerManager.updatePlayerSocket(sessionId, socket.id);
        if (reconnectedPlayer) {
          console.log(`Player reconnected: ${reconnectedPlayer.name}`);
          
          // Ensure room exists
          let room = roomManager.getRoom(reconnectedPlayer.roomId);
          if (!room) {
            room = roomManager.createRoom(reconnectedPlayer.roomId, spawnResource);
          }

          roomManager.joinRoom(reconnectedPlayer.roomId, socket.id);
          socket.join(reconnectedPlayer.roomId);
          
          socket.emit('room_joined', {
            roomId: reconnectedPlayer.roomId,
            player: reconnectedPlayer,
            players: playerManager.getPlayersInRoom(room.players),
            resources: room.resources,
            logs: room.logs,
            messages: room.messages
          });

          io.to(reconnectedPlayer.roomId).emit('system_message', {
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            msg: `Commander ${reconnectedPlayer.name} has re-established the link.`,
            type: 'join'
          });

          broadcastRooms();
          return;
        }
      }


      // Normal Join
      socket.join(roomId);
      const room = roomManager.createRoom(roomId, spawnResource);
      roomManager.joinRoom(roomId, socket.id);
      
      const player = createPlayer(socket.id, socket.id, roomId, name);
      playerManager.addPlayer(socket.id, player, data.sessionId || socket.id);
      
      socket.emit('room_joined', { 
        roomId, 
        player,
        players: playerManager.getPlayersInRoom(room.players),
        resources: room.resources,
        logs: room.logs,
        messages: room.messages
      });

      socket.to(roomId).emit('player_joined', player);
      
      const joinLog = {
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        msg: `Commander ${player.name} has entered the sector.`,
        type: 'join'
      };
      roomManager.addLog(roomId, joinLog);
      io.to(roomId).emit('system_message', joinLog);

      broadcastRooms();
    });

    socket.on('chat_message', (data) => {
      const player = playerManager.getPlayer(socket.id);
      if (player) {
        const chatMsg = {
          sender: player.name,
          msg: data.msg,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          socketId: socket.id
        };
        roomManager.addMessage(player.roomId, chatMsg);
        io.to(player.roomId).emit('chat_message', chatMsg);
      }
    });

    socket.on('player_action', (action) => {
      actionQueue.push({ ...action, socketId: socket.id });
    });

    socket.on('disconnect', () => {
      const player = playerManager.getPlayer(socket.id);
      const roomId = roomManager.leaveRoom(socket.id);
      if (roomId && player) {
        socket.to(roomId).emit('player_left', socket.id);
        const leaveLog = {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          msg: `Commander ${player.name} has left the sector.`,
          type: 'leave'
        };
        roomManager.addLog(roomId, leaveLog);
        io.to(roomId).emit('system_message', leaveLog);
      }
      broadcastRooms();
        // Note: We don't remove from playerManager immediately to allow reconnecting
        // In a real app, we'd add a timeout here.
      });
    });

  setInterval(() => gameLoop(io), 1000 / TICK_RATE);

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});

