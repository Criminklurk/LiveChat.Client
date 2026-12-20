<p align="center">
  <img src="docs/banner.svg" alt="LiveChat.Client" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-E5383B?style=flat-square&labelColor=010409&logo=react&logoColor=C9D1D9" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-E5383B?style=flat-square&labelColor=010409&logo=vite&logoColor=C9D1D9" alt="Vite 8">
  <img src="https://img.shields.io/badge/WebSocket-real_time-E5383B?style=flat-square&labelColor=010409" alt="WebSocket">
</p>

<p align="center">
  <a href="#español">Español</a> · <a href="#english">English</a>
</p>

---

<a id="español"></a>

## Español

### Sobre el proyecto

Cliente web de **ChatVerde**, un chat en tiempo real sobre WebSocket. Se conecta al servidor [LiveChat.Server](https://github.com/Criminklurk/LiveChat.Server). Proyecto de la materia *Desarrollo y Operaciones de Software (DOSW)*, 2026.

- **Entrada con nombre de usuario** (mínimo 2 caracteres).
- **Mensajes en tiempo real** con hora y autor.
- **Contador de usuarios conectados** y avisos cuando alguien entra o sale.
- **Estado de conexión** visible; el envío se bloquea mientras no hay conexión.
- Toda la lógica de conexión está en un hook propio, `useWebSocket`.

### Capturas

| Chat | Varios usuarios |
| --- | --- |
| ![Chat](docs/images/chat-1.png) | ![Varios usuarios](docs/images/chat-2.png) |

### Stack

| Capa | Tecnología |
| --- | --- |
| UI | React 19 · CSS |
| Build | Vite 8 |
| Comunicación | WebSocket nativo del navegador |
| Calidad | Oxlint |

### Arquitectura

```mermaid
flowchart LR
    A[App.jsx<br/>nombre de usuario] --> C[Chat.jsx<br/>mensajes e input]
    C --> H[useWebSocket.js<br/>conexión y estado]
    H <-->|ws://localhost:8080/chat| S[LiveChat.Server]
```

<details>
<summary><b>Estructura de carpetas</b></summary>

```
src/
├── App.jsx           # Pantalla de entrada (nombre de usuario)
├── Chat.jsx          # Ventana de chat
├── Chat.css          # Estilos del chat
├── useWebSocket.js   # Hook de conexión WebSocket
├── index.css
└── main.jsx
```

</details>

### Cómo ejecutarlo

Requisitos: Node.js y el servidor [LiveChat.Server](https://github.com/Criminklurk/LiveChat.Server) corriendo en el puerto 8080.

```sh
git clone https://github.com/Criminklurk/LiveChat.Client.git
cd LiveChat.Client
npm install
npm run dev
```

<p align="right"><a href="#español">↑ Arriba</a></p>

---

<a id="english"></a>

## English

### About

Web client for **ChatVerde**, a real-time chat over WebSocket. It connects to [LiveChat.Server](https://github.com/Criminklurk/LiveChat.Server). Built for the *Software Development and Operations (DOSW)* course, 2026.

- **Join with a username** (at least 2 characters).
- **Real-time messages** with time and author.
- **Online user counter** and notices when someone joins or leaves.
- **Visible connection state**; sending is disabled while disconnected.
- All connection logic lives in a custom hook, `useWebSocket`.

### Screenshots

| Chat | Several users |
| --- | --- |
| ![Chat](docs/images/chat-1.png) | ![Several users](docs/images/chat-2.png) |

### Stack

| Layer | Technology |
| --- | --- |
| UI | React 19 · CSS |
| Build | Vite 8 |
| Transport | Browser-native WebSocket |
| Quality | Oxlint |

### Architecture

```mermaid
flowchart LR
    A[App.jsx<br/>username] --> C[Chat.jsx<br/>messages and input]
    C --> H[useWebSocket.js<br/>connection and state]
    H <-->|ws://localhost:8080/chat| S[LiveChat.Server]
```

<details>
<summary><b>Folder structure</b></summary>

```
src/
├── App.jsx           # Entry screen (username)
├── Chat.jsx          # Chat window
├── Chat.css          # Chat styles
├── useWebSocket.js   # WebSocket hook
├── index.css
└── main.jsx
```

</details>

### Run locally

Requires Node.js and [LiveChat.Server](https://github.com/Criminklurk/LiveChat.Server) running on port 8080.

```sh
git clone https://github.com/Criminklurk/LiveChat.Client.git
cd LiveChat.Client
npm install
npm run dev
```

<p align="right"><a href="#english">↑ Top</a></p>
