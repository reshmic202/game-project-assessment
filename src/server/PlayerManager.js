export class PlayerManager {
  constructor() {
    this.players = {}; // socketId -> player object
    this.sessions = {}; // sessionId -> player state (for recovery/reconnect)
  }

  addPlayer(socketId, player, sessionId) {
    this.players[socketId] = player;
    if (sessionId) {
      this.sessions[sessionId] = player;
    }
  }

  getPlayer(socketId) {
    return this.players[socketId];
  }

  removePlayer(socketId) {
    const player = this.players[socketId];
    delete this.players[socketId];
    return player;
  }

  updatePlayerSocket(sessionId, newSocketId) {
    if (this.sessions[sessionId]) {
      const player = this.sessions[sessionId];
      const oldSocketId = player.socketId;
      
      // Clean up old mapping
      if (oldSocketId && this.players[oldSocketId]) {
        delete this.players[oldSocketId];
      }

      player.socketId = newSocketId;
      this.players[newSocketId] = player;
      return player;
    }
    return null;
  }


  getPlayersInRoom(roomPlayersSet) {
    const roomPlayers = {};
    Array.from(roomPlayersSet).forEach(sid => {
      if (this.players[sid]) {
        roomPlayers[sid] = this.players[sid];
      }
    });
    return roomPlayers;
  }
}
