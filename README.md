# CyberArena: Next-Gen Multiplayer Battle Platform

A high-performance real-time multiplayer battle room system featuring a futuristic cyberpunk aesthetic. Built with **Next.js**, **Socket.IO**, and **Framer Motion**, this platform demonstrates advanced state synchronization and modular game architecture.

## 🌌 Key Features

- **Real-Time Physics Engine**: 45Hz server-side tick rate for sub-30ms synchronization.
- **Persistent Sessions**: Advanced reconnection logic using persistent session IDs for seamless recovery.
- **Cyberpunk UI/UX**: Premium dark theme featuring glassmorphism, neon glows, and holographic HUD overlays.
- **Modular Game Loop**: Clean separation of concerns with dedicated Room and Player managers.
- **Scalable Architecture**: Designed for horizontal scaling with support for Redis Pub/Sub adapters.

## 🛠 Tech Stack

- **Frontend**: Next.js 16 (App Router), Tailwind CSS 4, Framer Motion
- **Backend**: Node.js, Socket.IO
- **Design**: Orbitron & Exo 2 Typography, Lucide Icons

## 🎮 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Launch Platform
```bash
npm run dev
```
The dashboard will be available at `http://localhost:3000`.

## 🕹 Controls

- **Movement**: `W`, `A`, `S`, `D`
- **Actions**:
  - `Space`: Split (Simulated)
  - `Q`: Eject (Simulated)
- **Authorization**: Enter a Codename and Sector ID in the Lobby to initialize your neural link.

---
*Developed for high-fidelity multiplayer testing environments.*

