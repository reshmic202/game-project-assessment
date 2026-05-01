export class RoomManager {
  constructor() {
    this.rooms = {};
    this.playerToRoom = {}; // socketId -> roomId
  }

  getRoom(roomId) {
    return this.rooms[roomId];
  }

  createRoom(roomId, spawnResource) {
    if (!this.rooms[roomId]) {
      this.rooms[roomId] = {
        id: roomId,
        players: new Set(),
        resources: Array.from({ length: 30 }, spawnResource),
        logs: [],
        messages: []
      };
    }
    return this.rooms[roomId];
  }

  addLog(roomId, log) {
    if (this.rooms[roomId]) {
      this.rooms[roomId].logs.push(log);
      if (this.rooms[roomId].logs.length > 50) this.rooms[roomId].logs.shift();
    }
  }

  addMessage(roomId, msg) {
    if (this.rooms[roomId]) {
      this.rooms[roomId].messages.push(msg);
      if (this.rooms[roomId].messages.length > 100) this.rooms[roomId].messages.shift();
    }
  }

  joinRoom(roomId, socketId) {
    if (this.rooms[roomId]) {
      this.rooms[roomId].players.add(socketId);
      this.playerToRoom[socketId] = roomId;
      return true;
    }
    return false;
  }

  leaveRoom(socketId) {
    const roomId = this.playerToRoom[socketId];
    if (roomId && this.rooms[roomId]) {
      this.rooms[roomId].players.delete(socketId);
      delete this.playerToRoom[socketId];
      return roomId;
    }
    return null;
  }

  getAllRooms() {
    return Object.values(this.rooms);
  }
}
