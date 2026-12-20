import { useState, useEffect, useRef, useCallback } from 'react';

const WS_URL = 'ws://localhost:8080/chat';

export function useWebSocket() {
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const [userCount, setUserCount] = useState(0);
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('✅ Conectado al servidor WS');
      setConnected(true);
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.type === 'system') {
        setUserCount(msg.count);
        setMessages((prev) => [...prev, { ...msg, id: Date.now() }]);
      } else if (msg.type === 'message') {
        setMessages((prev) => [...prev, { ...msg, id: Date.now() }]);
      }
    };

    ws.onclose = () => {
      console.log('❌ Desconectado del servidor WS');
      setConnected(false);
    };

    ws.onerror = (e) => {
      console.error('WS Error:', e);
    };

    return () => ws.close();
  }, []);

  const sendMessage = useCallback((username, text) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ username, text }));
      console.log('📤 Mensaje enviado:', username, text);
    } else {
      console.warn('⚠️ No se pudo enviar: WebSocket no está abierto');
    }
  }, []);

  return { messages, connected, userCount, sendMessage };
}