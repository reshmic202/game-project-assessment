# CyberArena: Technical Project Overview

## 🌌 Project Vision
**CyberArena** is a high-fidelity, real-time multiplayer battle arena dashboard. It is designed to demonstrate professional-grade game backend architecture, high-performance state synchronization, and a premium "cyberpunk" aesthetic.

---

## 🚀 Key Features

### 1. Real-Time Multiplayer Engine
- **45Hz Game Loop**: The server processes physics and collisions at 45 ticks per second, decoupled from the message-receiving rate for maximum stability.
- **Bi-directional Sync**: Socket.IO handles low-latency communication between the Node.js server and React clients.
- **Action Queue**: Implements a queue-based processing model to handle high-frequency user inputs (MOVE, SPLIT, EJECT) without blocking the main event loop.

### 2. Immersive Cyberpunk UI
- **Aesthetic**: Deep blacks, electric blues, and neon purples with glassmorphism and holographic overlays.
- **Screen States**:
  - **Lobby**: Futuristic room selection and commander authorization.
  - **Battle HUD**: Real-time tactical visualization with circular player layouts and HUD notifications.
  - **Results**: Mission performance analysis and leaderboard rankings.
- **Micro-animations**: Smooth transitions using **Framer Motion** and CSS-based neon pulses.

### 3. Session Persistence & Recovery
- **Reconnection Logic**: Uses a unique `sessionId` stored in `localStorage`. If a player's socket drops, they can rejoin the same room with their score and position intact within a grace period.
- **State Management**: Abstracted `RoomManager` and `PlayerManager` classes on the server allow for easy serialization and potential migration to a persistent store like Redis.

---

## 🛠️ Technical Stack

- **Frontend**: 
  - **React 19 / Next.js 16**: Utilizing the App Router and Server/Client Component split.
  - **Tailwind CSS 4**: Modern, theme-based styling.
  - **Framer Motion**: High-performance layout and state transitions.
  - **Lucide React**: Futuristic iconography.
- **Backend**:
  - **Node.js**: Custom server implementation.
  - **Socket.IO**: Real-time bi-directional event-based communication.
- **Typography**:
  - **Orbitron**: For high-tech headings.
  - **Exo 2**: For readable, modern body text.

---

## 🏗️ Architecture Design

```mermaid
graph TD
    Client[React Frontend] <--> SIO[Socket.IO Engine]
    SIO <--> SM[Server Manager]
    
    subgraph "Server Logic"
        SM <--> RM[Room Manager]
        SM <--> PM[Player Manager]
        SM <--> GL[Game Loop / Tick Engine]
    end
    
    RM --> State[(In-Memory State)]
    PM --> Sessions[(Session Store)]
```

### Scalability Strategy
- **Horizontal Scaling**: The modular manager structure is designed to integrate with a Redis Pub/Sub adapter, allowing rooms to be distributed across multiple server instances.
- **Load Balancing**: The architecture supports Nginx-based load balancing with sticky sessions for initial handshake.
- **Optimal Player Count**: Designed for **100 players per room** to balance network bandwidth (~250kbps/client) and CPU collision complexity (O(N log N)).

---

## 📝 Messages Contract (API)

| Event | Direction | Payload Example |
| :--- | :--- | :--- |
| `join_room` | C -> S | `{ roomId: "NEON-PRIME", name: "GHOST", sessionId: "..." }` |
| `player_action` | C -> S | `{ type: "MOVE", direction: "up" }` |
| `game_update` | S -> C | `{ players: {...}, resources: [...], timestamp: 12345 }` |
| `room_joined` | S -> C | `{ roomId: "...", player: {...}, ... }` |

---
*Created for the Game Backend Programming Assessment.*
