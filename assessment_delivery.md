# Cyber Arena: Technical Assessment Delivery

## 1. Client-Server Communication Flow
The following diagram illustrates the lifecycle of a battle session, from connection to real-time tactical interaction.

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant RoomManager

    Note over Client, Server: Connection Phase
    Client->>Server: connect (socket.io)
    Server-->>Client: rooms_update (Initial List)

    Note over Client, Server: Join Phase
    Client->>Server: join_room {roomId, name, sessionId}
    Server->>RoomManager: createRoom / joinRoom
    RoomManager-->>Server: Room State (Players, Resources, Logs, Chat)
    Server-->>Client: room_joined {Room State}
    Server->>Server: broadcastRooms()
    Server-->>Client: system_message (New Player Alert)

    Note over Client, Server: Tactical Battle Phase (45Hz Loop)
    loop Every 22-45ms
        Client->>Server: player_action {type: "MOVE", direction}
        Server->>Server: update player coordinates
        Server->>Server: check resource collisions
        Server-->>Client: game_update {positions, resources, ping}
    end

    Note over Client, Server: Comms & Logs
    Client->>Server: chat_message {msg}
    Server-->>Client: chat_message (Broadcast to room history)
```

## 2. Messages Contract
Standardized event payloads for the Cyber Arena tactical interface.

| Event Name | Direction | Payload Schema | Description |
|:---|:---|:---|:---|
| `join_room` | C -> S | `{ roomId: string, name: string, sessionId: string }` | Join a specific sector. SessionId enables reconnection. |
| `room_joined` | S -> C | `{ roomId, player, players, resources, logs, messages }` | Initial sync of current battle state. |
| `rooms_update` | S -> C | `Array<{ id, players, max, status, variant }>` | List of active sectors for the lobby view. |
| `player_action`| C -> S | `{ type: "MOVE", direction: "up"\|"down"\|"left"\|"right" }` | Raw input transmission for authoritative movement. |
| `game_update` | S -> C | `{ players, resources, timestamp }` | Authoritative battlefield state update. |
| `chat_message` | C -> S | `{ msg: string }` | Sends chat transmission to sector. |
| `chat_message` | S -> C | `{ sender, msg, time, socketId }` | Relays chat to all commanders in sector. |
| `system_message`| S -> C | `{ time, msg, type: "join"\|"leave"\|"sys" }` | Real-time tactical logs for the HUD. |

## 3. Proposed Scalable Architecture
To support high concurrency and professional deployment requirements.

```mermaid
graph TD
    LB[Cloud Load Balancer] --> S1[Node.js Instance 1]
    LB --> S2[Node.js Instance 2]
    LB --> S3[Node.js Instance 3]
    
    S1 <--> RA[Redis Adapter / Pub-Sub]
    S2 <--> RA
    S3 <--> RA
    
    S1 <--> RD[Redis State Store / Sessions]
    S2 <--> RD
    S3 <--> RD
    
    RA <--> DB[(Persistent DB / MongoDB)]
```

### Architectural Rationale
- **Stateless Server Nodes**: By offloading state to Redis, any server node can handle any request, enabling **Horizontal Scaling**.
- **Redis Pub/Sub (State Sync)**: Ensures that even if players in the same room are connected to different physical servers, their actions are synchronized instantly across the cluster.
- **Persistent Sessions**: Storing session IDs in Redis allows for **Server Recovery**. If an instance goes offline, the Load Balancer routes the player to a healthy node which retrieves the player's exact coordinates and state from Redis.

## 4. Player Capacity Analysis
**Recommended Maximum: 50 Players per Sector**

### Rationale for Limit:
1. **Network Saturation**: In a real-time tactical game, each player's movement triggers an update to every other player. For $N$ players, this results in $N^2$ message complexity. 50 players (2,500 messages per tick) is the optimal limit for standard single-threaded Node.js event loops to maintain a stable 45Hz tick rate.
2. **Tactical UI Density**: The 1200x800 coordinate system is designed for high-stakes spatial awareness. Beyond 50 players, the "Tactical Map" becomes overly congested, reducing the skill-based movement element of the game.
3. **Payload Optimization**: Keeping the total player state within a 50-unit array ensures the JSON payload stays below standard packet sizes, minimizing latency and jitter (lag).

## 5. Technical Highlights
- **Reconnection Engine**: Implemented via `sessionStorage` and server-side socket mapping.
- **Authoritative Server**: All player positions and resource collisions are calculated server-side to prevent client-side manipulation.
- **Dynamic HUD**: Fully reactive system logs and comms channel with persistent history.
