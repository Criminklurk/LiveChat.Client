import { useState, useEffect, useRef } from 'react';
import { useWebSocket } from './useWebSocket';
import './Chat.css';

export default function Chat({ username }) {
  const { messages, connected, userCount, sendMessage } = useWebSocket();
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const [smokeEffects, setSmokeEffects] = useState([]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // ── Efecto de humo verde ──────────────────────────
  const triggerSmoke = () => {
    const id = Date.now();
    const x = Math.random() * 40 + 30; // posición aleatoria 30%-70%
    const y = Math.random() * 30 + 10; // posición aleatoria 10%-40%
    
    setSmokeEffects((prev) => [...prev, { id, x, y }]);
    
    // Eliminar el efecto después de 3 segundos
    setTimeout(() => {
      setSmokeEffects((prev) => prev.filter((s) => s.id !== id));
    }, 3000);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(username, input.trim());
    setInput('');
    triggerSmoke(); // 🔥 Activa el humo verde
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      {/* ── Efectos de humo ──────────────────────────── */}
      {smokeEffects.map((smoke) => (
        <div
          key={smoke.id}
          className="smoke-effect"
          style={{
            left: `${smoke.x}%`,
            top: `${smoke.y}%`,
          }}
        >
          <div className="smoke-particle"></div>
          <div className="smoke-particle" style={{ animationDelay: '0.2s' }}></div>
          <div className="smoke-particle" style={{ animationDelay: '0.4s' }}></div>
          <div className="smoke-particle" style={{ animationDelay: '0.6s' }}></div>
          <div className="smoke-particle" style={{ animationDelay: '0.8s' }}></div>
        </div>
      ))}

      <header className="chat-header">
        <div className="header-left">
          <span className={`status-dot ${connected ? 'online' : 'offline'}`}/>
          <h1>🌿 el Chat de jose</h1>
        </div>
        <div className="header-right">
          <span className="user-count">👥 {userCount}</span>
          <span className="username-badge">{username}</span>
        </div>
      </header>

      <main className="chat-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${
              msg.type === 'system' ? 'system' :
              msg.username === username ? 'mine' : 'theirs'
            }`}
          >
            {msg.type !== 'system' && (
              <div className="msg-meta">
                <span className="msg-author">{msg.username}</span>
                <span className="msg-time">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
            )}
            <div className="msg-bubble">{msg.text}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </main>

      <footer className="chat-footer">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Escribe algo... 🌿"
          disabled={!connected}
          autoFocus
        />
        <button
          onClick={handleSend}
          disabled={!connected || !input.trim()}
          className="send-btn"
        >
          🌿 Enviar
        </button>
      </footer>
    </div>
  );
}